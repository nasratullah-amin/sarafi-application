import { db } from '../../database/db';
import { Remittance, CurrencyCode } from '../../../types/finance';
import {
  NotFoundError,
  ValidationError,
  InvalidStateTransitionError,
} from '../../common/errors';
import { RequestContext } from '../../common/types';
import { cashboxService } from '../cashboxes/cashboxService';
import { ledgerService } from '../ledger/ledgerService';
import { generateReference } from '../../../utils/formatters';

export interface CreateRemittanceParams {
  senderName: string;
  senderPhone: string;
  senderIdNumber?: string;
  receiverName: string;
  receiverPhone: string;
  receiverTazkiraOrId?: string;
  originBranch?: string;
  destinationBranchOrAgent: string;
  destinationCity?: string;
  agentId?: string;
  sendAmount: number;
  sendCurrency: CurrencyCode;
  payoutAmount: number;
  payoutCurrency: CurrencyCode;
  exchangeRate: number;
  commissionFee?: number;
  agentCommission?: number;
  fee?: number;
  feeCurrency?: CurrencyCode;
  secretPin?: string;
  idempotencyKey?: string;
}

export class RemittanceService {
  async getRemittances(): Promise<Remittance[]> {
    return [...db.remittances];
  }

  async getRemittanceByCode(code: string): Promise<Remittance> {
    const rem = db.remittances.find(
      r => r.hawalaCode.toLowerCase() === code.toLowerCase() || r.id === code
    );
    if (!rem) throw new NotFoundError('Remittance', code);
    return { ...rem };
  }

