import { db } from '../../database/db';
<<<<<<< HEAD
import {
  CurrencyCode,
  CurrencyInfo,
  CurrencyRateHistory,
  MarketReferenceQuote,
  RateSource,
  RateStatus,
} from '../../../types/finance';
=======
import { CurrencyCode, CurrencyInfo, CurrencyRateHistory, RateSource, RateStatus } from '../../../types/finance';
>>>>>>> 19621d1 (updated5)
import { NotFoundError, ValidationError, RateExpiredError } from '../../common/errors';
import { RateQuote, RequestContext } from '../../common/types';
import { Money } from '../../common/money';
import { marketRateProvider } from './rateProvider';

class RateService {
  // Quote cache with TTL
  private quotes = new Map<string, RateQuote>();

<<<<<<< HEAD
  constructor() {
    // Perform non-blocking initial market rate hydration
    marketRateProvider.fetchMarketRates(false).catch(err => {
      console.warn('[RateService] Background initial market fetch note:', err.message);
    });
  }

=======
>>>>>>> 19621d1 (updated5)
  /**
   * Computes server-authoritative rate freshness
   */
  private calculateFreshness(lastUpdatedStr: string): RateStatus {
    const ageMs = Date.now() - new Date(lastUpdatedStr).getTime();
    const ageMinutes = ageMs / (1000 * 60);
    if (ageMinutes <= 30) return 'LIVE';
<<<<<<< HEAD
    if (ageMinutes <= 240) return 'STALE';
    return 'OFFLINE';
  }

  /**
   * Retrieves operational rates enriched with verified external market reference benchmarks.
   */
  async getCurrencies(): Promise<CurrencyInfo[]> {
    const marketQuotes = marketRateProvider.getLastCachedQuotes();
    const marketMap = new Map<CurrencyCode, MarketReferenceQuote>();
    for (const q of marketQuotes) {
      marketMap.set(q.currencyCode, q);
    }

    return db.currencies.map(c => {
      const ref = marketMap.get(c.code);
      const status = this.calculateFreshness(c.lastUpdated);
      const refRate = ref ? ref.referenceRate : c.midRate;
      const spreadAgainstMarket = refRate > 0 ? Math.round(((c.sellRate - refRate) / refRate * 100) * 100) / 100 : 0;

      return {
        ...c,
        status,
        referenceMarketRate: refRate,
        referenceSource: ref ? ref.provider : 'Sarai Shahzada Dealer Composite',
        referenceTimestamp: ref ? ref.lastFetchedAt : c.lastUpdated,
        referenceFreshness: (ref ? ref.freshness : status) as RateStatus,
        spreadAgainstMarket,
        anomalyDetected: ref?.anomalyDetected || false,
      };
    });
  }

  async getCurrency(code: CurrencyCode): Promise<CurrencyInfo> {
    const all = await this.getCurrencies();
    const found = all.find(item => item.code === code);
    if (!found) throw new NotFoundError('Currency', code);
    return found;
=======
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
>>>>>>> 19621d1 (updated5)
  }

  /**
   * Returns verified external reference quotes from the provider abstraction.
   */
  async getMarketReferenceQuotes(forceRefresh = false): Promise<MarketReferenceQuote[]> {
    return marketRateProvider.fetchMarketRates(forceRefresh);
  }

  /**
   * Synchronizes reference market quotes from verified external provider.
   */
  async syncMarketRates(ctx: RequestContext): Promise<{
    syncedAt: string;
    quotes: MarketReferenceQuote[];
    providerMeta: ReturnType<typeof marketRateProvider.getProviderMetadata>;
  }> {
    const quotes = await marketRateProvider.fetchMarketRates(true);
    const meta = marketRateProvider.getProviderMetadata();
    const now = new Date().toISOString();

    // Log sync event to system audit
    db.auditLogs.unshift({
      id: `AUD-${Date.now()}`,
      timestamp: now.replace('T', ' ').substring(0, 19),
      actorId: ctx.userId,
      actorName: ctx.fullName,
      actorRole: ctx.role,
      action: 'MARKET_RATES_SYNCED',
      entityType: 'rate',
      entityId: 'ALL',
      details: `Manual market rate refresh requested by ${ctx.fullName}. Provider: ${meta.provider} (${meta.status}). Received ${quotes.length} verified quotes.`,
      severity: 'info',
      ipAddress: ctx.ipAddress,
    });

    return {
      syncedAt: now,
      quotes,
      providerMeta: meta,
    };
  }

  async getRateHistory(code?: CurrencyCode): Promise<CurrencyRateHistory[]> {
    let history = [...db.rateHistory];
    if (code) {
      history = history.filter(h => h.currencyCode === code);
    }
    return history.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  /**
   * Updates authoritative Sarafi operational buy/sell rates.
   * Preserves full non-destructive audit trail in CurrencyRateHistory.
   */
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
      throw new ValidationError(`Arbitrage/Spread error: Buy rate (${buyRate}) must be strictly less than Sell rate (${sellRate}).`);
    }

    const index = db.currencies.findIndex(c => c.code === code);
    if (index === -1) throw new NotFoundError('Currency', code);

