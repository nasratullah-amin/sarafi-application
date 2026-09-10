import { db } from '../../database/db';
import { Transaction, CurrencyCode } from '../../../types/finance';
import {
  NotFoundError,
  ValidationError,
  InvalidStateTransitionError,
} from '../../common/errors';
import { RequestContext } from '../../common/types';
import { rateService } from '../rates/rateService';
import { cashboxService } from '../cashboxes/cashboxService';
import { ledgerService } from '../ledger/ledgerService';
import { generateReference } from '../../../utils/formatters';

export interface ExecuteExchangeParams {
  quoteId?: string;
  sourceCurrency: CurrencyCode;
  destinationCurrency: CurrencyCode;
  sourceAmount: number;
  destinationAmount?: number;
  rate?: number;
  fee?: number;
  feeCurrency?: CurrencyCode;
  customerId?: string;
  customerName: string;
  paymentMethod: 'cash' | 'account' | 'hawala' | 'bank_wire';
  cashboxId?: string;
  notes?: string;
  idempotencyKey: string;
}

export class ExchangeService {
  async getTransactions(): Promise<Transaction[]> {
    return [...db.transactions];
  }

  async getTransactionById(idOrRef: string): Promise<Transaction> {
    const tx = db.transactions.find(t => t.id === idOrRef || t.reference === idOrRef);
    if (!tx) throw new NotFoundError('Transaction', idOrRef);
    return { ...tx };
  }

  /**
   * Executes Authoritative OTC Exchange under database transaction & idempotency lock.
   */
  async executeExchange(
    params: ExecuteExchangeParams,
    ctx: RequestContext
  ): Promise<Transaction> {
    const { idempotencyKey } = params;

    // 1. Idempotency Check
    const cached = db.checkAndAcquireIdempotency(idempotencyKey);
    if (cached && cached.body) {
      return cached.body as Transaction;
    }

    try {
      const result = await db.runTransaction(async () => {
        // 2. Validate Currencies & Authoritative Math
        let finalRate = params.rate;
        let finalDestAmount = params.destinationAmount;
        let finalFee = params.fee || 0;

        if (params.quoteId) {
          const quote = rateService.validateQuote(params.quoteId);
          finalRate = quote.rate;
          finalDestAmount = quote.destinationAmount;
          finalFee = quote.fee;
        } else {
          // If no quoteId provided, generate instant authoritative quote
          const quote = await rateService.createQuote(
            params.sourceCurrency,
            params.destinationCurrency,
            params.sourceAmount
          );
          finalRate = quote.rate;
          finalDestAmount = quote.destinationAmount;
          finalFee = quote.fee;
        }

        if (!finalRate || finalRate <= 0 || !finalDestAmount || finalDestAmount <= 0) {
          throw new ValidationError('Invalid calculated rate or destination disbursement amount.');
        }

        // 3. Locate and Lock Cashboxes
        const srcBox = db.cashboxes.find(
          cb => cb.currency === params.sourceCurrency && cb.branchId === ctx.branchId
        ) || db.cashboxes.find(cb => cb.currency === params.sourceCurrency);

        const destBox = db.cashboxes.find(
          cb => cb.currency === params.destinationCurrency && cb.branchId === ctx.branchId
        ) || db.cashboxes.find(cb => cb.currency === params.destinationCurrency);

        if (!srcBox) {
          throw new ValidationError(
            `No active cashbox found for source currency ${params.sourceCurrency} in branch ${ctx.branchName}.`
          );
        }
        if (!destBox) {
          throw new ValidationError(
            `No active cashbox found for destination disbursement currency ${params.destinationCurrency} in branch ${ctx.branchName}.`
          );
        }

        // Verify destination vault has sufficient funds
        cashboxService.assertAvailableBalance(destBox, finalDestAmount);

        // 4. Construct Journal Entries (Double-Entry Bookkeeping)
        const ref = generateReference('TX');
        const now = new Date().toISOString();
        const dateStr = now.split('T')[0];

        const ledgerLines = [
          {
            accountCode: `1010-${params.sourceCurrency}`,
            accountName: `Cash in Vault - ${params.sourceCurrency}`,
            debit: params.sourceAmount + finalFee,
            credit: 0,
            currency: params.sourceCurrency,
            description: `Tender received from ${params.customerName} for FX Ref ${ref}`,
          },
          {
            accountCode: `1010-${params.destinationCurrency}`,
            accountName: `Cash in Vault - ${params.destinationCurrency}`,
            debit: 0,
            credit: finalDestAmount,
            currency: params.destinationCurrency,
            description: `Disbursed to ${params.customerName} for FX Ref ${ref}`,
          },
        ];

        if (finalFee > 0) {
          ledgerLines.push({
            accountCode: '4030',
            accountName: 'OTC Cash Handling Fee Income',
            debit: 0,
            credit: finalFee,
            currency: params.sourceCurrency,
            description: `Exchange handling fee earned on Ref ${ref}`,
          });
        }

        const postedLedgerEntries = await ledgerService.postEntry({
          transactionRef: ref,
          date: dateStr,
          lines: ledgerLines,
        });

        // 5. Update Cashbox Vault Balances
        await cashboxService.modifyBalance(srcBox.id, params.sourceAmount + finalFee, params.sourceCurrency);
        await cashboxService.modifyBalance(destBox.id, -finalDestAmount, params.destinationCurrency);

        // 6. Create Immutable Rate Snapshot
        const foreignCurr = params.sourceCurrency !== 'AFN' ? params.sourceCurrency : params.destinationCurrency;
        const targetCurrency = db.currencies.find(c => c.code === foreignCurr);

        const rateSnapshot = {
          appliedRate: finalRate,
          tradeMode: params.sourceCurrency !== 'AFN' ? ('BUY' as const) : ('SELL' as const),
          referenceMarketRate: targetCurrency?.midRate || finalRate,
          operationalBuyRate: targetCurrency?.buyRate || finalRate,
          operationalSellRate: targetCurrency?.sellRate || finalRate,
          rateSource: targetCurrency?.source || 'MANUAL_DEALER',
          rateTimestamp: targetCurrency?.lastUpdated || now,
          rateFreshness: targetCurrency?.status || 'LIVE',
          spreadCaptured: targetCurrency ? Math.abs(targetCurrency.sellRate - targetCurrency.buyRate) : 0,
          fee: finalFee,
          calculatedAt: now,
        };

        // 7. Persist Transaction Record
        const newTx: Transaction = {
          id: `TX-${Date.now()}`,
          reference: ref,
          type: 'exchange',
          date: dateStr,
          createdAt: now.replace('T', ' ').substring(0, 19),
          completedAt: now.replace('T', ' ').substring(0, 19),
          customerId: params.customerId,
          customerName: params.customerName,
          sourceCurrency: params.sourceCurrency,
          destinationCurrency: params.destinationCurrency,
          sourceAmount: params.sourceAmount,
          destinationAmount: finalDestAmount,
          rate: finalRate,
          fee: finalFee,
          feeCurrency: params.feeCurrency || params.sourceCurrency,
          branchId: ctx.branchId,
          branchName: ctx.branchName,
          operatorId: ctx.userId,
          operatorName: ctx.fullName,
          status: 'completed',
          paymentMethod: params.paymentMethod,
          cashboxId: destBox.id,
          notes: params.notes || 'Counter FX Exchange transaction executed.',
          idempotencyKey,
          complianceVerified: true,
          rateSnapshot,
          ledgerEntries: postedLedgerEntries,
        };

        db.transactions.unshift(newTx);

        // 8. Record Immutable Audit Event
        db.auditLogs.unshift({
          id: `AUD-${Date.now()}`,
          timestamp: now.replace('T', ' ').substring(0, 19),
          actorId: ctx.userId,
          actorName: ctx.fullName,
          actorRole: ctx.role,
          action: 'TRANSACTION_CREATED',
          entityType: 'transaction',
          entityId: ref,
          details: `FX executed: ${params.sourceAmount} ${params.sourceCurrency} -> ${finalDestAmount} ${params.destinationCurrency} @ ${finalRate}`,
          severity: 'info',
          ipAddress: ctx.ipAddress,
        });

        return newTx;
      });

      // Complete Idempotency
      db.completeIdempotency(idempotencyKey, 201, result);
      return result;
    } catch (err) {
      db.failIdempotency(idempotencyKey);
      throw err;
    }
  }