  /**
   * Dispatches Outbound Hawala under database transaction.
   */
  async createRemittance(
    params: CreateRemittanceParams,
    ctx: RequestContext
  ): Promise<Remittance> {
    const idempotencyKey = params.idempotencyKey;
    const cached = db.checkAndAcquireIdempotency(idempotencyKey);
    if (cached && cached.body) {
      return cached.body as Remittance;
    }

    try {
      const result = await db.runTransaction(async () => {
        if (!params.senderName || !params.receiverName || !params.receiverPhone) {
          throw new ValidationError('Sender name, receiver name, and receiver phone number are required.');
        }
        if (params.sendAmount <= 0 || params.payoutAmount <= 0) {
          throw new ValidationError('Send and payout amounts must be greater than zero.');
        }

        const hwCode = generateReference('HW');
        const now = new Date().toISOString();
        const dateStr = now.split('T')[0];
        const effectiveFee = params.fee ?? params.commissionFee ?? 0;
        const effectivePin = params.secretPin || '1234';

        // High value threshold compliance check ($5,000 USD equivalent)
        const isHighValue = (params.sendCurrency === 'USD' ? params.sendAmount : params.sendAmount / 68) > 5000;
        const initialStatus = isHighValue ? 'pending_approval' : 'in_transit';

        // 1. Double-Entry Ledger Impact:
        // Debit: Cash in Vault (for sender tender + commission)
        // Credit: Due from Clearing Agent
        // Credit: Hawala Commission Revenue
        const lines = [
          {
            accountCode: `1010-${params.sendCurrency}`,
            accountName: `Cash in Vault - ${params.sendCurrency}`,
            debit: params.sendAmount + effectiveFee,
            credit: 0,
            currency: params.sendCurrency,
            description: `Hawala outbound tender received from ${params.senderName} (${hwCode})`,
          },
          {
            accountCode: '1100',
            accountName: 'Due from Clearing Agents (Corridor Receivable)',
            debit: 0,
            credit: params.sendAmount,
            currency: params.sendCurrency,
            description: `Receivable due from clearing agent for ${hwCode}`,
          },
        ];

        if (effectiveFee > 0) {
          lines.push({
            accountCode: '4020',
            accountName: 'Hawala Transfer Commission Income',
            debit: 0,
            credit: effectiveFee,
            currency: params.sendCurrency,
            description: `Commission earned on Hawala ${hwCode}`,
          });
        }

        await ledgerService.postEntry({
          transactionRef: hwCode,
          date: dateStr,
          lines,
        });

        // 2. Deposit tender into cashbox
        const box = db.cashboxes.find(
          cb => cb.currency === params.sendCurrency && cb.branchId === ctx.branchId
        ) || db.cashboxes.find(cb => cb.currency === params.sendCurrency);

        if (box) {
          await cashboxService.modifyBalance(box.id, params.sendAmount + effectiveFee, params.sendCurrency);
        }

        // 3. Update agent balance if assigned
        if (params.agentId) {
          const agent = db.agents.find(a => a.id === params.agentId);
          if (agent) {
            agent.netPayableUSD += (params.sendCurrency === 'USD' ? params.sendAmount : params.sendAmount / 68.20);
          }
        }

        // 4. Create Remittance Record
        const newRemittance: Remittance = {
          id: `REM-${Date.now()}`,
          hawalaCode: hwCode,
          senderName: params.senderName,
          senderPhone: params.senderPhone,
          senderIdNumber: params.senderIdNumber,
          receiverName: params.receiverName,
          receiverPhone: params.receiverPhone,
          receiverTazkiraOrId: params.receiverTazkiraOrId,
          originBranch: ctx.branchName,
          destinationBranchOrAgent: params.destinationBranchOrAgent,
          destinationCity: params.destinationCity || 'Kabul',
          agentId: params.agentId,
          sendAmount: params.sendAmount,
          sentAmount: params.sendAmount,
          sendCurrency: params.sendCurrency,
          sentCurrency: params.sendCurrency,
          payoutAmount: params.payoutAmount,
          payoutCurrency: params.payoutCurrency,
          exchangeRate: params.exchangeRate,
          commissionFee: effectiveFee,
          agentCommission: params.agentCommission || 0,
          fee: effectiveFee,
          feeCurrency: params.feeCurrency || params.sendCurrency,
          status: initialStatus,
          secretPinHash: `PIN-***-${effectivePin.slice(-3)}`,
          createdAt: now.replace('T', ' ').substring(0, 19),
          operatorName: ctx.fullName,
        };

        db.remittances.unshift(newRemittance);

        // 5. Audit Log
        db.auditLogs.unshift({
          id: `AUD-${Date.now()}`,
          timestamp: now.replace('T', ' ').substring(0, 19),
          actorId: ctx.userId,
          actorName: ctx.fullName,
          actorRole: ctx.role,
          action: 'HAWALA_DISPATCHED',
          entityType: 'transaction',
          entityId: hwCode,
          details: `Hawala ${hwCode} created for ${params.sendAmount} ${params.sendCurrency} -> ${params.receiverName} (${params.destinationCity})`,
          severity: 'info',
          ipAddress: ctx.ipAddress,
        });

        return newRemittance;
      });

      db.completeIdempotency(idempotencyKey, 201, result);
      return result;
    } catch (err) {
      db.failIdempotency(idempotencyKey);
      throw err;
    }
  }

