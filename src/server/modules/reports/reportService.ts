import { db } from '../../database/db';
import { CurrencyCode } from '../../../types/finance';

export class ReportService {
  /**
   * Authoritative Daily Cash Position per Currency
   */
  async getDailyPosition(branchId?: string) {
    const boxes = branchId ? db.cashboxes.filter(c => c.branchId === branchId) : db.cashboxes;

    const summaryByCurrency: Record<string, { expected: number; physical: number; difference: number }> = {};

    for (const b of boxes) {
      if (!summaryByCurrency[b.currency]) {
        summaryByCurrency[b.currency] = { expected: 0, physical: 0, difference: 0 };
      }
      summaryByCurrency[b.currency].expected += b.expectedBalance;
      summaryByCurrency[b.currency].physical += b.physicalBalance;
      summaryByCurrency[b.currency].difference += b.difference;
    }

    const txs = db.transactions.filter(t => t.status === 'completed');
    const totalVolumeUSD = txs.reduce((acc, t) => {
      const vol = t.sourceCurrency === 'USD' ? t.sourceAmount : t.sourceAmount / 68.20;
      return acc + vol;
    }, 0);

    const totalFeesUSD = txs.reduce((acc, t) => {
      const fee = t.feeCurrency === 'USD' ? t.fee : t.fee / 68.20;
      return acc + fee;
    }, 0);

    return {
      asOfDate: new Date().toISOString(),
      cashHoldings: summaryByCurrency,
      completedTransactionsCount: txs.length,
      totalVolumeUSD: Math.round(totalVolumeUSD * 100) / 100,
      totalFeesUSD: Math.round(totalFeesUSD * 100) / 100,
    };
  }

  /**
   * Currency Net Exposure Assessment
   */
  async getCurrencyExposure() {
    const exposures: Record<CurrencyCode, { holdings: number; rateToUSD: number; valueUSD: number; status: 'long' | 'short' | 'neutral' }> = {} as any;

    for (const curr of db.currencies) {
      const boxes = db.cashboxes.filter(c => c.currency === curr.code);
      const holdings = boxes.reduce((acc, b) => acc + b.expectedBalance, 0);
      const rateToUSD = curr.code === 'USD' ? 1 : 1 / (curr.buyRate / 68.20);
      const valueUSD = Math.round(holdings * rateToUSD * 100) / 100;

      exposures[curr.code] = {
        holdings,
        rateToUSD: Math.round(rateToUSD * 10000) / 10000,
        valueUSD,
        status: holdings > 0 ? 'long' : holdings < 0 ? 'short' : 'neutral',
      };
    }

    return exposures;
  }

  /**
   * Authoritative Profit & Loss (P&L) Statement based on general ledger entries
   */
  async getProfitAndLoss() {
    let fxSpreadRevenue = 0;
    let hawalaCommissionIncome = 0;
    let otcFeeIncome = 0;
    let agentExpenses = 0;
    let operatingExpenses = 0;
    let varianceLoss = 0;

    for (const le of db.ledgerEntries) {
      if (le.accountCode.startsWith('4010')) {
        fxSpreadRevenue += le.credit - le.debit;
      } else if (le.accountCode.startsWith('4020')) {
        hawalaCommissionIncome += le.credit - le.debit;
      } else if (le.accountCode.startsWith('4030')) {
        otcFeeIncome += le.credit - le.debit;
      } else if (le.accountCode.startsWith('5010')) {
        agentExpenses += le.debit - le.credit;
      } else if (le.accountCode.startsWith('5020')) {
        operatingExpenses += le.debit - le.credit;
      } else if (le.accountCode.startsWith('5090')) {
        varianceLoss += le.debit - le.credit;
      }
    }

    const totalRevenue = fxSpreadRevenue + (hawalaCommissionIncome * 68.20) + otcFeeIncome;
    const totalExpenses = (agentExpenses * 68.20) + operatingExpenses + varianceLoss;
    const netProfitAFN = totalRevenue - totalExpenses;

    return {
      revenue: {
        fxSpreadRevenueAFN: Math.round(fxSpreadRevenue * 100) / 100,
        hawalaCommissionIncomeUSD: Math.round(hawalaCommissionIncome * 100) / 100,
        otcFeeIncomeAFN: Math.round(otcFeeIncome * 100) / 100,
        totalRevenueAFN: Math.round(totalRevenue * 100) / 100,
      },
      expenses: {
        agentClearanceExpenseUSD: Math.round(agentExpenses * 100) / 100,
        branchOperatingExpenseAFN: Math.round(operatingExpenses * 100) / 100,
        cashboxVarianceExpenseAFN: Math.round(varianceLoss * 100) / 100,
        totalExpensesAFN: Math.round(totalExpenses * 100) / 100,
      },
      netProfitAFN: Math.round(netProfitAFN * 100) / 100,
      netProfitUSD: Math.round((netProfitAFN / 68.20) * 100) / 100,
    };
  }
}

export const reportService = new ReportService();
