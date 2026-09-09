import React, { useState, useEffect } from 'react';
import {
  Landmark,
  AlertTriangle,
  CheckCircle2,
  ArrowDownLeft,
  ArrowUpRight,
  Calculator,
  RefreshCw,
  Clock,
  ShieldAlert,
  Sliders,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api/apiClient';
import { Cashbox, CurrencyCode } from '../../types/finance';
import { formatAmount } from '../../utils/formatters';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';

export const CashboxView: React.FC = () => {
  const { currentBranch, currentUser, addToast, refreshKey, triggerRefresh } = useApp();
  const [cashboxes, setCashboxes] = useState<Cashbox[]>([]);
  const [selectedBox, setSelectedBox] = useState<Cashbox | null>(null);

  // Count Modal state
  const [isCountModalOpen, setIsCountModalOpen] = useState(false);
  const [physicalCountInput, setPhysicalCountInput] = useState('');
  const [investigationNotes, setInvestigationNotes] = useState('');
  const [isSubmittingCount, setIsSubmittingCount] = useState(false);

  // Denomination calculator toggle
  const [useDenominations, setUseDenominations] = useState(false);
  const [denomCounts, setDenomCounts] = useState<Record<number, number>>({
    100: 0,
    50: 0,
    20: 0,
    10: 0,
    5: 0,
    1: 0,
  });

  const loadData = () => {
    api.getCashboxes().then(boxes => {
      setCashboxes(boxes);
      if (!selectedBox && boxes.length > 0) setSelectedBox(boxes[0]);
    });
  };

  useEffect(() => {
    loadData();
  }, [refreshKey]);

  // Denomination subtotal calculation
  const calculatedDenomTotal = Object.entries(denomCounts).reduce(
    (acc: number, [unit, count]) => acc + parseInt(unit, 10) * Number(count || 0),
    0
  );

  const handleOpenCount = (cb: Cashbox) => {
    setSelectedBox(cb);
    setPhysicalCountInput(cb.physicalBalance.toString());
    setInvestigationNotes('');
    setUseDenominations(false);
    setIsCountModalOpen(true);
  };

  const handleApplyDenomTotal = () => {
    setPhysicalCountInput(calculatedDenomTotal.toString());
    setUseDenominations(false);
  };

  const handleSaveCount = async () => {
    if (!selectedBox) return;
    const count = parseFloat(physicalCountInput);
    if (isNaN(count)) {
      addToast({
        type: 'error',
        title: 'Invalid Number',
        message: 'Please enter a valid counted amount.',
      });
      return;
    }

    setIsSubmittingCount(true);
    try {
      const updated = await api.recordCashboxCount({
        cashboxId: selectedBox.id,
        physicalBalance: count,
        investigationNotes,
        operatorName: currentUser.fullName,
      });

      addToast({
        type: updated.difference === 0 ? 'success' : 'warning',
        title: updated.difference === 0 ? 'Cashbox Balanced' : 'Discrepancy Logged',
        message:
          updated.difference === 0
            ? `${selectedBox.name} matches expected ledger balance perfectly.`
            : `Variance of ${updated.difference} ${selectedBox.currency} flagged for branch supervisor.`,
      });

      setIsCountModalOpen(false);
      triggerRefresh();
    } catch (err: any) {
      addToast({
        type: 'error',
        title: 'Audit Failed',
        message: err.message || 'Could not record cashbox audit.',
      });
    } finally {
      setIsSubmittingCount(false);
    }
  };

  const hasDiscrepancy = cashboxes.some(c => c.difference !== 0);

  return (
    <div className="space-y-5">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-black text-slate-950 tracking-tight flex items-center gap-2">
            <Landmark className="w-5 h-5 text-slate-900" />
            <span>Cashbox &amp; Physical Vault Operations</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time expected ledger balance vs. physical drawer cash counts with denomination verification
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={loadData}
          leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
        >
          Refresh Balances
        </Button>
      </div>

      {/* Critical Discrepancy Alert Banner if any vault has mismatch */}
      {hasDiscrepancy && (
        <div className="p-4 rounded-xl bg-rose-50 border-2 border-rose-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-rose-100 text-rose-700 shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-rose-950">
                Operational Cash Discrepancy Active
              </h3>
              <p className="text-xs text-rose-800 mt-0.5">
                One or more teller drawers have an unresolved physical variance. Daily balancing cannot be closed until signed off.
              </p>
            </div>
          </div>

          <span className="px-3 py-1 bg-rose-200 text-rose-950 font-mono font-bold text-xs rounded-md border border-rose-300">
            -$300.00 Variance
          </span>
        </div>
      )}

      {/* Cashbox Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {cashboxes.map(cb => {
          const isBalanced = cb.difference === 0;
          return (
            <div
              key={cb.id}
              className={`rounded-xl border p-4 bg-white shadow-2xs space-y-3 transition-all ${
                !isBalanced ? 'border-rose-300 ring-1 ring-rose-200' : 'border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-xs font-mono text-slate-800">
                    {cb.currency}
                  </span>
                  <div>
                    <h3 className="font-bold text-xs text-slate-900 leading-tight">{cb.name}</h3>
                    <span className="text-[10px] text-slate-400 font-mono">{cb.cashierName}</span>
                  </div>
                </div>

                <span
                  className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded font-mono ${
                    isBalanced
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-rose-50 text-rose-700 border border-rose-200'
                  }`}
                >
                  {isBalanced ? 'Balanced' : 'Discrepancy'}
                </span>
              </div>

              {/* Financial Balance Trio (Section 13 requirement) */}
              <div className="space-y-2 pt-2 border-t border-slate-100 font-mono text-xs">
                <div className="flex justify-between items-center text-slate-500">
                  <span>Expected (Ledger):</span>
                  <span className="font-bold text-slate-900">
                    {formatAmount(cb.expectedBalance, cb.currency)} {cb.currency}
                  </span>
                </div>

                <div className="flex justify-between items-center text-slate-500">
                  <span>Physical (Counted):</span>
                  <span className="font-bold text-slate-900">
                    {formatAmount(cb.physicalBalance, cb.currency)} {cb.currency}
                  </span>
                </div>

                <div
                  className={`flex justify-between items-center p-2 rounded-lg ${
                    isBalanced ? 'bg-slate-50 text-slate-700' : 'bg-rose-50 text-rose-900 font-black'
                  }`}
                >
                  <span className="text-[11px] font-bold uppercase">Variance:</span>
                  <span className="font-black text-sm">
                    {cb.difference > 0 ? `+${formatAmount(cb.difference, cb.currency)}` : formatAmount(cb.difference, cb.currency)}{' '}
                    {cb.currency}
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => handleOpenCount(cb)}
                className="w-full py-2 px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Count &amp; Audit Cash</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Counting & Denomination Audit Modal */}
      {selectedBox && (
        <Modal
          isOpen={isCountModalOpen}
          onClose={() => setIsCountModalOpen(false)}
          title={`Physical Cash Audit: ${selectedBox.name}`}
          subtitle={`Currency: ${selectedBox.currency} • Last Counted: ${selectedBox.lastCountedAt}`}
          maxWidth="md"
        >
          <div className="space-y-4 text-xs">
            {/* Ledger Reference */}
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex justify-between items-center font-mono">
              <span className="text-slate-500">Authoritative Ledger Expectation:</span>
              <span className="font-black text-slate-900 text-sm">
                {formatAmount(selectedBox.expectedBalance, selectedBox.currency)} {selectedBox.currency}
              </span>
            </div>

            {/* Toggle Denomination Sheet */}
            <div className="flex items-center justify-between">
              <label className="font-bold text-slate-800 uppercase tracking-wide">
                Physical Cash Tender
              </label>
              <button
                type="button"
                onClick={() => setUseDenominations(!useDenominations)}
                className="text-blue-600 hover:underline flex items-center gap-1 font-semibold"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>{useDenominations ? 'Enter Lump Sum' : 'Use Denomination Counter'}</span>
              </button>
            </div>

            {useDenominations ? (
              <div className="p-3 rounded-xl border border-slate-300 bg-slate-50 space-y-2.5">
                <div className="text-[11px] font-bold text-slate-600 uppercase">
                  Denomination Breakdown ({selectedBox.currency})
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[100, 50, 20, 10, 5, 1].map(unit => (
                    <div key={unit} className="flex items-center gap-2">
                      <span className="font-mono font-bold text-slate-700 w-12 text-right">
                        {unit}x
                      </span>
                      <input
                        type="number"
                        min="0"
                        placeholder="0"
                        value={denomCounts[unit] || ''}
                        onChange={e =>
                          setDenomCounts({ ...denomCounts, [unit]: parseInt(e.target.value) || 0 })
                        }
                        className="w-full p-1.5 text-xs font-mono border border-slate-300 rounded bg-white"
                      />
                    </div>
                  ))}
                </div>
                <div className="pt-2 border-t border-slate-200 flex items-center justify-between font-mono">
                  <span className="font-bold text-slate-700">Calculated Subtotal:</span>
                  <span className="font-black text-slate-900 text-sm">
                    {formatAmount(calculatedDenomTotal, selectedBox.currency)} {selectedBox.currency}
                  </span>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  className="w-full"
                  onClick={handleApplyDenomTotal}
                >
                  Apply Count to Input
                </Button>
              </div>
            ) : (
              <div>
                <input
                  type="number"
                  step="any"
                  value={physicalCountInput}
                  onChange={e => setPhysicalCountInput(e.target.value)}
                  placeholder="Enter counted physical amount..."
                  className="w-full text-xl font-black font-mono p-3 border-2 border-slate-300 rounded-xl outline-none focus:border-slate-900 bg-white"
                />
              </div>
            )}

            {/* Live Variance Calculation Feedback */}
            {physicalCountInput && (
              <div
                className={`p-3 rounded-lg font-mono text-xs flex items-center justify-between ${
                  parseFloat(physicalCountInput) - selectedBox.expectedBalance === 0
                    ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                    : 'bg-rose-50 text-rose-900 border border-rose-200'
                }`}
              >
                <span>Projected Variance:</span>
                <span className="font-black text-sm">
                  {parseFloat(physicalCountInput) - selectedBox.expectedBalance > 0 ? '+' : ''}
                  {formatAmount(
                    parseFloat(physicalCountInput) - selectedBox.expectedBalance,
                    selectedBox.currency
                  )}{' '}
                  {selectedBox.currency}
                </span>
              </div>
            )}

            {/* Mandatory Notes if there is a discrepancy */}
            {physicalCountInput &&
              parseFloat(physicalCountInput) - selectedBox.expectedBalance !== 0 && (
                <div className="space-y-1">
                  <label className="font-bold text-rose-900 block text-[11px]">
                    * Mandatory Discrepancy Investigation Notes:
                  </label>
                  <textarea
                    value={investigationNotes}
                    onChange={e => setInvestigationNotes(e.target.value)}
                    placeholder="Provide details on banknote count verification, shift notes, or suspected cause..."
                    className="w-full p-2.5 border border-slate-300 rounded-lg text-xs outline-none focus:border-slate-900 bg-white"
                    rows={2}
                  />
                </div>
              )}

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsCountModalOpen(false)}
                disabled={isSubmittingCount}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleSaveCount}
                isLoading={isSubmittingCount}
              >
                Commit Audit Count
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
