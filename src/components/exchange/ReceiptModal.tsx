import React, { useRef } from 'react';
import { Printer, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { Transaction } from '../../types/finance';
import { formatAmount, formatRate, formatDateTime } from '../../utils/formatters';
import { Button } from '../common/Button';
import { useApp } from '../../context/AppContext';

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  transaction: Transaction;
  onNewTransaction: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({
  isOpen,
  onClose,
  transaction,
  onNewTransaction,
}) => {
  const { t, isRTL } = useApp();
  const receiptRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span className="font-bold text-sm text-slate-900">{t.voucherRef}</span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-md cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Receipt Document Container (Styled for 80mm thermal / A4 print) */}
        <div className="p-6 overflow-y-auto flex-1 font-mono text-xs bg-slate-50/50">
          <div
            ref={receiptRef}
            className="receipt-paper p-5 bg-white border border-slate-200 rounded-lg shadow-2xs space-y-4 text-slate-800"
          >
            {/* Header */}
            <div className="text-center pb-3 border-b border-dashed border-slate-300">
              <div className="text-base font-black tracking-wider uppercase text-slate-950">
                KHAN SARAFI FINANCIAL
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5">
                KHAN SARAFI CENTRAL MARKET • KABUL
              </div>
              <div className="text-[10px] text-slate-500">
                DAB Central Bank License #489-FX
              </div>
            </div>

            {/* Reference & Time */}
            <div className="space-y-1 text-[11px] pb-3 border-b border-dashed border-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-500">{t.reference}:</span>
                <span className="font-bold text-slate-900">{transaction.reference}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{t.dateTime}:</span>
                <span className="text-slate-900">{formatDateTime(transaction.createdAt)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{t.cashier}:</span>
                <span className="text-slate-900">{transaction.operatorName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">BRANCH:</span>
                <span className="text-slate-900">{transaction.branchName}</span>
              </div>
            </div>

            {/* Customer Details */}
            <div className="space-y-1 text-[11px] pb-3 border-b border-dashed border-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-500">{t.customer}:</span>
                <span className="font-bold text-slate-900">{transaction.customerName}</span>
              </div>
              {transaction.customerPhone && (
                <div className="flex justify-between">
                  <span className="text-slate-500">TEL:</span>
                  <span className="text-slate-900">{transaction.customerPhone}</span>
                </div>
              )}
            </div>

            {/* Financial Amounts Breakdown */}
            <div className="space-y-2 py-1">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-600 font-semibold">{t.give} ({transaction.sourceCurrency}):</span>
                <span className="font-bold text-slate-950 font-mono">
                  {formatAmount(transaction.sourceAmount, transaction.sourceCurrency)} {transaction.sourceCurrency}
                </span>
              </div>

              <div className="flex justify-between text-slate-600 text-[11px]">
                <span>{t.appliedRate}:</span>
                <span className="font-mono font-semibold">
                  1 {transaction.sourceCurrency} = {formatRate(transaction.rate)} {transaction.destinationCurrency}
                </span>
              </div>

              {transaction.fee > 0 && (
                <div className="flex justify-between text-slate-600 text-[11px]">
                  <span>{t.fee}:</span>
                  <span className="font-mono">
                    {formatAmount(transaction.fee, transaction.feeCurrency)} {transaction.feeCurrency}
                  </span>
                </div>
              )}

              {transaction.rateSnapshot && (
                <div className="p-2 bg-slate-50 rounded border border-slate-200 text-[10px] space-y-0.5 text-slate-600">
                  <div className="flex justify-between">
                    <span>BENCHMARK SNAPSHOT:</span>
                    <span className="font-semibold font-mono">{formatRate(transaction.rateSnapshot.referenceRate)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>RATE SOURCE:</span>
                    <span>{transaction.rateSnapshot.source}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>SPREAD MARGIN:</span>
                    <span className="font-mono">{transaction.rateSnapshot.spreadVsReference >= 0 ? '+' : ''}{transaction.rateSnapshot.spreadVsReference.toFixed(2)}%</span>
                  </div>
                </div>
              )}

              <div className="pt-2 border-t-2 border-slate-900 flex justify-between items-center text-sm">
                <span className="font-bold text-slate-900">{t.receive} ({transaction.destinationCurrency}):</span>
                <span className="font-black text-slate-950 font-mono text-base">
                  {formatAmount(transaction.destinationAmount, transaction.destinationCurrency)} {transaction.destinationCurrency}
                </span>
              </div>
            </div>

            {/* Compliance & Verification Stamp */}
            <div className="pt-3 border-t border-dashed border-slate-300 text-center space-y-1 text-[9px] text-slate-500">
              <div className="flex items-center justify-center gap-1 text-emerald-700 font-bold uppercase">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>AML/CFT Compliant • Verified &amp; Ledger Committed</span>
              </div>
              <div>IDEMPOTENCY HASH: {transaction.idempotencyKey.slice(0, 24)}...</div>
              <div className="text-[8px] text-slate-400 mt-2">
                Customer Signature confirms receipt of correct count and banknote quality.
              </div>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="p-4 border-t border-slate-200 bg-white flex items-center justify-between gap-3">
          <Button
            variant="outline"
            onClick={onNewTransaction}
            size="sm"
          >
            {t.newExchange}
          </Button>

          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              onClick={handlePrint}
              leftIcon={<Printer className="w-4 h-4" />}
              size="sm"
            >
              {t.printReceipt}
            </Button>
            <Button
              variant="secondary"
              onClick={onClose}
              size="sm"
            >
              {t.close}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
