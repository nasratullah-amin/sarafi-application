import React, { useState } from 'react';
import { Send, ShieldCheck, User, Building, DollarSign, AlertCircle, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { api, RemittanceRequest } from '../../services/api/apiClient';
import { CurrencyCode } from '../../types/finance';
import { formatAmount, safeMultiply } from '../../utils/formatters';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';

interface NewRemittanceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const NewRemittanceModal: React.FC<NewRemittanceModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const { currentBranch, currentUser, addToast } = useApp();

  // Sender details
  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [senderTazkira, setSenderTazkira] = useState('');

  // Receiver details
  const [receiverName, setReceiverName] = useState('');
  const [receiverFatherName, setReceiverFatherName] = useState('');
  const [receiverPhone, setReceiverPhone] = useState('');
  const [destinationCity, setDestinationCity] = useState('Dubai, UAE');
  const [destinationAgent, setDestinationAgent] = useState('Dubai Horizon Exchange LLC');

  // Financials
  const [sentAmount, setSentAmount] = useState('2000');
  const [sentCurrency, setSentCurrency] = useState<CurrencyCode>('USD');
  const [payoutCurrency, setPayoutCurrency] = useState<CurrencyCode>('AED');
  const [exchangeRate, setExchangeRate] = useState('3.6725');
  const [fee, setFee] = useState('15');
  const [secretCode, setSecretCode] = useState('7891');

  const [isSubmitting, setIsSubmitting] = useState(false);

  const numSent = parseFloat(sentAmount) || 0;
  const numRate = parseFloat(exchangeRate) || 1;
  const numFee = parseFloat(fee) || 0;
  const calculatedPayout = safeMultiply(numSent, numRate);

  // Large transfer check (Dual authorization threshold)
  const isHighValue = numSent >= 5000;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!senderName || !senderPhone || !receiverName || !receiverPhone) {
      addToast({
        type: 'error',
        title: 'Incomplete Details',
        message: 'Please fill in required Sender and Receiver contact information.',
      });
      return;
    }

    if (numSent <= 0) {
      addToast({
        type: 'error',
        title: 'Invalid Amount',
        message: 'Sent amount must be greater than zero.',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const payload: RemittanceRequest = {
        senderName,
        senderPhone,
        senderTazkira,
        receiverName,
        receiverFatherName,
        receiverPhone,
        destinationCity,
        destinationBranchOrAgent: destinationAgent,
        sentCurrency,
        sentAmount: numSent,
        payoutCurrency,
        payoutAmount: calculatedPayout,
        exchangeRate: numRate,
        fee: numFee,
        feeCurrency: sentCurrency,
        originBranchOrCity: currentBranch.name,
        operatorName: currentUser.fullName,
        secretCode,
      };

      const rem = await api.createRemittance(payload);

      addToast({
        type: isHighValue ? 'warning' : 'success',
        title: isHighValue ? 'Remittance Sent for Manager Approval' : 'Hawala Issued',
        message: isHighValue
          ? `Transfer ${rem.hawalaCode} exceeds $5,000 threshold and is queued in Manager Approvals.`
          : `Hawala Code ${rem.hawalaCode} is active and ready for counterparty transmission.`,
      });

      onSuccess();
      onClose();
    } catch (err: any) {
      addToast({
        type: 'error',
        title: 'Submission Failed',
        message: err.message || 'Could not register Hawala.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Issue New Hawala Remittance"
      subtitle="Complete sender KYC, receiver credentials, and corridor routing"
      maxWidth="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {/* High Value Warning Banner */}
        {isHighValue && (
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-center gap-2.5 text-amber-900">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span className="font-medium">
              Transactions ≥ $5,000 USD automatically trigger dual-control approval protocol by the Branch Manager.
            </span>
          </div>
        )}

        {/* Sender & Receiver Side-by-Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Sender Panel */}
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5">
            <div className="text-[11px] font-bold text-slate-800 uppercase flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-slate-500" />
              <span>Sender (KYC Verified)</span>
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Sender Full Name *</label>
              <input
                type="text"
                required
                placeholder="E.g., Mohammad Omar Farooq"
                value={senderName}
                onChange={e => setSenderName(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg bg-white outline-none focus:border-slate-900 text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Phone Number *</label>
                <input
                  type="text"
                  required
                  placeholder="+93 70 882 1199"
                  value={senderPhone}
                  onChange={e => setSenderPhone(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg bg-white outline-none focus:border-slate-900 font-mono text-xs"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Tazkira / ID #</label>
                <input
                  type="text"
                  placeholder="AF-1092837"
                  value={senderTazkira}
                  onChange={e => setSenderTazkira(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg bg-white outline-none focus:border-slate-900 font-mono text-xs"
                />
              </div>
            </div>
          </div>

          {/* Receiver Panel */}
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5">
            <div className="text-[11px] font-bold text-slate-800 uppercase flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-slate-500" />
              <span>Beneficiary / Receiver</span>
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Receiver Full Name *</label>
              <input
                type="text"
                required
                placeholder="E.g., Tariq Barekzai"
                value={receiverName}
                onChange={e => setReceiverName(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg bg-white outline-none focus:border-slate-900 text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Father Name</label>
                <input
                  type="text"
                  placeholder="Father's full name"
                  value={receiverFatherName}
                  onChange={e => setReceiverFatherName(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg bg-white outline-none focus:border-slate-900 text-xs"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Phone Number *</label>
                <input
                  type="text"
                  required
                  placeholder="+971 50 123 4567"
                  value={receiverPhone}
                  onChange={e => setReceiverPhone(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg bg-white outline-none focus:border-slate-900 font-mono text-xs"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Destination Routing */}
        <div className="p-3.5 bg-white border border-slate-200 rounded-xl space-y-2.5">
          <div className="text-[11px] font-bold text-slate-800 uppercase flex items-center gap-1.5">
            <Building className="w-3.5 h-3.5 text-slate-500" />
            <span>Destination Clearing Corridor</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Destination City</label>
              <select
                value={destinationCity}
                onChange={e => setDestinationCity(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg bg-white text-xs font-medium"
              >
                <option value="Dubai, UAE">Dubai, UAE</option>
                <option value="Istanbul, Turkey">Istanbul, Turkey</option>
                <option value="Herat, Afghanistan">Herat, Afghanistan</option>
                <option value="Mazar-i-Sharif, Afghanistan">Mazar-i-Sharif, Afghanistan</option>
                <option value="Kandahar, Afghanistan">Kandahar, Afghanistan</option>
                <option value="Peshawar, Pakistan">Peshawar, Pakistan</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Partner Agent / Payout Office</label>
              <input
                type="text"
                value={destinationAgent}
                onChange={e => setDestinationAgent(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg bg-white text-xs font-medium"
              />
            </div>
          </div>
        </div>

        {/* Financial Flow & Conversion */}
        <div className="p-4 bg-slate-900 text-white rounded-xl space-y-3 font-mono">
          <div className="text-xs text-slate-400 font-bold uppercase">Transaction Economics</div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="text-[10px] text-slate-400 block mb-0.5">Sent Amount</label>
              <div className="flex gap-1">
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={sentAmount}
                  onChange={e => setSentAmount(e.target.value)}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white font-black text-sm"
                />
                <select
                  value={sentCurrency}
                  onChange={e => setSentCurrency(e.target.value as CurrencyCode)}
                  className="bg-slate-800 border border-slate-700 rounded-lg text-white text-xs font-bold px-1"
                >
                  <option value="USD">USD</option>
                  <option value="AFN">AFN</option>
                  <option value="EUR">EUR</option>
                  <option value="AED">AED</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-0.5">Corridor Rate</label>
              <input
                type="number"
                step="any"
                value={exchangeRate}
                onChange={e => setExchangeRate(e.target.value)}
                className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white font-bold text-sm"
              />
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-0.5">Commission Fee</label>
              <input
                type="number"
                step="any"
                value={fee}
                onChange={e => setFee(e.target.value)}
                className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white font-bold text-sm"
              />
            </div>

            <div>
              <label className="text-[10px] text-emerald-400 block mb-0.5">Beneficiary Receives</label>
              <div className="text-base font-black text-emerald-400 p-2 bg-slate-800/80 rounded-lg border border-slate-700">
                {formatAmount(calculatedPayout, payoutCurrency)} {payoutCurrency}
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-200">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono text-slate-500">Security PIN:</span>
            <input
              type="text"
              value={secretCode}
              onChange={e => setSecretCode(e.target.value)}
              className="w-20 p-1 text-center font-mono font-bold bg-slate-100 border border-slate-300 rounded text-xs"
            />
          </div>

          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              isLoading={isSubmitting}
              leftIcon={<Send className="w-3.5 h-3.5" />}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
            >
              {isHighValue ? 'Submit for Manager Approval' : 'Authorize & Issue Hawala'}
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
};
