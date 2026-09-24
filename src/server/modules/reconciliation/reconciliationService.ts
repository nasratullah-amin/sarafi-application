import { db } from '../../database/db';
import { ReconciliationRecord } from '../../../types/finance';
import { NotFoundError, ValidationError } from '../../common/errors';
import { RequestContext } from '../../common/types';
import { ledgerService } from '../ledger/ledgerService';

export class ReconciliationService {
  async getReconciliations(): Promise<ReconciliationRecord[]> {
    return [...db.reconciliations];
  }

  /**
   * Resolves a reconciliation discrepancy with supervisor approval and writes an adjustment ledger line.
   */
  async resolve(id: string, notes: string, ctx: RequestContext): Promise<ReconciliationRecord> {
    if (!notes || notes.trim().length < 5) {
      throw new ValidationError('A detailed investigation note is required to resolve a cashbox discrepancy.');
    }

    return db.runTransaction(async () => {
      const rec = db.reconciliations.find(r => r.id === id);
      if (!rec) throw new NotFoundError('Reconciliation Record', id);

      rec.status = 'approved_adjustment';
      rec.investigatorNotes = notes;
      rec.authorizedBy = ctx.fullName;
      rec.resolvedAt = new Date().toISOString().replace('T', ' ').substring(0, 19);

      // Harmonize cashbox balance to authoritative physical count and clear discrepancy
      const cb = db.cashboxes.find(c => c.id === rec.cashboxId);
      if (cb) {
        cb.expectedBalance = rec.physicalAmount;
        cb.difference = 0;
        cb.status = 'reconciled';
        cb.lastCountedAt = rec.resolvedAt;
      }

      // Post adjustment journal line to Over/Short account (5090)
      const dateStr = new Date().toISOString().split('T')[0];
      const diff = rec.difference;
      const absDiff = Math.abs(diff);

      if (absDiff > 0) {
        if (diff > 0) {
          // Cash overage
          await ledgerService.postEntry({
            transactionRef: `REC-ADJ-${rec.id}`,
            date: dateStr,
            lines: [
              {
                accountCode: `1010-${rec.currency}`,
                accountName: `Cash in Vault - ${rec.currency}`,
                debit: absDiff,
                credit: 0,
                currency: rec.currency,
                description: `Cashbox overage reconciliation adjustment for ${rec.cashboxName}`,
              },
              {
                accountCode: '5090',
                accountName: 'Cashbox Audit Variance Over/Short',
                debit: 0,
                credit: absDiff,
                currency: rec.currency,
                description: `Overage credit to variance account (${rec.id})`,
              },
            ],
          });
        } else {
          // Cash shortage
          await ledgerService.postEntry({
            transactionRef: `REC-ADJ-${rec.id}`,
            date: dateStr,
            lines: [
              {
                accountCode: '5090',
                accountName: 'Cashbox Audit Variance Over/Short',
                debit: absDiff,
                credit: 0,
                currency: rec.currency,
                description: `Shortage loss to variance expense (${rec.id})`,
              },
              {
                accountCode: `1010-${rec.currency}`,
                accountName: `Cash in Vault - ${rec.currency}`,
                debit: 0,
                credit: absDiff,
                currency: rec.currency,
                description: `Cashbox shortage deduction for ${rec.cashboxName}`,
              },
            ],
          });
        }
      }

      db.auditLogs.unshift({
        id: `AUD-${Date.now()}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        actorId: ctx.userId,
        actorName: ctx.fullName,
        actorRole: ctx.role,
        action: 'RECONCILIATION_RESOLVED',
        entityType: 'cashbox',
        entityId: rec.cashboxId,
        details: `Discrepancy of ${rec.difference} ${rec.currency} resolved by ${ctx.fullName}. Notes: ${notes}`,
        severity: 'info',
        ipAddress: ctx.ipAddress,
      });

      return { ...rec };
    });
  }
}

export const reconciliationService = new ReconciliationService();