  /**
   * Reverses an executed transaction with counterbalancing ledger entries.
   */
  async reverseTransaction(
    idOrRef: string,
    reason: string,
    ctx: RequestContext
  ): Promise<Transaction> {
    if (!reason || reason.trim().length < 5) {
      throw new ValidationError('A detailed supervisory reason is required to authorize a transaction reversal.');
    }

    return db.runTransaction(async () => {
      const tx = db.transactions.find(t => t.id === idOrRef || t.reference === idOrRef);
      if (!tx) throw new NotFoundError('Transaction', idOrRef);

      if (tx.status === 'reversed') {
        throw new InvalidStateTransitionError('Transaction', 'reversed', 'reversed');
      }
      if (tx.status !== 'completed') {
        throw new InvalidStateTransitionError('Transaction', tx.status, 'reversed');
      }

      // Restore Cashbox Vaults
      const srcBox = db.cashboxes.find(cb => cb.currency === tx.sourceCurrency);
      const destBox = db.cashboxes.find(cb => cb.currency === tx.destinationCurrency);

      if (srcBox) {
        await cashboxService.modifyBalance(srcBox.id, -(tx.sourceAmount + tx.fee), tx.sourceCurrency);
      }
      if (destBox) {
        await cashboxService.modifyBalance(destBox.id, tx.destinationAmount, tx.destinationCurrency);
      }

      // Post Reversal Journal Entries
      const reversalRef = `${tx.reference}-REV`;
      const dateStr = new Date().toISOString().split('T')[0];

      await ledgerService.postEntry({
        transactionRef: reversalRef,
        date: dateStr,
        lines: [
          {
            accountCode: `1010-${tx.destinationCurrency}`,
            accountName: `Cash in Vault - ${tx.destinationCurrency}`,
            debit: tx.destinationAmount,
            credit: 0,
            currency: tx.destinationCurrency,
            description: `Reversal restitution of ${tx.destinationCurrency} for ${tx.reference}`,
          },
          {
            accountCode: `1010-${tx.sourceCurrency}`,
            accountName: `Cash in Vault - ${tx.sourceCurrency}`,
            debit: 0,
            credit: tx.sourceAmount + tx.fee,
            currency: tx.sourceCurrency,
            description: `Reversal reimbursement of tender for ${tx.reference}`,
          },
        ],
      });

      // Update State
      tx.status = 'reversed';
      tx.reversalReason = reason;
      tx.reversalApprovedBy = ctx.fullName;

      db.auditLogs.unshift({
        id: `AUD-${Date.now()}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        actorId: ctx.userId,
        actorName: ctx.fullName,
        actorRole: ctx.role,
        action: 'TRANSACTION_REVERSED',
        entityType: 'transaction',
        entityId: tx.reference,
        details: `Reversed FX ${tx.reference}. Reason: ${reason}`,
        severity: 'critical',
        ipAddress: ctx.ipAddress,
      });

      return { ...tx };
    });
  }
}

export const exchangeService = new ExchangeService();
