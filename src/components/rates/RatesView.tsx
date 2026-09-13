import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  History,
  Clock,
  AlertTriangle,
<<<<<<< HEAD
  Building,
  RefreshCw,
  SlidersHorizontal,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api/apiClient';
import {
  CurrencyCode,
  CurrencyInfo,
  CurrencyRateHistory,
  MarketReferenceQuote,
  RateSource,
  RateStatus,
} from '../../types/finance';
=======
  CheckCircle2,
  Building,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api/apiClient';
import { CurrencyInfo, CurrencyRateHistory, RateSource, RateStatus } from '../../types/finance';
>>>>>>> 19621d1 (updated5)
import { formatRate } from '../../utils/formatters';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { Drawer } from '../common/Drawer';

export const RatesView: React.FC = () => {
  const { role, currentUser, addToast, refreshKey, triggerRefresh, t, isRTL } = useApp();
  const [currencies, setCurrencies] = useState<CurrencyInfo[]>([]);
  const [marketQuotes, setMarketQuotes] = useState<MarketReferenceQuote[]>([]);
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyInfo | null>(null);

<<<<<<< HEAD
  // Syncing state
  const [isSyncing, setIsSyncing] = useState(false);
  const [providerMeta, setProviderMeta] = useState<{
    provider: string;
    status: string;
    lastSync: string | null;
  }>({
    provider: 'Open Exchange Rates (Global Verified Feed)',
    status: 'ACTIVE_CACHED',
    lastSync: null,
  });

=======
>>>>>>> 19621d1 (updated5)
  // Rate edit modal state
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editBuyRate, setEditBuyRate] = useState('');
  const [editSellRate, setEditSellRate] = useState('');
  const [editSource, setEditSource] = useState<RateSource>('MARKET_BENCHMARK');
  const [editReason, setEditReason] = useState('');
  const [editDuration, setEditDuration] = useState('4_hours');
  const [isUpdating, setIsUpdating] = useState(false);

<<<<<<< HEAD
  // Spread Rule Modal State
  const [isSpreadRuleModalOpen, setIsSpreadRuleModalOpen] = useState(false);
  const [ruleBuyMargin, setRuleBuyMargin] = useState('0.40');
  const [ruleSellMargin, setRuleSellMargin] = useState('0.40');
  const [ruleReason, setRuleReason] = useState('');
  const [isApplyingRule, setIsApplyingRule] = useState(false);

=======
>>>>>>> 19621d1 (updated5)
  // Rate history drawer state
  const [isHistoryDrawerOpen, setIsHistoryDrawerOpen] = useState(false);
  const [rateHistoryList, setRateHistoryList] = useState<CurrencyRateHistory[]>([]);
  const [historyCurrencyCode, setHistoryCurrencyCode] = useState<string>('');
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);

  const loadData = async () => {
    try {
<<<<<<< HEAD
      const [currData, quotesData] = await Promise.all([
        api.getCurrencies(),
        api.getMarketReferenceQuotes().catch(() => []),
      ]);
      setCurrencies(currData);
      setMarketQuotes(quotesData);
    } catch {
      // Handled via client fallbacks
=======
      const data = await api.getCurrencies();
      setCurrencies(data);
    } catch {
      // fallback in api client
>>>>>>> 19621d1 (updated5)
    }
  };

  useEffect(() => {
    loadData();
  }, [refreshKey]);

  const handleSyncMarketRates = async () => {
    setIsSyncing(true);
    try {
      const result = await api.syncMarketRates();
      setMarketQuotes(result.quotes);
      setProviderMeta({
        provider: result.providerMeta.provider,
        status: result.providerMeta.status,
        lastSync: result.syncedAt,
      });
      addToast({
        type: 'success',
        title: 'Market Feed Synchronized',
        message: `Received ${result.quotes.length} verified quotes from ${result.providerMeta.provider}.`,
      });
      triggerRefresh();
      loadData();
    } catch (err: any) {
      addToast({
        type: 'error',
        title: t.error,
        message: err.message || 'Failed to sync with market feed.',
      });
    } finally {
      setIsSyncing(false);
    }
  };

  const handleOpenEdit = (c: CurrencyInfo) => {
    setSelectedCurrency(c);
    setEditBuyRate(c.buyRate.toString());
    setEditSellRate(c.sellRate.toString());
    setEditSource(c.source || 'MARKET_BENCHMARK');
    setEditReason('');
    setEditDuration('4_hours');
    setIsEditModalOpen(true);
  };

<<<<<<< HEAD
  const handleOpenSpreadRule = (c: CurrencyInfo) => {
    setSelectedCurrency(c);
    setRuleBuyMargin('0.40');
    setRuleSellMargin('0.40');
    setRuleReason(`Automated benchmark peg vs ${c.referenceSource || 'Market Feed'}`);
    setIsSpreadRuleModalOpen(true);
  };

