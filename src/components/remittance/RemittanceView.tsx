import React, { useState, useEffect, useMemo } from 'react';
import {
  Send,
  Search,
  PlusCircle,
  Clock,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Building2,
  DollarSign,
  ArrowRight,
  KeyRound,
  Filter,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api/apiClient';
import { Remittance } from '../../types/finance';
import { formatAmount, formatDateTime } from '../../utils/formatters';
import { StatusBadge } from '../common/StatusBadge';
import { Button } from '../common/Button';
import { HawalaPayoutModal } from './HawalaPayoutModal';
import { NewRemittanceModal } from './NewRemittanceModal';

export const RemittanceView: React.FC = () => {
  const { role, currentUser, addToast, refreshKey, triggerRefresh } = useApp();
  const [remittances, setRemittances] = useState<Remittance[]>([]);
  const [activeTab, setActiveTab] = useState<'all' | 'approvals'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals state
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [selectedPayout, setSelectedPayout] = useState<Remittance | null>(null);
  const [isPayoutModalOpen, setIsPayoutModalOpen] = useState(false);

  const loadData = () => {
    api.getRemittances().then(setRemittances);
  };

  useEffect(() => {
    loadData();
  }, [refreshKey]);

  // Approvals queue
  const pendingApprovals = useMemo(() => {
    return remittances.filter(r => r.status === 'pending_approval');
  }, [remittances]);

  // Filtered remittances
  const filteredRemittances = useMemo(() => {
    const list = activeTab === 'approvals' ? pendingApprovals : remittances;
    if (!searchQuery) return list;
    const q = searchQuery.toLowerCase();
    return list.filter(
      r =>
        r.hawalaCode.toLowerCase().includes(q) ||
        r.senderName.toLowerCase().includes(q) ||
        r.receiverName.toLowerCase().includes(q) ||
        r.destinationCity.toLowerCase().includes(q)
    );
  }, [remittances, pendingApprovals, activeTab, searchQuery]);

  // Approve action
  const handleApprove = async (hawalaCode: string) => {
    try {
      await api.approveRemittance(hawalaCode, currentUser.fullName);
      addToast({
        type: 'success',
        title: 'Remittance Approved',
        message: `Hawala ${hawalaCode} authorized and routed to corridor queue.`,
      });
      triggerRefresh();
      loadData();
    } catch (err: any) {
      addToast({
        type: 'error',
        title: 'Approval Failed',
        message: err.message || 'Could not approve remittance.',
      });
    }
  };

  // Reject action
  const handleReject = async (hawalaCode: string) => {
    try {
      await api.rejectRemittance(hawalaCode, 'Manager rejected authorization.', currentUser.fullName);
      addToast({
        type: 'warning',
        title: 'Remittance Rejected',
        message: `Hawala ${hawalaCode} cancelled and returned to originator.`,
      });
      triggerRefresh();
      loadData();
    } catch (err: any) {
      addToast({
        type: 'error',
        title: 'Action Failed',
        message: err.message,
      });
    }
  };

  const handleOpenPayout = (r: Remittance) => {
    setSelectedPayout(r);
    setIsPayoutModalOpen(true);
  };

  return (
    <div className="space-y-4">
      {/* View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-black text-slate-950 tracking-tight flex items-center gap-2">
            <Send className="w-5 h-5 text-slate-900" />
            <span>Hawala &amp; Remittance Operations</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Inter-city transfers, agent settlements, beneficiary KYC payouts, and dual-control approvals
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsNewModalOpen(true)}
            leftIcon={<PlusCircle className="w-3.5 h-3.5" />}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
          >
            Issue New Hawala
          </Button>
        </div>
      </div>

      {/* Tabs & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Hawala Records ({remittances.length})
          </button>
          <button
            onClick={() => setActiveTab('approvals')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'approvals'
                ? 'bg-amber-600 text-white'
                : 'bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200'
            }`}
          >
            <span>Pending Approvals</span>
            {pendingApprovals.length > 0 && (
              <span className="w-4 h-4 rounded-full bg-white text-amber-900 flex items-center justify-center text-[10px] font-black">
                {pendingApprovals.length}
              </span>
            )}
          </button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search Hawala code, sender, receiver..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg outline-none focus:border-slate-900 bg-white"
          />
        </div>
      </div>

      {/* Remittance Queue */}
      <div className="space-y-3">
        {filteredRemittances.length === 0 ? (
          <div className="p-12 text-center bg-white border border-slate-200 rounded-xl text-xs text-slate-400">
            No remittance records found matching your search.
          </div>
        ) : (
          filteredRemittances.map(rem => {
            const isPendingApproval = rem.status === 'pending_approval';
            const canPayout = rem.status === 'ready_for_payout' || rem.status === 'in_transit';

            return (
              <div
                key={rem.id}
                className={`bg-white border rounded-xl p-4 shadow-2xs space-y-3 transition-colors ${
                  isPendingApproval ? 'border-amber-300 bg-amber-50/30' : 'border-slate-200'
                }`}
              >
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-black text-sm text-slate-900 flex items-center gap-1.5">
                      <KeyRound className="w-4 h-4 text-blue-600" />
                      <span>{rem.hawalaCode}</span>
                    </span>
                    <StatusBadge status={rem.status} />
                  </div>

                  <div className="text-xs text-slate-400 font-mono">
                    Created: {formatDateTime(rem.createdAt)} by {rem.operatorName}
                  </div>
                </div>

                {/* Routing & Parties */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Sender (Origin)</span>
                    <div className="font-bold text-slate-900">{rem.senderName}</div>
                    <div className="text-[11px] text-slate-500 font-mono">
                      {rem.senderPhone} • {rem.originBranchOrCity}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Receiver (Destination)</span>
                    <div className="font-bold text-slate-900">{rem.receiverName}</div>
                    <div className="text-[11px] text-slate-500 font-mono">
                      {rem.receiverPhone} • {rem.destinationCity}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Disbursement Agent</span>
                    <div className="font-bold text-slate-900 truncate">{rem.destinationBranchOrAgent}</div>
                    <div className="text-[11px] text-slate-500 font-mono">
                      Corridor Rate: {rem.exchangeRate}
                    </div>
                  </div>
                </div>

                {/* Financial Summary & Actions */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-4 font-mono text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 block font-sans uppercase">Sent</span>
                      <span className="font-bold text-slate-900">
                        {formatAmount(rem.sentAmount, rem.sentCurrency)} {rem.sentCurrency}
                      </span>
                    </div>

                    <ArrowRight className="w-4 h-4 text-slate-300" />

                    <div>
                      <span className="text-[10px] text-slate-400 block font-sans uppercase">Payout</span>
                      <span className="font-black text-emerald-700 text-sm">
                        {formatAmount(rem.payoutAmount, rem.payoutCurrency)} {rem.payoutCurrency}
                      </span>
                    </div>

                    {rem.fee > 0 && (
                      <div className="hidden sm:block text-slate-400 text-[11px]">
                        (Fee: {formatAmount(rem.fee, rem.feeCurrency)} {rem.feeCurrency})
                      </div>
                    )}
                  </div>

                  {/* Actions based on role and status */}
                  <div className="flex items-center gap-2">
                    {/* Dual Control Approvals for Manager/Owner */}
                    {isPendingApproval && (role === 'manager' || role === 'owner' || role === 'admin') && (
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleReject(rem.hawalaCode)}
                          leftIcon={<XCircle className="w-3.5 h-3.5 text-rose-600" />}
                        >
                          Reject
                        </Button>
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => handleApprove(rem.hawalaCode)}
                          leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                        >
                          Approve Transfer
                        </Button>
                      </div>
                    )}

                    {/* Cashier Disbursal Action */}
                    {canPayout && (
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleOpenPayout(rem)}
                        leftIcon={<DollarSign className="w-3.5 h-3.5" />}
                        className="bg-slate-900 hover:bg-slate-800 text-white font-bold"
                      >
                        Disburse Payout
                      </Button>
                    )}

                    {rem.status === 'paid' && (
                      <span className="text-xs font-mono font-bold text-emerald-700 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" />
                        Disbursed by {rem.payoutOperatorName}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Hawala Payout Modal */}
      <HawalaPayoutModal
        isOpen={isPayoutModalOpen}
        onClose={() => setIsPayoutModalOpen(false)}
        remittance={selectedPayout}
        onPayoutSuccess={() => {
          triggerRefresh();
          loadData();
        }}
      />

      {/* New Hawala Modal */}
      <NewRemittanceModal
        isOpen={isNewModalOpen}
        onClose={() => setIsNewModalOpen(false)}
        onSuccess={() => {
          triggerRefresh();
          loadData();
        }}
      />
    </div>
  );
};