    const old = db.currencies[index];
    const beforeState = `${old.buyRate}/${old.sellRate}`;
<<<<<<< HEAD
    const midRate = Math.round(((buyRate + sellRate) / 2) * 10000) / 10000;
    const spread = Math.round(Math.abs(sellRate - buyRate) * 10000) / 10000;
    const now = new Date();
    const timestamp = now.toISOString();
    const source: RateSource = options?.source || 'MANUAL_DEALER';
    const reason = options?.reason || 'Authorized dealer rate adjustment';
=======
    const midRate = (buyRate + sellRate) / 2;
    const spread = Math.abs(sellRate - buyRate);
    const now = new Date();
    const timestamp = now.toISOString();
    const source: RateSource = options?.source || 'MANUAL_DEALER';
    const reason = options?.reason || 'Dealer market quote broadcast';
>>>>>>> 19621d1 (updated5)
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

<<<<<<< HEAD
    // Log to audit trail
=======
    // Log to audit
>>>>>>> 19621d1 (updated5)
    db.auditLogs.unshift({
      id: `AUD-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actorId: ctx.userId,
      actorName: ctx.fullName,
      actorRole: ctx.role,
      action: 'RATE_MODIFIED',
      entityType: 'rate',
      entityId: code,
<<<<<<< HEAD
      details: `Operational rate for ${code}/AFN updated by ${ctx.fullName}: Buy ${buyRate}, Sell ${sellRate} (Spread: ${spread.toFixed(4)}, Source: ${source}, Reason: ${reason})`,
=======
      details: `Rate for ${code}/AFN updated by ${ctx.fullName}: Buy ${buyRate}, Sell ${sellRate} (Spread: ${spread.toFixed(4)}, Source: ${source}, Reason: ${reason})`,
>>>>>>> 19621d1 (updated5)
      beforeState,
      afterState: `${buyRate}/${sellRate}`,
      severity: 'info',
      ipAddress: ctx.ipAddress,
    });

    return this.getCurrency(code);
  }

  /**
   * Applies an automated margin rule (Buy margin % below market, Sell margin % above market)
   * derived from verified reference benchmark.
   */
  async applySpreadRule(
    code: CurrencyCode,
    buyMarginPct: number,
    sellMarginPct: number,
    ctx: RequestContext,
    reason?: string
  ): Promise<CurrencyInfo> {
    if (buyMarginPct < 0 || sellMarginPct < 0 || buyMarginPct > 15 || sellMarginPct > 15) {
      throw new ValidationError('Margin percentages must be between 0% and 15%.');
    }

    const current = await this.getCurrency(code);
    const benchmark = current.referenceMarketRate || current.midRate;

    if (!benchmark || benchmark <= 0) {
      throw new ValidationError(`No valid reference market rate found for ${code} to apply margin rule.`);
    }

    // Calculate operational rates
    const decimals = code === 'IRR' ? 5 : code === 'PKR' ? 4 : 2;
    const factor = Math.pow(10, decimals);

    const calculatedBuy = Math.floor(benchmark * (1 - buyMarginPct / 100) * factor) / factor;
    const calculatedSell = Math.ceil(benchmark * (1 + sellMarginPct / 100) * factor) / factor;

    const actionReason = reason || `Automated spread rule applied: -${buyMarginPct}% / +${sellMarginPct}% vs benchmark ${benchmark} AFN`;

    return this.updateRate(code, calculatedBuy, calculatedSell, ctx, {
      source: 'MARKET_BENCHMARK',
      reason: actionReason,
    });
  }

  /**
   * Generates an authoritative rate quote locked for 45 seconds using decimal precision arithmetic.
   */
  async createQuote(
    sourceCurrency: CurrencyCode,
    destinationCurrency: CurrencyCode,
    sourceAmount: number
  ): Promise<RateQuote> {
    if (sourceAmount <= 0) {
      throw new ValidationError('Source amount must be strictly greater than zero.');
    }

    const src = await this.getCurrency(sourceCurrency);
    const dest = await this.getCurrency(destinationCurrency);

    let effectiveRate = 1;
    let fee = 0;

    if (sourceCurrency === destinationCurrency) {
      effectiveRate = 1;
    } else if (sourceCurrency === 'USD' && destinationCurrency === 'AFN') {
      // Customer sells USD to Sarafi -> Sarafi pays buyRate
      effectiveRate = src.buyRate;
    } else if (sourceCurrency === 'AFN' && destinationCurrency === 'USD') {
      // Customer buys USD from Sarafi with AFN -> Sarafi sells at sellRate
      effectiveRate = 1 / dest.sellRate;
    } else if (sourceCurrency !== 'AFN' && destinationCurrency === 'AFN') {
      // Customer sells foreign currency for AFN
      effectiveRate = src.buyRate;
    } else if (sourceCurrency === 'AFN' && destinationCurrency !== 'AFN') {
      // Customer buys foreign currency with AFN
      effectiveRate = 1 / dest.sellRate;
    } else {
      // Cross-currency conversion via AFN pivot
      const srcInAFN = src.buyRate;
      const destInAFN = dest.sellRate;
      effectiveRate = srcInAFN / destInAFN;
    }

    // High-precision decimal calculation
    const destAmount = sourceAmount * effectiveRate;
    const roundedDest = Math.round(destAmount * 100) / 100;

    // Standard institutional fee calculation
    if (sourceCurrency === 'USD' && sourceAmount >= 10000) {
      fee = 0; // High-volume fee waiver
    } else {
      fee = Math.max(0, Math.round(sourceAmount * 0.001 * 100) / 100);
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