  /**
   * Payouts an incoming remittance to recipient upon identity and PIN verification.
   */
  async payoutRemittance(
    hawalaCode: string,
    secretPin: string,
    ctx: RequestContext
  ): Promise<Remittance> {
    return db.runTransaction(async () => {
      const rem = db.remittances.find(
        r => r.hawalaCode.toLowerCase() === hawalaCode.toLowerCase()
      );
      if (!rem) throw new NotFoundError('Hawala Code', hawalaCode);

      if (rem.status === 'paid_out' || rem.status === 'paid') {
        throw new InvalidStateTransitionError('Remittance', rem.status, 'paid_out');
      }
      if (rem.status === 'cancelled') {
        throw new InvalidStateTransitionError('Remittance', 'cancelled', 'paid_out');
      }

      // Check PIN match
      if (secretPin && rem.secretPinHash && !rem.secretPinHash.endsWith(secretPin.slice(-3))) {
        throw new ValidationError('Security verification failure: Invalid Secret PIN entered.');
      }

      // Locate disbursement cashbox
      const box = db.cashboxes.find(
        cb => cb.currency === rem.payoutCurrency && cb.branchId === ctx.branchId
      ) || db.cashboxes.find(cb => cb.currency === rem.payoutCurrency);

      if (!box) {
        throw new ValidationError(`No active cashbox available to disburse ${rem.payoutCurrency}.`);
      }

      // Ensure funds available
      cashboxService.assertAvailableBalance(box, rem.payoutAmount);
      await cashboxService.modifyBalance(box.id, -rem.payoutAmount, rem.payoutCurrency);

      // Post Disbursement Ledger Entry
      const dateStr = new Date().toISOString().split('T')[0];
      await ledgerService.postEntry({
        transactionRef: `${rem.hawalaCode}-PAY`,
        date: dateStr,
        lines: [
          {
            accountCode: '2010',
            accountName: 'Due to Clearing Agents (Corridor Settlement)',
            debit: rem.payoutAmount,
            credit: 0,
            currency: rem.payoutCurrency,
            description: `Settling inbound Hawala obligation for ${rem.hawalaCode}`,
          },
          {
            accountCode: `1010-${rem.payoutCurrency}`,
            accountName: `Cash in Vault - ${rem.payoutCurrency}`,
            debit: 0,
            credit: rem.payoutAmount,
            currency: rem.payoutCurrency,
            description: `Disbursed cash to beneficiary ${rem.receiverName} (${rem.hawalaCode})`,
          },
        ],
      });

      // Update Remittance Record
      rem.status = 'paid_out';
      rem.paidAt = new Date().toISOString().replace('T', ' ').substring(0, 19);
      rem.payoutOperatorName = ctx.fullName;

      db.auditLogs.unshift({
        id: `AUD-${Date.now()}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        actorId: ctx.userId,
        actorName: ctx.fullName,
        actorRole: ctx.role,
        action: 'HAWALA_PAID_OUT',
        entityType: 'transaction',
        entityId: rem.hawalaCode,
        details: `Disbursed Hawala ${rem.hawalaCode}: ${rem.payoutAmount} ${rem.payoutCurrency} to ${rem.receiverName}`,
        severity: 'info',
        ipAddress: ctx.ipAddress,
      });

      return { ...rem };
    });
  }

  async approveRemittance(hawalaCode: string, ctx: RequestContext): Promise<Remittance> {
    const rem = db.remittances.find(r => r.hawalaCode === hawalaCode);
    if (!rem) throw new NotFoundError('Remittance', hawalaCode);
    rem.status = 'ready_for_payout';

    db.auditLogs.unshift({
      id: `AUD-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actorId: ctx.userId,
      actorName: ctx.fullName,
      actorRole: ctx.role,
      action: 'REMITTANCE_APPROVED',
      entityType: 'transaction',
      entityId: hawalaCode,
      details: `Approved high-value Hawala ${hawalaCode}`,
      severity: 'info',
      ipAddress: ctx.ipAddress,
    });

    return { ...rem };
  }

  async rejectRemittance(hawalaCode: string, reason: string, ctx: RequestContext): Promise<Remittance> {
    const rem = db.remittances.find(r => r.hawalaCode === hawalaCode);
    if (!rem) throw new NotFoundError('Remittance', hawalaCode);
    rem.status = 'cancelled';

    db.auditLogs.unshift({
      id: `AUD-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actorId: ctx.userId,
      actorName: ctx.fullName,
      actorRole: ctx.role,
      action: 'REMITTANCE_REJECTED',
      entityType: 'transaction',
      entityId: hawalaCode,
      details: `Rejected Hawala ${hawalaCode}. Reason: ${reason}`,
      severity: 'warning',
      ipAddress: ctx.ipAddress,
    });

    return { ...rem };
  }
}

export const remittanceService = new RemittanceService();
