import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  History,
  Clock,
  AlertTriangle,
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
import { formatRate } from '../../utils/formatters';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { Drawer } from '../common/Drawer';

export const RatesView: React.FC = () => {
  const { role, currentUser, addToast, refreshKey, triggerRefresh, t, isRTL } = useApp();
  const [currencies, setCurrencies] = useState<CurrencyInfo[]>([]);
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyInfo | null>(null);

  // Rate edit modal state
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editBuyRate, setEditBuyRate] = useState('');
  const [editSellRate, setEditSellRate] = useState('');
  const [editSource, setEditSource] = useState<RateSource>('MARKET_BENCHMARK');
  const [editReason, setEditReason] = useState('');
  const [editDuration, setEditDuration] = useState('4_hours');
  const [isUpdating, setIsUpdating] = useState(false);

  // Rate history drawer state
  const [isHistoryDrawerOpen, setIsHistoryDrawerOpen] = useState(false);
  const [rateHistoryList, setRateHistoryList] = useState<CurrencyRateHistory[]>([]);
  const [historyCurrencyCode, setHistoryCurrencyCode] = useState<string>('');
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);

  const loadData = async () => {
    try {
      const data = await api.getCurrencies();
      setCurrencies(data);
    } catch {
      // fallback in api client
    }
  };

  useEffect(() => {
    loadData();
  }, [refreshKey]);

  const handleOpenEdit = (c: CurrencyInfo) => {
    setSelectedCurrency(c);
    setEditBuyRate(c.buyRate.toString());
    setEditSellRate(c.sellRate.toString());
    setEditSource(c.source || 'MARKET_BENCHMARK');
    setEditReason('');
    setEditDuration('4_hours');
    setIsEditModalOpen(true);
  };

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
        message: 'Enter valid numerical rates.',
      });
      return;
    }

    if (buy > sell) {
      addToast({
        type: 'warning',
        title: 'Negative Spread Warning',
        message: 'Buy rate is higher than Sell rate (loss on trade). Please verify.',
      });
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
          reason: editReason.trim() || 'Scheduled market benchmark rate fixing',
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
          <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-300">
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

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-black text-slate-950 tracking-tight flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-slate-900" />
            <span>{t.ratesTitle}</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {t.ratesSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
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

      {/* Responsive Rates Grid / Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs font-mono min-w-[700px]">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 text-[11px]">
            <tr>
              <th className="py-3 px-4 font-bold font-sans">{t.currency}</th>
              <th className="py-3 px-4 font-bold font-sans">{t.rateStatus}</th>
              <th className="py-3 px-4 font-bold text-right">{t.buyCurrency} (AFN)</th>
              <th className="py-3 px-4 font-bold text-right">{t.sellCurrency} (AFN)</th>
              <th className="py-3 px-4 font-bold text-right">{t.rateSpread}</th>
              <th className="py-3 px-4 font-bold text-right">{t.rateMid}</th>
              <th className="py-3 px-4 font-bold font-sans">{t.rateSource}</th>
              <th className="py-3 px-4 font-bold text-right font-sans">{t.date}</th>
              <th className="py-3 px-4 font-bold text-center font-sans">{t.actions}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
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
                        </div>
                      </div>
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
                          <button
                            type="button"
                            onClick={() => handleOpenEdit(curr)}
                            className="px-2.5 py-1 text-xs font-semibold rounded bg-slate-900 hover:bg-slate-800 text-white transition-colors cursor-pointer"
                          >
                            {t.editRate}
                          </button>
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
          </tbody>
        </table>
      </div>

      {/* Edit Rate Modal */}
      {selectedCurrency && (
        <Modal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          title={`${t.editRate}: ${selectedCurrency.code} / AFN`}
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
                  <option value="MARKET_BENCHMARK">{t.sourceMarket} (Sarai Shahzada)</option>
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
                  <option value="1_hour">1 Hour (High Volatility)</option>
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
                placeholder="e.g. Shahzada Sarai auction morning index adjust"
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

      {/* Rate Audit History Drawer */}
      <Drawer
        isOpen={isHistoryDrawerOpen}
        onClose={() => setIsHistoryDrawerOpen(false)}
        title={`${t.rateHistory}: ${historyCurrencyCode || 'All Market Currencies'}`}
        subtitle="Complete audit trail of foreign exchange rate changes, market benchmarks, and operator fixings"
        width="lg"
      >
        <div className="p-6 space-y-4">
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
                    className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs space-y-2.5 text-xs font-mono"
                  >
                    <div className="flex items-center justify-between">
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

                    <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-lg">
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

                    <div className="flex items-center justify-between text-[11px] font-sans text-slate-600 pt-1 border-t border-slate-100">
                      <div>
                        <span className="text-slate-400 mr-1">{t.rateReason}:</span>
                        <span className="font-medium text-slate-800">{record.reason}</span>
                      </div>
                      <div className="text-right text-slate-400">
                        <span>By: </span>
                        <span className="font-semibold text-slate-700">{record.updatedBy}</span>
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
