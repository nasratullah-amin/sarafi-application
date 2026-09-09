import { db } from '../../database/db';
import { Cashbox, CurrencyCode, ReconciliationRecord } from '../../../types/finance';
import { NotFoundError, InsufficientBalanceError, ValidationError } from '../../common/errors';
import { RequestContext } from '../../common/types';
import { Money } from '../../common/money';

export interface RecordCountParams {
  cashboxId: string;
  physicalBalance: number;
  investigationNotes?: string;
  denominations?: { unit: number; count: number; subtotal: number }[];
}

export class CashboxService {
  async getCashboxes(branchId?: string): Promise<Cashbox[]> {
    if (branchId) {
      return db.cashboxes.filter(c => c.branchId === branchId);
    }
    return [...db.cashboxes];
  }

  async getCashboxById(id: string): Promise<Cashbox> {
    const cb = db.cashboxes.find(c => c.id === id);
    if (!cb) throw new NotFoundError('Cashbox', id);
    return { ...cb };
  }

  /**
   * Safe disbursement verification ensuring non-negative vault invariant.
   */
  assertAvailableBalance(cashbox: Cashbox, disburseAmount: number): void {
    const available = Money.from(cashbox.expectedBalance, cashbox.currency);
    const needed = Money.from(disburseAmount, cashbox.currency);

    if (available.lt(needed)) {
      throw new InsufficientBalanceError(
        cashbox.name,
        cashbox.currency,
        needed.toNumber(),
        available.toNumber()
      );
    }
  }

  /**
   * Executes atomic balance impact for cash receipts and disbursements.
   */
  async modifyBalance(
    cashboxId: string,
    delta: number,
    currency: CurrencyCode
  ): Promise<Cashbox> {
    const cb = db.cashboxes.find(c => c.id === cashboxId);
    if (!cb) throw new NotFoundError('Cashbox', cashboxId);

    if (cb.currency !== currency) {
      throw new ValidationError(
        `Currency mismatch: Cannot apply ${currency} movement to ${cb.currency} cashbox.`
      );
    }

    if (delta < 0) {
      this.assertAvailableBalance(cb, Math.abs(delta));
    }

    const currentExpected = Money.from(cb.expectedBalance, cb.currency);
    const deltaMoney = Money.from(delta, cb.currency);
    const newExpected = currentExpected.add(deltaMoney);

    cb.expectedBalance = newExpected.toNumber();
    cb.physicalBalance = Money.from(cb.physicalBalance, cb.currency).add(deltaMoney).toNumber();

    return { ...cb };
  }

  /**
   * Registers physical bill audit count and handles variance.
   */
  async recordCount(params: RecordCountParams, ctx: RequestContext): Promise<Cashbox> {
    const { cashboxId, physicalBalance, investigationNotes } = params;
    const cb = db.cashboxes.find(c => c.id === cashboxId);
    if (!cb) throw new NotFoundError('Cashbox', cashboxId);

    const expectedMoney = Money.from(cb.expectedBalance, cb.currency);
    const physicalMoney = Money.from(physicalBalance, cb.currency);
    const diffMoney = physicalMoney.sub(expectedMoney);
    const diff = diffMoney.toNumber();

    cb.physicalBalance = physicalMoney.toNumber();
    cb.difference = diff;
    cb.status = diff === 0 ? 'balanced' : 'discrepancy';
    cb.lastCountedAt = new Date().toISOString().replace('T', ' ').substring(0, 16);

    if (diff !== 0) {
      // Register discrepancy record in reconciliation ledger
      const recId = `RC-${Date.now()}`;
      const recRecord: ReconciliationRecord = {
        id: recId,
        date: new Date().toISOString().split('T')[0],
        cashboxId: cb.id,
        cashboxName: cb.name,
        branchName: ctx.branchName,
        currency: cb.currency,
        expectedAmount: expectedMoney.toNumber(),
        physicalAmount: physicalMoney.toNumber(),
        difference: diff,
        status: 'investigating',
        investigatorNotes: investigationNotes || 'Variance registered during physical count.',
        reason: 'Physical count variance audit',
      };
      db.reconciliations.unshift(recRecord);

      // Trigger urgent notification
      db.notifications.unshift({
        id: `NOTIF-${Date.now()}`,
        title: 'Urgent: Cashbox Audit Variance',
        message: `${cb.name} registered a variance of ${diff} ${cb.currency}.`,
        category: 'cash',
        severity: 'urgent',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        read: false,
        referenceId: cb.id,
      });
    }

    db.auditLogs.unshift({
      id: `AUD-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actorId: ctx.userId,
      actorName: ctx.fullName,
      actorRole: ctx.role,
      action: 'CASHBOX_AUDIT_COUNT',
      entityType: 'cashbox',
      entityId: cb.id,
      details: `Count registered: ${physicalBalance} ${cb.currency}. Difference: ${diff}`,
      beforeState: `Expected: ${expectedMoney.toNumber()}`,
      afterState: `Physical: ${physicalBalance} (Diff: ${diff})`,
      severity: diff === 0 ? 'info' : 'warning',
      ipAddress: ctx.ipAddress,
    });

    return { ...cb };
  }
}

export const cashboxService = new CashboxService();