=======
>>>>>>> 19621d1 (updated5)
  const handleOpenHistory = async (c?: CurrencyInfo) => {
    const code = c ? c.code : '';
    setHistoryCurrencyCode(code);
    setIsHistoryDrawerOpen(true);
    setIsLoadingHistory(true);
    try {
      const history = await api.getRateHistory(code as any);
      setRateHistoryList(history);
    } catch (err: any) {
      addToast({
        type: 'error',
        title: t.error,
        message: err.message || 'Failed to load rate audit history.',
      });
    } finally {
      setIsLoadingHistory(false);
    }
  };

  const handleSaveRate = async () => {
    if (!selectedCurrency) return;
    const buy = parseFloat(editBuyRate);
    const sell = parseFloat(editSellRate);

    if (isNaN(buy) || isNaN(sell) || buy <= 0 || sell <= 0) {
      addToast({
        type: 'error',
        title: 'Invalid Rates',
        message: 'Enter valid numerical rates strictly greater than zero.',
      });
      return;
    }

    if (buy >= sell) {
      addToast({
        type: 'error',
        title: 'Negative Spread / Arbitrage Error',
        message: `Buy rate (${buy}) must be strictly lower than Sell rate (${sell}) to prevent financial loss.`,
      });
      return;
    }

    let effectiveUntilISO: string | undefined;
    const now = new Date();
    if (editDuration === '1_hour') {
      effectiveUntilISO = new Date(now.getTime() + 60 * 60 * 1000).toISOString();
    } else if (editDuration === '4_hours') {
      effectiveUntilISO = new Date(now.getTime() + 4 * 60 * 60 * 1000).toISOString();
    } else if (editDuration === 'eod') {
      const eod = new Date();
      eod.setHours(23, 59, 59, 999);
      effectiveUntilISO = eod.toISOString();
    }

    // Calculate effectiveUntil ISO
    let effectiveUntilISO: string | undefined;
    const now = new Date();
    if (editDuration === '1_hour') {
      effectiveUntilISO = new Date(now.getTime() + 60 * 60 * 1000).toISOString();
    } else if (editDuration === '4_hours') {
      effectiveUntilISO = new Date(now.getTime() + 4 * 60 * 60 * 1000).toISOString();
    } else if (editDuration === 'eod') {
      const eod = new Date();
      eod.setHours(23, 59, 59, 999);
      effectiveUntilISO = eod.toISOString();
    }

    setIsUpdating(true);
    try {
      await api.updateCurrencyRate(
        selectedCurrency.code,
        buy,
        sell,
        currentUser.fullName,
        {
          source: editSource,
<<<<<<< HEAD
          reason: editReason.trim() || 'Scheduled dealer market rate fixing',
=======
          reason: editReason.trim() || 'Scheduled market benchmark rate fixing',
>>>>>>> 19621d1 (updated5)
          effectiveUntil: effectiveUntilISO,
        }
      );

      addToast({
        type: 'success',
        title: 'Rate Broadcasted & Audited',
        message: `${selectedCurrency.code}/AFN rates updated. New Spread: ${(sell - buy).toFixed(4)} AFN.`,
      });
      setIsEditModalOpen(false);
      triggerRefresh();
      loadData();
    } catch (err: any) {
      addToast({
        type: 'error',
        title: t.error,
        message: err.message,
      });
    } finally {
      setIsUpdating(false);
    }
  };

<<<<<<< HEAD
  const handleApplySpreadRule = async () => {
    if (!selectedCurrency) return;
    const buyMargin = parseFloat(ruleBuyMargin);
    const sellMargin = parseFloat(ruleSellMargin);

    if (isNaN(buyMargin) || isNaN(sellMargin) || buyMargin < 0 || sellMargin < 0) {
      addToast({
        type: 'error',
        title: 'Invalid Margin',
        message: 'Margin percentages must be non-negative numbers.',
      });
      return;
    }

    setIsApplyingRule(true);
    try {
      const updated = await api.applySpreadRule(
        selectedCurrency.code,
        buyMargin,
        sellMargin,
        ruleReason.trim() || undefined
      );

      addToast({
        type: 'success',
        title: 'Margin Rule Applied',
        message: `${selectedCurrency.code}/AFN updated: Buy ${updated.buyRate}, Sell ${updated.sellRate}`,
      });
      setIsSpreadRuleModalOpen(false);
      triggerRefresh();
      loadData();
    } catch (err: any) {
      addToast({
        type: 'error',
        title: t.error,
        message: err.message,
      });
    } finally {
      setIsApplyingRule(false);
    }
  };

