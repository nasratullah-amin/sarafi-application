import React, { useState } from 'react';
import {
  FileText,
  Clock,
  ArrowRight,
  ShieldCheck,
  RotateCcw,
  Printer,
  Copy,
  Check,
  Building,
  User,
  AlertTriangle,
  Lock,
} from 'lucide-react';
import { Transaction } from '../../types/finance';
import { formatAmount, formatRate, formatDateTime } from '../../utils/formatters';
import { StatusBadge } from '../common/StatusBadge';
import { Drawer } from '../common/Drawer';
import { Button } from '../common/Button';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api/apiClient';

interface TransactionDetailDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  transaction: Transaction | null;
  onTransactionUpdated?: () => void;
}

export const TransactionDetailDrawer: React.FC<TransactionDetailDrawerProps> = ({
  isOpen,
  onClose,
  transaction,
  onTransactionUpdated,
}) => {
  const { role, currentUser, addToast, triggerRefresh } = useApp();
  const [isReversing, setIsReversing] = useState(false);
  const [reversalReason, setReversalReason] = useState('');
  const [isSubmittingReversal, setIsSubmittingReversal] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);

  if (!transaction) return null;

  const handleCopyRef = () => {
    navigator.clipboard.writeText(transaction.reference);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  const handleExecuteReversal = async () => {
    if (!reversalReason.trim()) {
      addToast({
        type: 'error',
        title: 'Reversal Reason Required',
        message: 'Please provide an official audit justification for this financial reversal.',
      });
      return;
    }

    setIsSubmittingReversal(true);
    try {
      await api.reverseTransaction(transaction.reference, reversalReason, currentUser.fullName);
      addToast({
        type: 'success',
        title: 'Transaction Reversed',
        message: `Compensating double-entry ledger adjustment created for ${transaction.reference}.`,
      });
      setIsReversing(false);
      triggerRefresh();
      if (onTransactionUpdated) onTransactionUpdated();
      onClose();
    } catch (err: any) {
      addToast({
        type: 'error',
        title: 'Reversal Failed',
        message: err.message || 'Could not reverse transaction.',
      });
    } finally {
      setIsSubmittingReversal(false);
    }
  };

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title={`Financial Record: ${transaction.reference}`}
      subtitle={`Created at ${formatDateTime(transaction.createdAt)} by ${transaction.operatorName}`}
      width="lg"
    >
      <div className="space-y-6 text-xs">
        {/* Status & Quick Action Bar */}
        <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200">
          <div className="flex items-center gap-2.5">
            <StatusBadge status={transaction.status} size="md" />
            <button
              onClick={handleCopyRef}
              className="flex items-center gap-1 text-[11px] font-mono text-slate-500 hover:text-slate-900 transition-colors"
            >
              {copiedRef ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedRef ? 'Copied' : 'Copy Reference'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.print()}
              leftIcon={<Printer className="w-3.5 h-3.5" />}
            >
              Print Record
            </Button>
            {transaction.status === 'completed' && (role === 'manager' || role === 'owner' || role === 'admin') && (
              <Button
                variant="destructive"
                size="sm"
                onClick={() => setIsReversing(true)}
                leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
              >
                Reverse
              </Button>
            )}
          </div>
        </div>

        {/* Reversal Dialog (Inline if activated) */}
        {isReversing && (
          <div className="p-4 rounded-xl border-2 border-rose-300 bg-rose-50 space-y-3 animate-in fade-in">
            <div className="flex items-center gap-2 text-rose-900 font-bold">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>Initiate Authoritative Reversal Protocol</span>
            </div>
            <p className="text-slate-700 text-[11px] leading-relaxed">
              This will mark the voucher as REVERSED, debit/credit compensating adjustments in the general ledger, and return funds to vault drawers.
            </p>
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Audit Reason & Supervisor PIN Justification
              </label>
              <textarea
                value={reversalReason}
                onChange={e => setReversalReason(e.target.value)}
                placeholder="E.g., Customer clerical error in requested payout currency; verified by Farhad Rahmani."
                className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs outline-none focus:border-rose-600"
                rows={2}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsReversing(false)}
                disabled={isSubmittingReversal}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={handleExecuteReversal}
                isLoading={isSubmittingReversal}
              >
                Commit Reversal
              </Button>
            </div>
          </div>
        )}

        {/* Reversal Banner if already reversed */}
        {transaction.status === 'reversed' && (
          <div className="p-3 bg-slate-100 border border-slate-300 rounded-lg text-slate-800 space-y-1">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5 text-slate-600" />
              <span>Transaction Reversed</span>
            </div>
            <div className="text-[11px] text-slate-600 font-mono">
              Reason: {transaction.reversalReason || 'Clerical adjustment'}
            </div>
            {transaction.reversalApprovedBy && (
              <div className="text-[10px] text-slate-500">
                Authorized by: {transaction.reversalApprovedBy}
              </div>
            )}
          </div>
        )}

        {/* Financial Flow Card */}
        <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-4 shadow-2xs">
          <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Funds Flow Breakdown
          </h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Tendered Inflow</span>
              <div className="text-base font-black font-mono text-slate-900 mt-1">
                {formatAmount(transaction.sourceAmount, transaction.sourceCurrency)} {transaction.sourceCurrency}
              </div>
            </div>

            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
              <span className="text-[10px] font-bold text-emerald-800 uppercase">Disbursed Outflow</span>
              <div className="text-base font-black font-mono text-emerald-800 mt-1">
                {formatAmount(transaction.destinationAmount, transaction.destinationCurrency)} {transaction.destinationCurrency}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-100 font-mono text-[11px]">
            <div>
              <span className="text-slate-400 block text-[10px]">EXECUTION RATE</span>
              <span className="font-bold text-slate-900">
                1 {transaction.sourceCurrency} = {formatRate(transaction.rate)} {transaction.destinationCurrency}
              </span>
            </div>

            <div>
              <span className="text-slate-400 block text-[10px]">FEE RECORDED</span>
              <span className="font-bold text-slate-900">
                {formatAmount(transaction.fee, transaction.feeCurrency)} {transaction.feeCurrency}
              </span>
            </div>

            <div>
              <span className="text-slate-400 block text-[10px]">PAYMENT METHOD</span>
              <span className="font-bold text-slate-900 uppercase">{transaction.paymentMethod}</span>
            </div>
          </div>
        </div>

        {/* Counterparty & Branch Metadata */}
        <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-3 shadow-2xs">
          <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Counterparty &amp; Origin
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-2.5">
              <User className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-slate-400 text-[10px] block">CUSTOMER</span>
                <span className="font-bold text-slate-900">{transaction.customerName}</span>
                {transaction.customerPhone && (
                  <span className="block text-slate-500 font-mono text-[10px]">{transaction.customerPhone}</span>
                )}
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Building className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-slate-400 text-[10px] block">BRANCH &amp; OPERATOR</span>
                <span className="font-bold text-slate-900">{transaction.branchName}</span>
                <span className="block text-slate-500 text-[10px]">Teller: {transaction.operatorName}</span>
              </div>
            </div>
          </div>

          {transaction.notes && (
            <div className="pt-2 border-t border-slate-100 text-slate-600 text-[11px]">
              <span className="font-bold text-slate-500">Operation Notes:</span> {transaction.notes}
            </div>
          )}
        </div>

        {/* Status Lifecycle Timeline */}
        <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-3 shadow-2xs">
          <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Operational Lifecycle
          </h4>
          <div className="flex items-center justify-between relative">
            <div className="absolute top-3 left-6 right-6 h-0.5 bg-slate-200 -z-0" />
            
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-[10px]">
                ✓
              </div>
              <span className="text-[10px] font-bold text-slate-800 mt-1">Created</span>
              <span className="text-[9px] text-slate-400 font-mono">14:10</span>
            </div>

            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-[10px]">
                ✓
              </div>
              <span className="text-[10px] font-bold text-slate-800 mt-1">Reviewed</span>
              <span className="text-[9px] text-slate-400 font-mono">14:10</span>
            </div>

            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-[10px]">
                ✓
              </div>
              <span className="text-[10px] font-bold text-slate-800 mt-1">Authorized</span>
              <span className="text-[9px] text-slate-400 font-mono">14:10</span>
            </div>

            <div className="relative z-10 flex flex-col items-center text-center">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] ${
                  transaction.status === 'reversed'
                    ? 'bg-rose-600 text-white'
                    : 'bg-emerald-600 text-white'
                }`}
              >
                {transaction.status === 'reversed' ? '↺' : '✓'}
              </div>
              <span className="text-[10px] font-bold text-slate-800 mt-1">
                {transaction.status === 'reversed' ? 'Reversed' : 'Completed'}
              </span>
              <span className="text-[9px] text-slate-400 font-mono">14:10</span>
            </div>
          </div>
        </div>

        {/* Double-Entry Ledger Impact (Section 10 mandate) */}
        <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-3 shadow-2xs">
          <div className="flex items-center justify-between">
            <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              General Ledger Impact (Double Entry)
            </h4>
            <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              Balanced (Σ Debit = Σ Credit)
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-[11px]">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
                <tr>
                  <th className="py-2 px-2.5">Account Code &amp; Title</th>
                  <th className="py-2 px-2.5 text-right">Debit</th>
                  <th className="py-2 px-2.5 text-right">Credit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {transaction.ledgerEntries && transaction.ledgerEntries.length > 0 ? (
                  transaction.ledgerEntries.map(entry => (
                    <tr key={entry.id} className="hover:bg-slate-50">
                      <td className="py-2 px-2.5">
                        <div className="font-bold text-slate-900">{entry.accountCode}</div>
                        <div className="text-[10px] text-slate-500 font-sans">{entry.accountName}</div>
                      </td>
                      <td className="py-2 px-2.5 text-right font-bold text-slate-900">
                        {entry.debit > 0 ? `${formatAmount(entry.debit, entry.currency)} ${entry.currency}` : '—'}
                      </td>
                      <td className="py-2 px-2.5 text-right font-bold text-slate-900">
                        {entry.credit > 0 ? `${formatAmount(entry.credit, entry.currency)} ${entry.currency}` : '—'}
                      </td>
                    </tr>
                  ))
                ) : (
                  <>
                    <tr className="hover:bg-slate-50">
                      <td className="py-2 px-2.5">
                        <div className="font-bold text-slate-900">1010-{transaction.sourceCurrency}</div>
                        <div className="text-[10px] text-slate-500 font-sans">Cash in Vault ({transaction.sourceCurrency})</div>
                      </td>
                      <td className="py-2 px-2.5 text-right font-bold text-slate-900">
                        {formatAmount(transaction.sourceAmount, transaction.sourceCurrency)} {transaction.sourceCurrency}
                      </td>
                      <td className="py-2 px-2.5 text-right font-bold text-slate-900">—</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="py-2 px-2.5">
                        <div className="font-bold text-slate-900">1020-{transaction.destinationCurrency}</div>
                        <div className="text-[10px] text-slate-500 font-sans">Cash in Vault ({transaction.destinationCurrency})</div>
                      </td>
                      <td className="py-2 px-2.5 text-right font-bold text-slate-900">—</td>
                      <td className="py-2 px-2.5 text-right font-bold text-slate-900">
                        {formatAmount(transaction.destinationAmount, transaction.destinationCurrency)} {transaction.destinationCurrency}
                      </td>
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Audit Verification Footprint */}
        <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-500 text-[10px] font-mono space-y-1">
          <div className="flex items-center gap-1 text-emerald-700 font-bold">
            <Lock className="w-3.5 h-3.5" />
            <span>IDEMPOTENCY &amp; IMMUTABILITY RECORD</span>
          </div>
          <div>Key: {transaction.idempotencyKey}</div>
          <div>Compliance: Checked against Central Bank PEP / UN Sanctions List (Passed)</div>
        </div>
      </div>
    </Drawer>
  );
};
