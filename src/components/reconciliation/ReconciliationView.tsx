import React, { useState, useEffect } from 'react';
import {
  Scale,
  AlertTriangle,
  CheckCircle2,
  FileCheck,
  ShieldCheck,
  Building,
  UserCheck,
  RotateCcw,
  BookOpen,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api/apiClient';
import { Cashbox } from '../../types/finance';
import { formatAmount, formatDateTime } from '../../utils/formatters';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';

export const ReconciliationView: React.FC = () => {
  const { role, currentUser, addToast, triggerRefresh, refreshKey } = useApp();
  const [cashboxes, setCashboxes] = useState<Cashbox[]>([]);
  const [selectedDiscrepancy, setSelectedDiscrepancy] = useState<Cashbox | null>(null);
  const [resolutionAction, setResolutionAction] = useState<'recount_clear' | 'gl_writeoff'>('recount_clear');
  const [resolutionNote, setResolutionNote] = useState('');
  const [isResolving, setIsResolving] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadData = () => {
    api.getCashboxes().then(setCashboxes);
  };

  useEffect(() => {
    loadData();
  }, [refreshKey]);

  const flaggedBoxes = cashboxes.filter(c => c.difference !== 0);

  const handleOpenResolve = (box: Cashbox) => {
    setSelectedDiscrepancy(box);
    setResolutionNote('');
    setResolutionAction('recount_clear');
    setIsModalOpen(true);
  };

  const handleCommitResolution = async () => {
    if (!selectedDiscrepancy) return;
    if (!resolutionNote.trim()) {
      addToast({
        type: 'error',
        title: 'Resolution Justification Required',
        message: 'Please document why this variance is being resolved.',
      });
      return;
    }

    setIsResolving(true);
    try {
      if (resolutionAction === 'recount_clear') {
        // Physical recount matched expected
        await api.recordCashboxCount({
          cashboxId: selectedDiscrepancy.id,
          physicalBalance: selectedDiscrepancy.expectedBalance,
          investigationNotes: `Resolved via Recount Confirmation: ${resolutionNote}`,
          operatorName: currentUser.fullName,
        });
      } else {
        // General Ledger write-off/shortage adjustment
        await api.recordCashboxCount({
          cashboxId: selectedDiscrepancy.id,
          physicalBalance: selectedDiscrepancy.physicalBalance,
          investigationNotes: `Authorized Shortage Adjustment: ${resolutionNote}`,
          operatorName: currentUser.fullName,
        });
      }

      addToast({
        type: 'success',
        title: 'Discrepancy Resolved',
        message: `Ledger reconciliation updated for ${selectedDiscrepancy.name}.`,
      });

      setIsModalOpen(false);
      triggerRefresh();
    } catch (err: any) {
      addToast({
        type: 'error',
        title: 'Resolution Failed',
        message: err.message || 'Server failed to commit reconciliation entry.',
      });
    } finally {
      setIsResolving(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-black text-slate-950 tracking-tight flex items-center gap-2">
            <Scale className="w-5 h-5 text-slate-900" />
            <span>Operational Reconciliation Workspace</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            End-of-day cash counts, vault verification, variance investigations, and supervisor sign-offs
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-slate-200 text-slate-700">
            Active Discrepancies: {flaggedBoxes.length}
          </span>
        </div>
      </div>

      {/* Discrepancy Work Queue */}
      {flaggedBoxes.length > 0 ? (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-amber-950 text-xs uppercase tracking-wider">
                Unresolved Operational Discrepancies Require Supervisor Sign-off
              </h3>
              <p className="text-xs text-amber-800 mt-0.5 leading-relaxed">
                The Sarafi accounting protocol mandates that before the branch day can be closed, every physical cash variance must either be resolved by a physical recount or posted to Account 5040 (Cash Shortage / Overage).
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {flaggedBoxes.map(box => (
              <div
                key={box.id}
                className="bg-white border-2 border-rose-300 rounded-xl p-5 shadow-xs space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-black text-sm text-slate-950">{box.name}</h3>
                    <span className="text-[11px] text-slate-500 font-mono">
                      Teller: {box.cashierName} • Last Count: {box.lastCountedAt}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-black px-2.5 py-1 rounded bg-rose-100 text-rose-800 border border-rose-200">
                    Needs Review
                  </span>
                </div>

                {/* Mathematical Variance Triad */}
                <div className="grid grid-cols-3 gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200 font-mono text-center">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-sans uppercase">Expected</span>
                    <span className="font-bold text-xs text-slate-900">
                      {formatAmount(box.expectedBalance, box.currency)} {box.currency}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-sans uppercase">Actual Count</span>
                    <span className="font-bold text-xs text-slate-900">
                      {formatAmount(box.physicalBalance, box.currency)} {box.currency}
                    </span>
                  </div>
                  <div className="bg-rose-100 rounded p-1">
                    <span className="text-[10px] text-rose-800 block font-sans uppercase font-bold">Variance</span>
                    <span className="font-black text-xs text-rose-900">
                      {formatAmount(box.difference, box.currency)} {box.currency}
                    </span>
                  </div>
                </div>

                {/* Teller Notes */}
                {box.notes && (
                  <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-700">
                    <span className="font-bold text-slate-500">Teller Note:</span> {box.notes}
                  </div>
                )}

                {/* Supervisor Resolution Action */}
                <Button
                  variant="primary"
                  size="sm"
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold"
                  onClick={() => handleOpenResolve(box)}
                >
                  Investigate &amp; Authorize Resolution
                </Button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="p-8 text-center bg-white border border-slate-200 rounded-xl space-y-3">
          <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">All Cashboxes Fully Balanced</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
              Every teller drawer matches expected general ledger balances with zero net variance.
            </p>
          </div>
        </div>
      )}

      {/* Resolution Modal */}
      {selectedDiscrepancy && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={`Reconciliation Sign-Off: ${selectedDiscrepancy.name}`}
          subtitle={`Variance Amount: ${formatAmount(selectedDiscrepancy.difference, selectedDiscrepancy.currency)} ${selectedDiscrepancy.currency}`}
          maxWidth="md"
        >
          <div className="space-y-4 text-xs">
            <div className="space-y-2">
              <label className="font-bold text-slate-800 uppercase block">
                Select Resolution Method
              </label>
              <div className="space-y-2">
                <label className="flex items-start gap-3 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer">
                  <input
                    type="radio"
                    name="resolutionAction"
                    value="recount_clear"
                    checked={resolutionAction === 'recount_clear'}
                    onChange={() => setResolutionAction('recount_clear')}
                    className="mt-0.5 text-emerald-600"
                  />
                  <div>
                    <span className="font-bold text-slate-900 block">
                      Supervisor Recount Verified (Clear Discrepancy)
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Physical cash recount performed under dual supervision confirmed all notes are accounted for.
                    </span>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer">
                  <input
                    type="radio"
                    name="resolutionAction"
                    value="gl_writeoff"
                    checked={resolutionAction === 'gl_writeoff'}
                    onChange={() => setResolutionAction('gl_writeoff')}
                    className="mt-0.5 text-rose-600"
                  />
                  <div>
                    <span className="font-bold text-slate-900 block">
                      Post Compensatory Journal Entry (Account 5040)
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Authorizes double-entry posting to Cash Over/Short account with audit log retention.
                    </span>
                  </div>
                </label>
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700 block">
                * Official Supervisor Audit Justification:
              </label>
              <textarea
                value={resolutionNote}
                onChange={e => setResolutionNote(e.target.value)}
                placeholder="Document dual-custody verification steps or rationale..."
                className="w-full p-2.5 border border-slate-300 rounded-lg text-xs outline-none focus:border-slate-900 bg-white"
                rows={3}
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsModalOpen(false)}
                disabled={isResolving}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleCommitResolution}
                isLoading={isResolving}
              >
                Confirm &amp; Commit Sign-Off
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