=======
>>>>>>> 19621d1 (updated5)
  const renderStatusBadge = (status?: RateStatus) => {
    if (status === 'LIVE' || !status) {
      return (
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold font-mono uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          {t.statusLive}
        </span>
      );
    }
    if (status === 'STALE') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold font-mono uppercase bg-amber-50 text-amber-700 border border-amber-200">
          <Clock className="w-2.5 h-2.5" />
          {t.statusStale}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold font-mono uppercase bg-rose-50 text-rose-700 border border-rose-200">
        <AlertTriangle className="w-2.5 h-2.5" />
        {t.statusOffline}
      </span>
    );
  };

  const renderSourceBadge = (source?: RateSource) => {
    switch (source) {
      case 'CENTRAL_BANK':
        return (
          <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
            {t.sourceCentralBank}
          </span>
        );
      case 'MARKET_BENCHMARK':
        return (
<<<<<<< HEAD
          <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
=======
          <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-300">
>>>>>>> 19621d1 (updated5)
            {t.sourceMarket}
          </span>
        );
      case 'BRANCH_APPROVED':
        return (
          <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">
            {t.sourceBranch}
          </span>
        );
      case 'MANUAL_DEALER':
      default:
        return (
          <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-purple-50 text-purple-700 border border-purple-200">
            {t.sourceDealer}
          </span>
        );
    }
  };

  const canEditRates = role === 'manager' || role === 'owner' || role === 'admin';
  const activeCurrencies = currencies.filter(c => c.code !== 'AFN');
  const hasAnomalies = activeCurrencies.some(c => c.anomalyDetected);

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-slate-200">
        <div>
          <h1 className="text-lg sm:text-xl font-black text-slate-950 tracking-tight flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-slate-900" />
            <span>{t.ratesTitle}</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {t.ratesSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
<<<<<<< HEAD
          {canEditRates && (
            <Button
              variant="primary"
              size="sm"
              onClick={handleSyncMarketRates}
              isLoading={isSyncing}
              className="flex items-center gap-1.5 text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{t.syncRates}</span>
            </Button>
          )}

=======
>>>>>>> 19621d1 (updated5)
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleOpenHistory()}
            className="flex items-center gap-1.5 text-xs text-slate-700 hover:text-slate-900"
          >
            <History className="w-3.5 h-3.5" />
            <span>{t.rateHistory}</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              triggerRefresh();
              loadData();
            }}
            className="flex items-center gap-1.5 text-xs text-slate-700"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{t.refresh}</span>
          </Button>
        </div>
      </div>

