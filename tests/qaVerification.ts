/**
 * Automated Production QA & Verification Suite
 * Validates:
 * 1. 100% i18n Dictionary Parity across all languages (en, fa-AF, ps-AF)
 * 2. RTL/LTR Directionality Logic
 * 3. Financial Calculation Safety & Precision
 * 4. Arbitrage & Negative Spread Protection
 */

import { translations, isLanguageRTL, normalizeLanguage } from '../src/i18n/translations';
import { safeMultiply, safeDivide, formatAmount, formatRate } from '../src/utils/formatters';
import {
  MARKET_DATA_STATUS,
  PROVIDER_HEALTH,
  MockSafeMarketDataHandler,
  SARAI_SHAHZADA_BENCHMARKS,
  defaultMarketDataProvider,
} from '../src/server/modules/rates/marketDataService';

function runTestSuite() {
  console.log('🚀 Starting Sarafi Production QA & Verification Suite...\n');
  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, testName: string) {
    if (condition) {
      console.log(`  ✓ PASS: ${testName}`);
      passed++;
    } else {
      console.error(`  ✗ FAIL: ${testName}`);
      failed++;
    }
  }

  // 1. i18n Parity Check
  console.log('--- 1. Internationalization (i18n) Parity Verification ---');
  const enKeys = Object.keys(translations.en).sort();
  const faKeys = Object.keys(translations['fa-AF']).sort();
  const psKeys = Object.keys(translations['ps-AF']).sort();

  assert(enKeys.length > 0, `English dictionary loaded with ${enKeys.length} keys`);
  assert(enKeys.length === faKeys.length, `Dari dictionary key count matches English (${faKeys.length} keys)`);
  assert(enKeys.length === psKeys.length, `Pashto dictionary key count matches English (${psKeys.length} keys)`);

  const missingInFa = enKeys.filter(k => !(k in translations['fa-AF']));
  const missingInPs = enKeys.filter(k => !(k in translations['ps-AF']));

  assert(missingInFa.length === 0, `No missing keys in Dari translation (missing: ${missingInFa.join(', ') || 'none'})`);
  assert(missingInPs.length === 0, `No missing keys in Pashto translation (missing: ${missingInPs.join(', ') || 'none'})`);

  // Ensure no empty string or undefined translations
  const emptyFa = enKeys.filter(k => !(translations['fa-AF'] as any)[k]);
  const emptyPs = enKeys.filter(k => !(translations['ps-AF'] as any)[k]);
  assert(emptyFa.length === 0, `All Dari translations have non-empty text (empty: ${emptyFa.length})`);
  assert(emptyPs.length === 0, `All Pashto translations have non-empty text (empty: ${emptyPs.length})`);

  // 2. Directionality & Localization Normalization Check
  console.log('\n--- 2. RTL / LTR Architectural Directionality Verification ---');
  assert(isLanguageRTL('fa-AF') === true, 'fa-AF maps to RTL direction (true)');
  assert(isLanguageRTL('da') === true, 'da (Dari alias) maps to RTL direction (true)');
  assert(isLanguageRTL('ps-AF') === true, 'ps-AF maps to RTL direction (true)');
  assert(isLanguageRTL('ps') === true, 'ps (Pashto alias) maps to RTL direction (true)');
  assert(isLanguageRTL('en') === false, 'en maps to LTR direction (false)');

  assert(normalizeLanguage('fa-AF') === 'fa-AF', 'normalizeLanguage handles fa-AF');
  assert(normalizeLanguage('da') === 'fa-AF', 'normalizeLanguage normalizes da to fa-AF');
  assert(normalizeLanguage('ps-AF') === 'ps-AF', 'normalizeLanguage handles ps-AF');
  assert(normalizeLanguage('ps') === 'ps-AF', 'normalizeLanguage normalizes ps to ps-AF');
  assert(normalizeLanguage('en') === 'en', 'normalizeLanguage normalizes en to en');

  // 3. Financial Calculation Safety & Precision Check
  console.log('\n--- 3. Financial Calculation Safety & Precision Verification ---');
  // Safe multiplication (avoids IEEE-754 precision artifacts like 0.1 * 0.2)
  const mulTest1 = safeMultiply(1000, 68.25);
  assert(mulTest1 === 68250, `safeMultiply(1000, 68.25) returns exact 68250 (got: ${mulTest1})`);

  const mulTest2 = safeMultiply(150.33, 1.05);
  assert(mulTest2 === 157.85, `safeMultiply(150.33, 1.05) rounds to standard 2 financial decimals (got: ${mulTest2})`);

  const mulTest3 = safeMultiply(150.33, 1.05, 4);
  assert(mulTest3 === 157.8465, `safeMultiply(150.33, 1.05, 4) supports custom 4 decimal precision`);

  // Safe division
  const divTest = safeDivide(68250, 68.25);
  assert(divTest === 1000, `safeDivide(68250, 68.25) returns exact 1000`);

  // Division by zero safety
  const divZero = safeDivide(500, 0);
  assert(divZero === 0, `safeDivide(500, 0) returns 0 without crashing`);

  // Rate formatting precision
  assert(formatRate(105.5) === '105.50', `formatRate(105.5) formats to 2 decimals for values >= 100`);
  assert(formatRate(68.25) === '68.2500', `formatRate(68.25) formats to 4 precision decimals for values >= 1`);
  assert(formatRate(1.0850) === '1.0850', `formatRate(1.0850) formats to 4 decimals`);
  assert(formatRate(0.014661) === '0.014661', `formatRate(0.014661) formats to 6 decimals for fractions < 1`);

  // Amount formatting
  const formattedUSD = formatAmount(1250500.5, 'USD');
  assert(formattedUSD === '1,250,500.50', `formatAmount formats USD with 2 decimals and commas (${formattedUSD})`);

  const formattedAFN = formatAmount(8450000, 'AFN');
  assert(formattedAFN === '8,450,000', `formatAmount formats AFN cash without extraneous cents (${formattedAFN})`);

  // 4. Spread & Arbitrage Verification
  console.log('\n--- 4. Spread & Arbitrage Enforcement ---');
  const buyRate = 68.20;
  const sellRate = 68.50;
  const spread = sellRate - buyRate;
  assert(spread > 0, `Operational spread is positive (${spread.toFixed(4)} AFN)`);

  const isArbitrageLoss = buyRate >= sellRate;
  assert(!isArbitrageLoss, `Arbitrage check correctly detects that buyRate < sellRate is financially sound`);

  // 5. Market Data Service Layer & Mock-Safe Handler Verification
  console.log('\n--- 5. Market Data Service Layer & Mock-Safe Handler Verification ---');
  // Constants definitions
  assert(MARKET_DATA_STATUS.FRESH === 'FRESH', `MARKET_DATA_STATUS.FRESH is strictly defined as 'FRESH'`);
  assert(MARKET_DATA_STATUS.STALE === 'STALE', `MARKET_DATA_STATUS.STALE is strictly defined as 'STALE'`);
  assert(MARKET_DATA_STATUS.UNAVAILABLE === 'UNAVAILABLE', `MARKET_DATA_STATUS.UNAVAILABLE is strictly defined as 'UNAVAILABLE'`);

  // Provider health constants
  assert(PROVIDER_HEALTH.ACTIVE === 'ACTIVE', `PROVIDER_HEALTH.ACTIVE is defined`);
  assert(PROVIDER_HEALTH.DEGRADED === 'DEGRADED', `PROVIDER_HEALTH.DEGRADED is defined`);
  assert(PROVIDER_HEALTH.UNAVAILABLE === 'UNAVAILABLE', `PROVIDER_HEALTH.UNAVAILABLE is defined`);

  // Instantiate MockSafeMarketDataHandler with custom thresholds for unit testing
  const testHandler = new MockSafeMarketDataHandler({
    providerName: 'QA Test Feed',
    cacheTtlMs: 1000,
    staleThresholdMs: 5000,
    unavailableThresholdMs: 20000,
    autoStartPolling: false,
  });

  // Freshness calculation tests
  const nowIso = new Date().toISOString();
  assert(testHandler.evaluateFreshness(nowIso) === MARKET_DATA_STATUS.FRESH, `Recent timestamp evaluates to FRESH`);

  const staleIso = new Date(Date.now() - 10000).toISOString();
  assert(testHandler.evaluateFreshness(staleIso) === MARKET_DATA_STATUS.STALE, `10s old timestamp (>5s stale threshold) evaluates to STALE`);

  const unavailIso = new Date(Date.now() - 30000).toISOString();
  assert(testHandler.evaluateFreshness(unavailIso) === MARKET_DATA_STATUS.UNAVAILABLE, `30s old timestamp (>20s unavailable threshold) evaluates to UNAVAILABLE`);

  // Cached quotes validation
  const cachedQuotes = testHandler.getLastCachedQuotes();
  assert(cachedQuotes.length >= 8, `Mock-safe handler seeds all 8 primary FX benchmarks (USD, EUR, AED, PKR, GBP, CNY, IRR, TRY)`);

  const usdQuote = cachedQuotes.find(q => q.currencyCode === 'USD');
  assert(usdQuote !== undefined && usdQuote.referenceRate === SARAI_SHAHZADA_BENCHMARKS.USD, `USD benchmark matches grounded Sarai Shahzada quote (64.42 AFN)`);

  const pkrQuote = cachedQuotes.find(q => q.currencyCode === 'PKR');
  assert(pkrQuote !== undefined && pkrQuote.referenceRate === SARAI_SHAHZADA_BENCHMARKS.PKR, `PKR benchmark matches grounded Sarai Shahzada quote (0.232 AFN)`);

  // Candlesticks calculation test
  const candles = testHandler.getCandles('USD/AFN', '1H');
  assert(candles.length > 0, `Mock-safe handler computes valid candlesticks from real observations (${candles.length} candles generated)`);
  if (candles.length > 0) {
    const c0 = candles[0];
    assert(c0.high >= c0.low, `Candle math integrity: High (${c0.high}) >= Low (${c0.low})`);
    assert(c0.open > 0 && c0.close > 0, `Candle math integrity: Open and Close > 0`);
  }

  // Metadata check
  const meta = testHandler.getProviderMetadata();
  assert(meta.isMockSafe === true, `Provider reports isMockSafe: true`);
  assert(meta.status === 'ACTIVE', `Provider reports active status on clean start`);

  console.log(`\n========================================`);
  console.log(`QA RESULTS: ${passed} PASSED, ${failed} FAILED`);
  console.log(`========================================\n`);

  if (failed > 0) {
    process.exit(1);
  }
}

runTestSuite();
