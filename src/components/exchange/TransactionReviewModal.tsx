import React, { useState } from 'react';
import { AlertTriangle, ShieldAlert, ArrowRight, Check, Loader2, Lock } from 'lucide-react';
import { ExchangeRequest } from '../../services/api/apiClient';
import { formatAmount, formatRate, formatDateTime } from '../../utils/formatters';
import { Button } from '../common/Button';

interface TransactionReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  request: ExchangeRequest;
  onConfirm: () => Promise<void>;
  isProcessing: boolean;
}

export const TransactionReviewModal: React.FC<TransactionReviewModalProps> = ({
  isOpen,
  onClose,
  request,
  onConfirm,
  isProcessing,
}) => {
  const [hasConfirmedAwareness, setHasConfirmedAwareness] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden flex flex-col animate-in zoom-in-95">
        {/* Header with High-Visibility Warning */}
        <div className="px-6 py-4 bg-amber-50 border-b border-amber-200 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-amber-100 text-amber-800 shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-amber-950 uppercase tracking-wide">
              Financial Commitment Authorization
            </h3>
            <p className="text-xs text-amber-800 mt-0.5">
              You are about to commit an authoritative currency exchange.
            </p>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-4 text-xs">
          {/* Customer & Operator Meta */}
          <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
            <div>
              <span className="text-slate-500 font-medium">Customer:</span>
              <div className="font-bold text-slate-900 text-sm">{request.customerName}</div>
            </div>
            <div>
              <span className="text-slate-500 font-medium">Operator / Teller:</span>
              <div className="font-bold text-slate-900 text-sm">{request.operatorName}</div>
            </div>
            <div>
              <span className="text-slate-500 font-medium">Branch Location:</span>
              <div className="font-semibold text-slate-800">{request.branchName}</div>
            </div>
            <div>
              <span className="text-slate-500 font-medium">Payment Mode:</span>
              <div className="font-semibold text-slate-800 uppercase font-mono">{request.paymentMethod}</div>
            </div>
          </div>

          {/* Trade Math Comparison */}
          <div className="border border-slate-200 rounded-lg p-4 space-y-3 bg-white">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase text-slate-500">Tendered (Inflow)</span>
                <div className="text-lg font-black font-mono text-slate-900">
                  {formatAmount(request.sourceAmount, request.sourceCurrency)} {request.sourceCurrency}
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-400" />
              <div className="text-right">
                <span className="text-[11px] font-bold uppercase text-slate-500">Customer Receives (Outflow)</span>
                <div className="text-lg font-black font-mono text-emerald-700">
                  {formatAmount(request.destinationAmount, request.destinationCurrency)} {request.destinationCurrency}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-slate-600 font-mono">
              <span>Execution Exchange Rate:</span>
              <span className="font-bold text-slate-900">
                1 {request.sourceCurrency} = {formatRate(request.rate)} {request.destinationCurrency}
              </span>
            </div>

            <div className="flex items-center justify-between text-slate-600 font-mono">
              <span>Operational Fee:</span>
              <span className="font-bold text-slate-900">
                {formatAmount(request.fee, request.feeCurrency)} {request.feeCurrency}
              </span>
            </div>
          </div>

          {/* Idempotency & Safety Notice */}
          <div className="p-3 bg-slate-100 rounded-lg text-slate-600 font-mono text-[11px] flex items-center gap-2">
            <Lock className="w-4 h-4 text-slate-500 shrink-0" />
            <div className="truncate">
              Idempotency Lock: <span className="text-slate-900 font-bold">{request.idempotencyKey.slice(0, 20)}...</span>
            </div>
          </div>

          {/* Explicit Confirmation Checkbox */}
          <label className="flex items-start gap-2.5 p-2.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors">
            <input
              type="checkbox"
              checked={hasConfirmedAwareness}
              onChange={e => setHasConfirmedAwareness(e.target.checked)}
              className="mt-0.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
            />
            <span className="text-xs text-slate-700 font-medium select-none">
              I certify that physical banknote counts and KYC compliance are verified before authorizing this transaction.
            </span>
          </label>
        </div>

        {/* Action Buttons */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isProcessing}
            size="md"
          >
            Cancel / Edit
          </Button>

          <Button
            variant="primary"
            onClick={onConfirm}
            disabled={!hasConfirmedAwareness || isProcessing}
            isLoading={isProcessing}
            leftIcon={<Check className="w-4 h-4" />}
            size="md"
            className="bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500 text-white font-bold"
          >
            {isProcessing ? 'Locking Ledger...' : 'Commit & Print Voucher'}
          </Button>
        </div>
      </div>
    </div>
  );
};