<<<<<<< HEAD
      {/* Verified Reference Benchmark Information Bar */}
      <div className="p-3 bg-white border border-slate-200 rounded-xl shadow-2xs space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200 font-semibold text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              {t.verifiedFeed}
            </span>
            <span className="text-slate-600 font-medium font-sans">
              Open Exchange Rates (OER) & Composite Sarai Shahzada
            </span>
          </div>

          <div className="flex items-center gap-3 text-slate-500 text-[11px] font-mono">
            <span>Cache TTL: 10m</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-emerald-700 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Active Feed
            </span>
          </div>
        </div>

        <div className="text-[11px] text-slate-500 font-sans border-t border-slate-100 pt-2 flex items-start gap-1.5">
          <span className="font-semibold text-slate-700 shrink-0">Policy Note:</span>
          <span>{t.referenceDisclaimer}</span>
        </div>

        {hasAnomalies && (
          <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 flex items-center gap-2 text-amber-800 text-xs font-sans">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>High market volatility (&gt;15% delta against historical benchmark) detected on selected pairs. Review operational spreads before trading.</span>
          </div>
        )}
      </div>

      {/* MOBILE-FIRST CARDS VIEW (For small and medium viewports: 320px–1023px) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:hidden">
        {activeCurrencies.map(curr => {
          const spread = Math.max(0, curr.sellRate - curr.buyRate);
          const midRate = (curr.sellRate + curr.buyRate) / 2;
          const spreadPercent = midRate > 0 ? ((spread / midRate) * 100).toFixed(2) : '0.00';
          const refRate = curr.referenceMarketRate || midRate;
          const vsMarket = refRate > 0 ? (((curr.sellRate - refRate) / refRate) * 100).toFixed(2) : '0.00';

          return (
            <div
              key={curr.code}
              className="p-3.5 bg-white border border-slate-200 rounded-xl shadow-2xs space-y-3 text-xs"
            >
              {/* Card Header */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-2xl shrink-0">{curr.flag}</span>
                  <div className="min-w-0">
                    <div className="font-mono font-black text-sm text-slate-900 flex items-center gap-1.5">
                      <span>{curr.code}</span>
                      <span className="text-slate-400 text-xs font-normal">/ AFN</span>
                    </div>
                    <span className="text-[11px] text-slate-500 truncate block">{curr.name}</span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1 shrink-0">
                  {renderStatusBadge(curr.status)}
                  {curr.anomalyDetected && (
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase bg-amber-100 text-amber-800">
                      Volatility Alert
                    </span>
                  )}
                </div>
              </div>

              {/* Reference Benchmark Row */}
              <div className="p-2 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between text-[11px] font-mono">
                <span className="text-slate-500 font-sans">{t.marketReference}:</span>
                <div className="text-right">
                  <span className="font-bold text-slate-900">{formatRate(refRate)} AFN</span>
                  <span className="text-slate-400 text-[10px] block font-sans">
                    {curr.referenceSource || 'Verified Feed'}
                  </span>
                </div>
              </div>

              {/* Operational Rates: Buy & Sell */}
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 text-center font-mono">
                  <span className="text-[10px] text-emerald-800 font-sans font-bold block uppercase">
                    {t.buyCurrency} (We Pay)
                  </span>
                  <span className="text-base font-black text-emerald-900 block mt-0.5">
                    {formatRate(curr.buyRate)}
                  </span>
                  <span className="text-[10px] text-emerald-700 font-sans block">AFN</span>
                </div>

                <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200 text-center font-mono">
                  <span className="text-[10px] text-blue-800 font-sans font-bold block uppercase">
                    {t.sellCurrency} (We Charge)
                  </span>
                  <span className="text-base font-black text-blue-900 block mt-0.5">
                    {formatRate(curr.sellRate)}
                  </span>
                  <span className="text-[10px] text-blue-700 font-sans block">AFN</span>
                </div>
              </div>

              {/* Spread and Margin Summary */}
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-600 px-1">
                <span>Spread: <strong className="text-slate-900">{spread.toFixed(4)} AFN</strong> ({spreadPercent}%)</span>
                <span>Margin vs Mkt: <strong className="text-slate-900">+{vsMarket}%</strong></span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-1.5 pt-2 border-t border-slate-100 font-sans">
                {canEditRates && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(curr)}
                      className="flex-1 min-h-[38px] py-1.5 px-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer text-center"
                    >
                      {t.editRate}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenSpreadRule(curr)}
                      title="Apply Margin Rule"
                      className="min-h-[38px] px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center gap-1"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      <span className="hidden xs:inline">Margin</span>
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => handleOpenHistory(curr)}
                  className="min-h-[38px] p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer"
                  title="View History"
                >
                  <History className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* DESKTOP TABLE VIEW (For large viewports >= 1024px) */}
      <div className="hidden lg:block bg-white rounded-xl border border-slate-200 shadow-2xs overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs font-mono">
