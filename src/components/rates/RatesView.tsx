import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  RotateCcw,
  Edit2,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ArrowUpDown,
  History,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api/apiClient';
import { CurrencyInfo } from '../../types/finance';
import { formatRate, formatDateTime } from '../../utils/formatters';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';

export const RatesView: React.FC = () => {
  const { role, currentUser, addToast, refreshKey, triggerRefresh } = useApp();
  const [currencies, setCurrencies] = useState<CurrencyInfo[]>([]);
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyInfo | null>(null);

  // Rate edit modal
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editBuyRate, setEditBuyRate] = useState('');
  const [editSellRate, setEditSellRate] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const loadData = () => {
    api.getCurrencies().then(setCurrencies);
  };

  useEffect(() => {
    loadData();
  }, [refreshKey]);

  const handleOpenEdit = (c: CurrencyInfo) => {
    setSelectedCurrency(c);
    setEditBuyRate(c.buyRate.toString());
    setEditSellRate(c.sellRate.toString());
    setIsEditModalOpen(true);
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

    setIsUpdating(true);
    try {
      await api.updateCurrencyRate(selectedCurrency.code, buy, sell, currentUser.fullName);
      addToast({
        type: 'success',
        title: 'Market Rate Broadcasted',
        message: `${selectedCurrency.code}/AFN rates updated. New Spread: ${(sell - buy).toFixed(4)} AFN.`,
      });
      setIsEditModalOpen(false);
      triggerRefresh();
      loadData();
    } catch (err: any) {
      addToast({
        type: 'error',
        title: 'Update Failed',
        message: err.message,
      });
    } finally {
      setIsUpdating(false);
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
            <span>Sarai Shahzada Live Currency Board</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time market rate publication, bid/ask spreads, and central bank benchmark tracking
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 flex items-center gap-1.5 font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Live Market Feed Active
          </span>
        </div>
      </div>

      {/* Rates Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <table className="w-full text-left border-collapse text-xs font-mono">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 text-[11px]">
            <tr>
              <th className="py-3 px-4 font-bold font-sans">PAIR / CURRENCY</th>
              <th className="py-3 px-4 font-bold text-right">BUY RATE (AFN)</th>
              <th className="py-3 px-4 font-bold text-right">SELL RATE (AFN)</th>
              <th className="py-3 px-4 font-bold text-right">SPREAD</th>
              <th className="py-3 px-4 font-bold text-right">INVERSE (1 AFN =)</th>
              <th className="py-3 px-4 font-bold text-right">LAST UPDATED</th>
              {canEditRates && <th className="py-3 px-4 font-bold text-center font-sans">MANAGE</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {currencies
              .filter(c => c.code !== 'AFN')
              .map(curr => {
                const spread = (curr.sellRate - curr.buyRate).toFixed(4);
                const inverseBuy = curr.buyRate > 0 ? (1 / curr.buyRate).toFixed(5) : '0';

                return (
                  <tr key={curr.code} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-sans font-bold text-slate-950">
                      <div className="flex items-center gap-2">
                        <span className="text-base">{curr.flag}</span>
                        <div>
                          <span className="font-mono font-black">{curr.code}/AFN</span>
                          <span className="text-[11px] text-slate-400 block font-normal">{curr.name}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right font-black text-sm text-emerald-700">
                      {formatRate(curr.buyRate)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-black text-sm text-blue-700">
                      {formatRate(curr.sellRate)}
                    </td>
                    <td className="py-3.5 px-4 text-right text-slate-600">
                      {spread} AFN
                    </td>
                    <td className="py-3.5 px-4 text-right text-slate-400">
                      {inverseBuy} {curr.code}
                    </td>
                    <td className="py-3.5 px-4 text-right text-slate-500 text-[11px]">
                      {curr.lastUpdated}
                    </td>
                    {canEditRates && (
                      <td className="py-3.5 px-4 text-center font-sans">
                        <button
                          onClick={() => handleOpenEdit(curr)}
                          className="px-2.5 py-1 text-xs font-semibold rounded bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
                        >
                          Update Rate
                        </button>
                      </td>
                    )}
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
          title={`Update Rate: ${selectedCurrency.code}/AFN`}
          subtitle="Changes will immediately broadcast to all teller terminals and recalculate margins"
          maxWidth="sm"
        >
          <div className="space-y-4 text-xs font-mono">
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1 font-sans">
                Buy Rate (Cashier Purchases from Customer)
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
                Sell Rate (Cashier Sells to Customer)
              </label>
              <input
                type="number"
                step="any"
                value={editSellRate}
                onChange={e => setEditSellRate(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-lg text-sm font-bold bg-white outline-none focus:border-slate-900"
              />
            </div>

            {/* Live Spread Indicator */}
            {editBuyRate && editSellRate && (
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between text-xs">
                <span className="font-sans text-slate-500">Projected Market Spread:</span>
                <span className="font-black text-slate-900">
                  {(parseFloat(editSellRate) - parseFloat(editBuyRate)).toFixed(4)} AFN
                </span>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 font-sans">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditModalOpen(false)}
                disabled={isUpdating}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleSaveRate}
                isLoading={isUpdating}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
              >
                Broadcast Rates
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
