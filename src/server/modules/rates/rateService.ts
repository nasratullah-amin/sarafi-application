import { db } from '../../database/db';
import { CurrencyCode, CurrencyInfo, CurrencyRateHistory, RateSource, RateStatus } from '../../../types/finance';
import { NotFoundError, ValidationError, RateExpiredError } from '../../common/errors';
import { RateQuote, RequestContext } from '../../common/types';
import { Money } from '../../common/money';

class RateService {
  // Quote cache with TTL
  private quotes = new Map<string, RateQuote>();

  /**
   * Computes server-authoritative rate freshness
   */
  private calculateFreshness(lastUpdatedStr: string): RateStatus {
    const ageMs = Date.now() - new Date(lastUpdatedStr).getTime();
    const ageMinutes = ageMs / (1000 * 60);
    if (ageMinutes <= 30) return 'LIVE';
    if (ageMinutes <= 180) return 'STALE';
    return 'OFFLINE';
  }

  async getCurrencies(): Promise<CurrencyInfo[]> {
    return db.currencies.map(c => ({
      ...c,
      status: this.calculateFreshness(c.lastUpdated),
    }));
  }

  async getCurrency(code: CurrencyCode): Promise<CurrencyInfo> {
    const c = db.currencies.find(item => item.code === code);
    if (!c) throw new NotFoundError('Currency', code);
    return {
      ...c,
      status: this.calculateFreshness(c.lastUpdated),
    };
  }

  async getRateHistory(code?: CurrencyCode): Promise<CurrencyRateHistory[]> {
    let history = [...db.rateHistory];
    if (code) {
      history = history.filter(h => h.currencyCode === code);
    }
    return history.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  async updateRate(
    code: CurrencyCode,
    buyRate: number,
    sellRate: number,
    ctx: RequestContext,
    options?: { source?: RateSource; reason?: string; effectiveUntil?: string }
  ): Promise<CurrencyInfo> {
    if (buyRate <= 0 || sellRate <= 0) {
      throw new ValidationError('Exchange rates must be strictly positive values.');
    }
    if (buyRate >= sellRate) {
      throw new ValidationError(`Arbitrage/Spread error: Buy rate (${buyRate}) must be less than Sell rate (${sellRate}).`);
    }

    const index = db.currencies.findIndex(c => c.code === code);
    if (index === -1) throw new NotFoundError('Currency', code);

    const old = db.currencies[index];
    const beforeState = `${old.buyRate}/${old.sellRate}`;
    const midRate = (buyRate + sellRate) / 2;
    const spread = Math.abs(sellRate - buyRate);
    const now = new Date();
    const timestamp = now.toISOString();
    const source: RateSource = options?.source || 'MANUAL_DEALER';
    const reason = options?.reason || 'Dealer market quote broadcast';
    const effectiveFrom = timestamp;
    const effectiveUntil = options?.effectiveUntil || new Date(now.getTime() + 86400000).toISOString();
    const newVersion = (old.version || 1) + 1;

    db.currencies[index] = {
      ...old,
      buyRate,
      sellRate,
      midRate,
      spread,
      lastUpdated: timestamp,
      source,
      status: 'LIVE',
      effectiveFrom,
      effectiveUntil,
      version: newVersion,
      notes: reason,
    };

    // Traceable rate history - NEVER destructively overwrite without traceable ledger
    const historyEntry: CurrencyRateHistory = {
      id: `RH-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`,
      pair: `${code}/AFN`,
      currencyCode: code,
      previousBuyRate: old.buyRate,
      previousSellRate: old.sellRate,
      newBuyRate: buyRate,
      newSellRate: sellRate,
      midRate,
      spread,
      source,
      actor: ctx.fullName || 'Chief Dealer',
      reason,
      timestamp,
      effectiveFrom,
      effectiveUntil,
      status: 'LIVE',
    };
    db.rateHistory.unshift(historyEntry);

    // Log to audit
    db.auditLogs.unshift({
      id: `AUD-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actorId: ctx.userId,
      actorName: ctx.fullName,
      actorRole: ctx.role,
      action: 'RATE_MODIFIED',
      entityType: 'rate',
      entityId: code,
      details: `Rate for ${code}/AFN updated by ${ctx.fullName}: Buy ${buyRate}, Sell ${sellRate} (Spread: ${spread.toFixed(4)}, Source: ${source}, Reason: ${reason})`,
      beforeState,
      afterState: `${buyRate}/${sellRate}`,
      severity: 'info',
      ipAddress: ctx.ipAddress,
    });

    return { ...db.currencies[index] };
  }

  /**
   * Generates an authoritative rate quote locked for 45 seconds.
   */
  async createQuote(
    sourceCurrency: CurrencyCode,
    destinationCurrency: CurrencyCode,
    sourceAmount: number
  ): Promise<RateQuote> {
    if (sourceAmount <= 0) {
      throw new ValidationError('Source amount must be greater than zero.');
    }

    const src = await this.getCurrency(sourceCurrency);
    const dest = await this.getCurrency(destinationCurrency);

    let effectiveRate = 1;
    let fee = 0;

    if (sourceCurrency === destinationCurrency) {
      effectiveRate = 1;
    } else if (sourceCurrency === 'USD' && destinationCurrency === 'AFN') {
      // Selling USD for AFN -> Customer gets AFN at BuyRate
      effectiveRate = src.buyRate;
    } else if (sourceCurrency === 'AFN' && destinationCurrency === 'USD') {
      // Buying USD with AFN -> Customer buys at SellRate
      effectiveRate = 1 / dest.sellRate;
    } else {
      // Cross-currency conversion via AFN intermediate
      const srcInAFN = src.buyRate;
      const destInAFN = dest.sellRate;
      effectiveRate = srcInAFN / destInAFN;
    }

    const srcMoney = Money.from(sourceAmount, sourceCurrency);
    const destAmount = srcMoney.toNumber() * effectiveRate;
    const roundedDest = Math.round(destAmount * 100) / 100;

    // Standard institutional fee calculation
    if (sourceCurrency === 'USD' && sourceAmount >= 10000) {
      fee = 0; // High-volume fee waiver
    } else {
      fee = Math.max(1, Math.round(sourceAmount * 0.001 * 100) / 100);
    }

    const quoteId = `QTE-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const expiresAt = new Date(Date.now() + 45000).toISOString();

    const quote: RateQuote = {
      quoteId,
      sourceCurrency,
      destinationCurrency,
      sourceAmount,
      destinationAmount: roundedDest,
      rate: Math.round(effectiveRate * 10000) / 10000,
      spread: Math.abs(src.spread || 0.25),
      fee,
      feeCurrency: sourceCurrency,
      expiresAt,
    };

    this.quotes.set(quoteId, quote);
    return quote;
  }

  validateQuote(quoteId: string): RateQuote {
    const quote = this.quotes.get(quoteId);
    if (!quote) throw new RateExpiredError(quoteId);

    const now = new Date();
    if (new Date(quote.expiresAt) < now) {
      this.quotes.delete(quoteId);
      throw new RateExpiredError(quoteId);
    }

    return quote;
  }
}

export const rateService = new RateService();