=======
      {/* Responsive Rates Grid / Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs font-mono min-w-[700px]">
>>>>>>> 19621d1 (updated5)
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 text-[11px]">
            <tr>
              <th className="py-3 px-4 font-bold font-sans">{t.currency}</th>
              <th className="py-3 px-4 font-bold font-sans">{t.rateStatus}</th>
<<<<<<< HEAD
              <th className="py-3 px-4 font-bold text-right">{t.marketReference} (AFN)</th>
              <th className="py-3 px-4 font-bold text-right">{t.buyCurrency} (AFN)</th>
              <th className="py-3 px-4 font-bold text-right">{t.sellCurrency} (AFN)</th>
              <th className="py-3 px-4 font-bold text-right">{t.rateSpread}</th>
=======
              <th className="py-3 px-4 font-bold text-right">{t.buyCurrency} (AFN)</th>
              <th className="py-3 px-4 font-bold text-right">{t.sellCurrency} (AFN)</th>
              <th className="py-3 px-4 font-bold text-right">{t.rateSpread}</th>
              <th className="py-3 px-4 font-bold text-right">{t.rateMid}</th>
>>>>>>> 19621d1 (updated5)
              <th className="py-3 px-4 font-bold font-sans">{t.rateSource}</th>
              <th className="py-3 px-4 font-bold text-right font-sans">{t.date}</th>
              <th className="py-3 px-4 font-bold text-center font-sans">{t.actions}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
<<<<<<< HEAD
            {activeCurrencies.map(curr => {
              const spread = Math.max(0, curr.sellRate - curr.buyRate);
              const midRate = (curr.sellRate + curr.buyRate) / 2;
              const spreadPercent = midRate > 0 ? ((spread / midRate) * 100).toFixed(2) : '0.00';
              const refRate = curr.referenceMarketRate || midRate;

              return (
                <tr key={curr.code} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4 font-sans font-bold text-slate-950">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl shrink-0">{curr.flag}</span>
                      <div>
                        <div className="font-mono font-black text-sm flex items-center gap-1.5">
                          <span>{curr.code}</span>
                          <span className="text-slate-400 text-xs font-normal">/ AFN</span>
=======
            {currencies
              .filter(c => c.code !== 'AFN')
              .map(curr => {
                const spread = Math.max(0, curr.sellRate - curr.buyRate);
                const midRate = (curr.sellRate + curr.buyRate) / 2;
                const spreadPercent = midRate > 0 ? ((spread / midRate) * 100).toFixed(2) : '0.00';

                return (
                  <tr key={curr.code} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-sans font-bold text-slate-950">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xl shrink-0">{curr.flag}</span>
                        <div>
                          <div className="font-mono font-black text-sm flex items-center gap-1.5">
                            <span>{curr.code}</span>
                            <span className="text-slate-400 text-xs font-normal">/ AFN</span>
                          </div>
                          <span className="text-[11px] text-slate-500 block font-normal">{curr.name}</span>
>>>>>>> 19621d1 (updated5)
                        </div>
                        <span className="text-[11px] text-slate-500 block font-normal">{curr.name}</span>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    {renderStatusBadge(curr.status)}
                  </td>

                  <td className="py-3.5 px-4 text-right font-bold text-slate-700">
                    <div>{formatRate(refRate)}</div>
                    <span className="text-[10px] text-slate-400 block font-sans">
                      {curr.referenceSource || 'Verified Feed'}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-right font-black text-sm text-emerald-700">
                    {formatRate(curr.buyRate)}
                  </td>

                  <td className="py-3.5 px-4 text-right font-black text-sm text-blue-700">
                    {formatRate(curr.sellRate)}
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <div className="font-bold text-slate-900">{spread.toFixed(4)} AFN</div>
                    <span className="text-[10px] text-slate-400 font-normal">{spreadPercent}% margin</span>
                  </td>

                  <td className="py-3.5 px-4">
                    {renderSourceBadge(curr.source)}
                  </td>

                  <td className="py-3.5 px-4 text-right text-slate-500 text-[11px] font-sans">
                    <div>{curr.lastUpdated}</div>
                    {curr.effectiveUntil && (
                      <div className="text-[10px] text-amber-600">
                        {t.effectiveUntil}: {new Date(curr.effectiveUntil).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
<<<<<<< HEAD
                    )}
                  </td>

                  <td className="py-3.5 px-4 text-center font-sans">
                    <div className="flex items-center justify-center gap-1.5">
                      {canEditRates && (
                        <>
=======
                    </td>

                    <td className="py-3.5 px-4">
                      {renderStatusBadge(curr.status)}
                    </td>

                    <td className="py-3.5 px-4 text-right font-black text-sm text-emerald-700">
                      {formatRate(curr.buyRate)}
                    </td>

                    <td className="py-3.5 px-4 text-right font-black text-sm text-blue-700">
                      {formatRate(curr.sellRate)}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="font-bold text-slate-900">{spread.toFixed(4)} AFN</div>
                      <span className="text-[10px] text-slate-400 font-normal">{spreadPercent}% margin</span>
                    </td>

                    <td className="py-3.5 px-4 text-right text-slate-600 font-bold">
                      {formatRate(midRate)}
                    </td>

                    <td className="py-3.5 px-4">
                      {renderSourceBadge(curr.source)}
                    </td>

                    <td className="py-3.5 px-4 text-right text-slate-500 text-[11px] font-sans">
                      <div>{curr.lastUpdated}</div>
                      {curr.effectiveUntil && (
                        <div className="text-[10px] text-amber-600">
                          {t.effectiveUntil}: {new Date(curr.effectiveUntil).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-center font-sans">
                      <div className="flex items-center justify-center gap-1.5">
                        {canEditRates && (
>>>>>>> 19621d1 (updated5)
                          <button
                            type="button"
                            onClick={() => handleOpenEdit(curr)}
                            className="px-2.5 py-1 text-xs font-semibold rounded bg-slate-900 hover:bg-slate-800 text-white transition-colors cursor-pointer"
                          >
                            {t.editRate}
                          </button>
<<<<<<< HEAD
                          <button
                            type="button"
                            onClick={() => handleOpenSpreadRule(curr)}
                            title="Apply Margin Rule"
                            className="p-1 rounded text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                          >
                            <SlidersHorizontal className="w-4 h-4" />
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => handleOpenHistory(curr)}
                        title="View Rate History"
                        className="p-1 rounded text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        <History className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
=======
                        )}
                        <button
                          type="button"
                          onClick={() => handleOpenHistory(curr)}
                          title="View Rate History"
                          className="p-1 rounded text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                        >
                          <History className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
>>>>>>> 19621d1 (updated5)
          </tbody>
        </table>
      </div>

      {/* Edit Rate Modal */}
      {selectedCurrency && (
        <Modal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          title={`${t.editRate}: ${selectedCurrency.code} / AFN`}
<<<<<<< HEAD
          subtitle="Authoritative market rate broadcast. Changes immediately update the trading terminal and vault revaluation."
          maxWidth="md"
        >
          <div className="space-y-4 text-xs font-mono">
            {/* Reference Market Anchor */}
            <div className="p-3 bg-blue-50/70 border border-blue-200 rounded-lg flex items-center justify-between text-xs font-sans">
              <div>
                <span className="text-blue-900 font-bold block">Verified Market Benchmark:</span>
                <span className="text-blue-700 text-[11px]">
                  {selectedCurrency.referenceSource || 'Open Exchange Rates / Sarai Shahzada'}
                </span>
=======
          subtitle="Authoritative market rate broadcast. Changes immediately affect live quotes and cashbox valuation."
          maxWidth="md"
        >
          <div className="space-y-4 text-xs font-mono">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1 font-sans">
                  {t.buyCurrency} (Customer sells to Cashier)
                </label>
                <input
                  type="number"
                  step="any"
                  value={editBuyRate}
                  onChange={e => setEditBuyRate(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm font-bold bg-white outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1 font-sans">
                  {t.sellCurrency} (Customer buys from Cashier)
                </label>
                <input
                  type="number"
                  step="any"
                  value={editSellRate}
                  onChange={e => setEditSellRate(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm font-bold bg-white outline-none focus:border-slate-900"
                />
              </div>
            </div>

            {/* Projected Margin Box */}
            {editBuyRate && editSellRate && (
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between text-xs">
                <span className="font-sans text-slate-600 font-medium">Projected Spread & Mid Rate:</span>
                <div className="text-right">
                  <span className="font-black text-slate-900">
                    {(parseFloat(editSellRate) - parseFloat(editBuyRate)).toFixed(4)} AFN
                  </span>
                  <span className="text-slate-400 font-normal block text-[10px]">
                    Mid: {((parseFloat(editSellRate) + parseFloat(editBuyRate)) / 2).toFixed(4)} AFN
                  </span>
                </div>
>>>>>>> 19621d1 (updated5)
              </div>
              <span className="font-mono font-black text-base text-blue-950">
                {formatRate(selectedCurrency.referenceMarketRate || selectedCurrency.midRate)} AFN
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1 font-sans">
                  {t.buyCurrency} (Sarafi Buys from Customer)
                </label>
                <input
                  type="number"
                  step="any"
                  value={editBuyRate}
                  onChange={e => setEditBuyRate(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm font-bold bg-white outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1 font-sans">
                  {t.sellCurrency} (Sarafi Sells to Customer)
                </label>
                <input
                  type="number"
                  step="any"
                  value={editSellRate}
                  onChange={e => setEditSellRate(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm font-bold bg-white outline-none focus:border-slate-900"
                />
              </div>
            </div>

            {/* Projected Margin Box */}
            {editBuyRate && editSellRate && (
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between text-xs">
                <span className="font-sans text-slate-600 font-medium">Projected Spread & Mid Rate:</span>
                <div className="text-right">
                  <span className="font-black text-slate-900">
                    {(parseFloat(editSellRate) - parseFloat(editBuyRate)).toFixed(4)} AFN
                  </span>
                  <span className="text-slate-400 font-normal block text-[10px]">
                    Mid: {((parseFloat(editSellRate) + parseFloat(editBuyRate)) / 2).toFixed(4)} AFN
                  </span>
                </div>
              </div>
            )}

            {/* Source and Validity */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans">
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">
                  {t.rateSource}
                </label>
                <select
                  value={editSource}
                  onChange={e => setEditSource(e.target.value as RateSource)}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-xs bg-white outline-none font-medium"
                >
<<<<<<< HEAD
                  <option value="MARKET_BENCHMARK">{t.sourceMarket} (Sarai Shahzada / OER)</option>
=======
                  <option value="MARKET_BENCHMARK">{t.sourceMarket} (Sarai Shahzada)</option>
>>>>>>> 19621d1 (updated5)
                  <option value="CENTRAL_BANK">{t.sourceCentralBank}</option>
                  <option value="MANUAL_DEALER">{t.sourceDealer}</option>
                  <option value="BRANCH_APPROVED">{t.sourceBranch}</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">
                  {t.effectiveUntil}
                </label>
                <select
                  value={editDuration}
                  onChange={e => setEditDuration(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-xs bg-white outline-none font-medium"
                >
<<<<<<< HEAD
                  <option value="1_hour">1 Hour (High Volatility Session)</option>
=======
                  <option value="1_hour">1 Hour (High Volatility)</option>
>>>>>>> 19621d1 (updated5)
                  <option value="4_hours">4 Hours (Standard Session)</option>
                  <option value="eod">End of Day (Trading Close)</option>
                </select>
              </div>
            </div>

            {/* Market Justification */}
            <div className="font-sans">
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                {t.rateReason} (Audit Trail)
              </label>
              <input
                type="text"
<<<<<<< HEAD
                placeholder="e.g. Shahzada Sarai auction morning session fixing"
=======
                placeholder="e.g. Shahzada Sarai auction morning index adjust"
>>>>>>> 19621d1 (updated5)
                value={editReason}
                onChange={e => setEditReason(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-lg text-xs bg-white outline-none focus:border-slate-900"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 font-sans">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditModalOpen(false)}
                disabled={isUpdating}
              >
                {t.cancel}
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleSaveRate}
                isLoading={isUpdating}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
              >
                Broadcast & Audit Rate
              </Button>
            </div>
          </div>
        </Modal>
      )}

<<<<<<< HEAD
      {/* Spread Rule Application Modal */}
      {selectedCurrency && (
        <Modal
          isOpen={isSpreadRuleModalOpen}
          onClose={() => setIsSpreadRuleModalOpen(false)}
          title={`Automated Margin Rule: ${selectedCurrency.code} / AFN`}
          subtitle="Derive authoritative operational Buy and Sell rates directly from verified reference benchmark."
          maxWidth="md"
        >
          <div className="space-y-4 text-xs font-mono">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between">
              <div>
                <span className="font-sans font-bold text-slate-800 block">Verified Benchmark:</span>
                <span className="text-slate-500 text-[10px] font-sans">
                  {selectedCurrency.referenceSource || 'Market Feed'}
                </span>
              </div>
              <span className="text-base font-black text-slate-950">
                {formatRate(selectedCurrency.referenceMarketRate || selectedCurrency.midRate)} AFN
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1 font-sans">
                  Buy Margin % (Below Benchmark)
                </label>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    step="0.05"
                    min="0"
                    max="15"
                    value={ruleBuyMargin}
                    onChange={e => setRuleBuyMargin(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-lg text-sm font-bold bg-white outline-none focus:border-slate-900"
                  />
                  <span className="font-bold text-slate-500">%</span>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1 font-sans">
                  Sell Margin % (Above Benchmark)
                </label>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    step="0.05"
                    min="0"
                    max="15"
                    value={ruleSellMargin}
                    onChange={e => setRuleSellMargin(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-lg text-sm font-bold bg-white outline-none focus:border-slate-900"
                  />
                  <span className="font-bold text-slate-500">%</span>
                </div>
              </div>
            </div>

            {/* Live Calculation Preview */}
            {(() => {
              const bench = selectedCurrency.referenceMarketRate || selectedCurrency.midRate;
              const bMargin = parseFloat(ruleBuyMargin) || 0;
              const sMargin = parseFloat(ruleSellMargin) || 0;
              const calcBuy = Math.floor(bench * (1 - bMargin / 100) * 10000) / 10000;
              const calcSell = Math.ceil(bench * (1 + sMargin / 100) * 10000) / 10000;
              const calcSpread = Math.max(0, calcSell - calcBuy);

              return (
                <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-lg space-y-1.5 font-sans">
                  <div className="font-bold text-emerald-950 text-xs flex items-center justify-between">
                    <span>Calculated Operational Rates:</span>
                    <span className="font-mono text-emerald-800 font-normal">Spread: {calcSpread.toFixed(4)} AFN</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
                    <div className="bg-white p-2 rounded border border-emerald-200">
                      <span className="text-[10px] text-slate-500 block font-sans">New Buy Rate:</span>
                      <strong className="text-emerald-700 text-sm">{formatRate(calcBuy)}</strong> AFN
                    </div>
                    <div className="bg-white p-2 rounded border border-emerald-200">
                      <span className="text-[10px] text-slate-500 block font-sans">New Sell Rate:</span>
                      <strong className="text-blue-700 text-sm">{formatRate(calcSell)}</strong> AFN
                    </div>
                  </div>
                </div>
              );
            })()}

            <div className="font-sans">
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Audit Reason (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Peg adjustment to official Sarai Shahzada composite"
                value={ruleReason}
                onChange={e => setRuleReason(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-lg text-xs bg-white outline-none focus:border-slate-900"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 font-sans">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsSpreadRuleModalOpen(false)}
                disabled={isApplyingRule}
              >
                {t.cancel}
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleApplySpreadRule}
                isLoading={isApplyingRule}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
              >
                Apply Margin Rule
              </Button>
            </div>
          </div>
        </Modal>
      )}

=======
>>>>>>> 19621d1 (updated5)
      {/* Rate Audit History Drawer */}
      <Drawer
        isOpen={isHistoryDrawerOpen}
        onClose={() => setIsHistoryDrawerOpen(false)}
        title={`${t.rateHistory}: ${historyCurrencyCode || 'All Market Currencies'}`}
        subtitle="Complete audit trail of foreign exchange rate changes, market benchmarks, and operator fixings"
        width="lg"
      >
<<<<<<< HEAD
        <div className="p-4 sm:p-6 space-y-4">
=======
        <div className="p-6 space-y-4">
>>>>>>> 19621d1 (updated5)
          {isLoadingHistory ? (
            <div className="py-12 text-center text-slate-400 font-mono text-xs flex items-center justify-center gap-2">
              <RefreshCw className="w-4 h-4 animate-spin text-emerald-600" />
              <span>Loading authoritative audit history...</span>
            </div>
          ) : rateHistoryList.length === 0 ? (
            <div className="py-12 text-center text-slate-400 font-mono text-xs">
              {t.rateHistoryEmpty}
            </div>
          ) : (
            <div className="space-y-3">
              {rateHistoryList.map(record => {
                const buyDelta = record.newBuyRate - record.previousBuyRate;
                const sellDelta = record.newSellRate - record.previousSellRate;

                return (
                  <div
                    key={record.id}
<<<<<<< HEAD
                    className="p-3.5 sm:p-4 rounded-xl border border-slate-200 bg-white shadow-2xs space-y-2.5 text-xs font-mono"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
=======
                    className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs space-y-2.5 text-xs font-mono"
                  >
                    <div className="flex items-center justify-between">
>>>>>>> 19621d1 (updated5)
                      <div className="flex items-center gap-2">
                        <span className="font-sans font-black text-slate-900 text-sm">
                          {record.currencyCode} / AFN
                        </span>
                        {renderSourceBadge(record.source)}
                      </div>
                      <span className="text-slate-400 text-[11px] font-sans">
                        {new Date(record.timestamp).toLocaleString()}
                      </span>
                    </div>

<<<<<<< HEAD
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-2.5 sm:p-3 bg-slate-50 rounded-lg">
=======
                    <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-lg">
>>>>>>> 19621d1 (updated5)
                      <div>
                        <span className="text-[10px] text-slate-500 block font-sans uppercase">
                          Buy Rate (AFN)
                        </span>
                        <div className="flex items-center gap-2 font-bold">
                          <span className="text-slate-400 line-through">
                            {formatRate(record.previousBuyRate)}
                          </span>
                          <span className="text-emerald-700 text-sm font-black">
                            {formatRate(record.newBuyRate)}
                          </span>
                          <span
                            className={`text-[10px] flex items-center font-bold ${
                              buyDelta >= 0 ? 'text-emerald-600' : 'text-rose-600'
                            }`}
                          >
                            {buyDelta >= 0 ? '+' : ''}
                            {buyDelta.toFixed(3)}
                          </span>
                        </div>
                      </div>

                      <div>
                        <span className="text-[10px] text-slate-500 block font-sans uppercase">
                          Sell Rate (AFN)
                        </span>
                        <div className="flex items-center gap-2 font-bold">
                          <span className="text-slate-400 line-through">
                            {formatRate(record.previousSellRate)}
                          </span>
                          <span className="text-blue-700 text-sm font-black">
                            {formatRate(record.newSellRate)}
                          </span>
                          <span
                            className={`text-[10px] flex items-center font-bold ${
                              sellDelta >= 0 ? 'text-emerald-600' : 'text-rose-600'
                            }`}
                          >
                            {sellDelta >= 0 ? '+' : ''}
                            {sellDelta.toFixed(3)}
                          </span>
                        </div>
                      </div>
                    </div>

<<<<<<< HEAD
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] font-sans text-slate-600 pt-1 border-t border-slate-100">
=======
                    <div className="flex items-center justify-between text-[11px] font-sans text-slate-600 pt-1 border-t border-slate-100">
>>>>>>> 19621d1 (updated5)
                      <div>
                        <span className="text-slate-400 mr-1">{t.rateReason}:</span>
                        <span className="font-medium text-slate-800">{record.reason}</span>
                      </div>
<<<<<<< HEAD
                      <div className="text-left sm:text-right text-slate-400">
                        <span>By: </span>
                        <span className="font-semibold text-slate-700">{record.actor || 'Chief Dealer'}</span>
=======
                      <div className="text-right text-slate-400">
                        <span>By: </span>
                        <span className="font-semibold text-slate-700">{record.updatedBy}</span>
>>>>>>> 19621d1 (updated5)
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </Drawer>
    </div>
  );
};
