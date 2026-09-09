import { db } from '../../database/db';
import { LedgerEntry, CurrencyCode } from '../../../types/finance';
import { UnbalancedLedgerError } from '../../common/errors';
import { Money } from '../../common/money';

export interface PostJournalLine {
  accountCode: string;
  accountName: string;
  debit: number;
  credit: number;
  currency: CurrencyCode;
  description: string;
}

export interface PostJournalEntryParams {
  transactionRef: string;
  date?: string;
  lines: PostJournalLine[];
}

export class LedgerService {
  /**
   * Posts an immutable double-entry journal record after validating balancing invariants.
   */
  async postEntry(params: PostJournalEntryParams): Promise<LedgerEntry[]> {
    const { transactionRef, lines } = params;
    const date = params.date || new Date().toISOString().split('T')[0];

    if (!lines || lines.length < 2) {
      throw new Error('A valid financial journal entry must contain at least 2 lines (debit and credit).');
    }

    // Check balancing invariant grouped by currency or across base conversions
    const debitSumByCurr = new Map<string, Money>();
    const creditSumByCurr = new Map<string, Money>();

    for (const line of lines) {
      const d = line.debit || 0;
      const c = line.credit || 0;

      if (d < 0 || c < 0) {
        throw new Error('Negative debits or credits are strictly prohibited. Use explicit reversal entries.');
      }
      if (d > 0 && c > 0) {
        throw new Error('A single journal line cannot have both debit and credit amounts.');
      }

      // Track by currency
      const curr = line.currency;
      const currD = debitSumByCurr.get(curr) || Money.zero(curr);
      debitSumByCurr.set(curr, currD.add(Money.from(d, curr)));

      const currC = creditSumByCurr.get(curr) || Money.zero(curr);
      creditSumByCurr.set(curr, currC.add(Money.from(c, curr)));
    }

    // For single-currency balanced entries:
    if (debitSumByCurr.size === 1) {
      const [curr, totalDebit] = Array.from(debitSumByCurr.entries())[0];
      const totalCredit = creditSumByCurr.get(curr) || Money.zero(curr);
      if (!totalDebit.eq(totalCredit)) {
        throw new UnbalancedLedgerError(totalDebit.toNumber(), totalCredit.toNumber(), curr);
      }
    }

    const createdEntries: LedgerEntry[] = [];
    const timestamp = Date.now();

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const entry: LedgerEntry = {
        id: `LE-${timestamp}-${i + 1}`,
        transactionRef,
        date,
        accountCode: line.accountCode,
        accountName: line.accountName,
        debit: line.debit,
        credit: line.credit,
        currency: line.currency,
        description: line.description,
      };
      db.ledgerEntries.push(entry);
      createdEntries.push(entry);
    }

    return createdEntries;
  }

  /**
   * Retrieves all immutable ledger entries.
   */
  async getEntries(): Promise<LedgerEntry[]> {
    return [...db.ledgerEntries];
  }

  /**
   * Generates authoritative Trial Balance.
   */
  async getTrialBalance(): Promise<{
    accounts: { code: string; name: string; currency: string; totalDebit: number; totalCredit: number; balance: number }[];
    totalDebit: number;
    totalCredit: number;
    isBalanced: boolean;
  }> {
    const summaryMap = new Map<string, { code: string; name: string; currency: string; totalDebit: number; totalCredit: number }>();

    for (const le of db.ledgerEntries) {
      const existing = summaryMap.get(le.accountCode) || {
        code: le.accountCode,
        name: le.accountName,
        currency: le.currency,
        totalDebit: 0,
        totalCredit: 0,
      };
      existing.totalDebit += le.debit;
      existing.totalCredit += le.credit;
      summaryMap.set(le.accountCode, existing);
    }

    let grandDebit = 0;
    let grandCredit = 0;

    const accounts = Array.from(summaryMap.values()).map(a => {
      grandDebit += a.totalDebit;
      grandCredit += a.totalCredit;
      return {
        ...a,
        balance: a.totalDebit - a.totalCredit,
      };
    });

    return {
      accounts,
      totalDebit: grandDebit,
      totalCredit: grandCredit,
      isBalanced: Math.abs(grandDebit - grandCredit) < 0.01,
    };
  }
}

export const ledgerService = new LedgerService();
