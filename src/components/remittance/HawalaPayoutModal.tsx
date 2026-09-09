import React, { useState } from 'react';
import { ShieldCheck, UserCheck, KeyRound, AlertTriangle, CheckCircle2, Lock } from 'lucide-react';
import { Remittance } from '../../types/finance';
import { formatAmount, formatDateTime } from '../../utils/formatters';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api/apiClient';

interface HawalaPayoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  remittance: Remittance | null;
  onPayoutSuccess: () => void;
}

export const HawalaPayoutModal: React.FC<HawalaPayoutModalProps> = ({
  isOpen,
  onClose,
  remittance,
  onPayoutSuccess,
}) => {
  const { currentUser, addToast } = useApp();
  const [receiverIdInput, setReceiverIdInput] = useState('');
  const [fatherNameVerification, setFatherNameVerification] = useState('');
  const [secretCodeInput, setSecretCodeInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!remittance) return null;

  const handleExecutePayout = async () => {
    if (!receiverIdInput.trim()) {
      addToast({
        type: 'error',
        title: 'ID Verification Required',
        message: 'Please enter and verify the claimant’s Tazkira / Passport ID.',
      });
      return;
    }

    if (!secretCodeInput.trim()) {
      addToast({
        type: 'error',
        title: 'Secret Code Required',
        message: 'Please provide the secret verification code.',
      });
      return;
    }

    setIsProcessing(true);
    try {
      await api.payoutRemittance(
        remittance.hawalaCode,
        currentUser.fullName,
        receiverIdInput
      );

      addToast({
        type: 'success',
        title: 'Hawala Disbursed Successfully',
        message: `Cash payout of ${formatAmount(remittance.payoutAmount, remittance.payoutCurrency)} ${remittance.payoutCurrency} disbursed to ${remittance.receiverName}.`,
      });

      onPayoutSuccess();
      onClose();
    } catch (err: any) {
      addToast({
        type: 'error',
        title: 'Payout Failed',
        message: err.message || 'Server rejected payout request.',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Hawala Payout Verification: ${remittance.hawalaCode}`}
      subtitle="Verify claimant identification and authorize physical cash disbursement"
      maxWidth="lg"
    >
      <div className="space-y-4 text-xs">
        {/* Hawala Summary Card */}
        <div className="grid grid-cols-2 gap-3 p-3.5 bg-slate-50 border border-slate-200 rounded-xl font-mono">
          <div>
            <span className="text-slate-400 text-[10px] block font-sans uppercase">Expected Receiver</span>
            <span className="font-bold text-slate-900 text-sm">{remittance.receiverName}</span>
            <div className="text-[11px] text-slate-500 font-sans">
              Father: {remittance.receiverFatherName || 'Documented'} • Tel: {remittance.receiverPhone}
            </div>
          </div>

          <div className="text-right">
            <span className="text-slate-400 text-[10px] block font-sans uppercase">Disbursement Amount</span>
            <span className="font-black text-emerald-700 text-base">
              {formatAmount(remittance.payoutAmount, remittance.payoutCurrency)} {remittance.payoutCurrency}
            </span>
            <div className="text-[10px] text-slate-400 font-sans">
              From: {remittance.senderName} ({remittance.originBranchOrCity})
            </div>
          </div>
        </div>

        {/* Verification Checklist */}
        <div className="space-y-3 p-3.5 bg-white border border-slate-200 rounded-xl">
          <h4 className="text-[11px] font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
            <UserCheck className="w-4 h-4 text-emerald-600" />
            <span>Identity &amp; Tazkira Verification</span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                * Claimant Tazkira / National ID Number:
              </label>
              <input
                type="text"
                placeholder="E.g., AF-TAZ-9812739"
                value={receiverIdInput}
                onChange={e => setReceiverIdInput(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg text-xs font-mono outline-none focus:border-slate-900 bg-white"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                * Father Name on ID:
              </label>
              <input
                type="text"
                placeholder="Verify father name match..."
                value={fatherNameVerification}
                onChange={e => setFatherNameVerification(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg text-xs outline-none focus:border-slate-900 bg-white"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              * Secret Payout PIN / Counter-Code:
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="password"
                placeholder="Secret code given to sender..."
                value={secretCodeInput}
                onChange={e => setSecretCodeInput(e.target.value)}
                className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-xs font-mono tracking-widest outline-none focus:border-slate-900 bg-white"
              />
            </div>
          </div>
        </div>

        {/* Teller Safety Notice */}
        <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-amber-900 text-[11px] flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            Executing payout will immediately disburse funds from your cashbox drawer and credit the agent clearing ledger.
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
          <Button
            variant="outline"
            size="sm"
            onClick={onClose}
            disabled={isProcessing}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handleExecutePayout}
            isLoading={isProcessing}
            leftIcon={<CheckCircle2 className="w-4 h-4" />}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
          >
            Confirm Identity &amp; Disburse Cash
          </Button>
        </div>
      </div>
    </Modal>
  );
};
