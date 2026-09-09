import React, { useState, useEffect } from 'react';
import {
  Building2,
  DollarSign,
  ArrowRightLeft,
  CheckCircle2,
  AlertTriangle,
  FileText,
  CreditCard,
  Download,
  PlusCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api/apiClient';
import { Agent } from '../../types/finance';
import { formatAmount } from '../../utils/formatters';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';

export const AgentsView: React.FC = () => {
  const { role, currentUser, addToast, refreshKey, triggerRefresh } = useApp();
  const [agents, setAgents] = useState<Agent[]>([]);
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);

  // Settlement modal state
  const [isSettlementOpen, setIsSettlementOpen] = useState(false);
  const [settlementAmount, setSettlementAmount] = useState('');
  const [settlementMethod, setSettlementMethod] = useState<'cash' | 'bank_wire' | 'contra_clearing'>('cash');
  const [settlementNotes, setSettlementNotes] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const loadData = () => {
    api.getAgents().then(setAgents);
  };

  useEffect(() => {
    loadData();
  }, [refreshKey]);

  const handleOpenSettlement = (agent: Agent) => {
    setSelectedAgent(agent);
    const bal = agent.currentBalanceUSD ?? (agent.netReceivableUSD - agent.netPayableUSD);
    setSettlementAmount(Math.abs(bal).toString());
    setSettlementNotes('');
    setIsSettlementOpen(true);
  };

  const handleCommitSettlement = async () => {
    if (!selectedAgent) return;
    const amt = parseFloat(settlementAmount);
    if (isNaN(amt) || amt <= 0) {
      addToast({
        type: 'error',
        title: 'Invalid Amount',
        message: 'Enter a valid settlement amount.',
      });
      return;
    }

    setIsProcessing(true);
    try {
      await api.settleAgentBalance(selectedAgent.id, amt, settlementNotes || 'Corridor clearing settlement');
      addToast({
        type: 'success',
        title: 'Settlement Committed',
        message: `Settlement of $${amt.toLocaleString()} posted to ${selectedAgent.name}.`,
      });
      setIsSettlementOpen(false);
      triggerRefresh();
      loadData();
    } catch (err: any) {
      addToast({
        type: 'error',
        title: 'Settlement Error',
        message: err.message || 'Could not record settlement.',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-black text-slate-950 tracking-tight flex items-center gap-2">
            <Building2 className="w-5 h-5 text-slate-900" />
            <span>Agent Network &amp; Corridor Settlements</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Hawala partner clearing balances, credit exposures, and inter-city settlement reconciliations
          </p>
        </div>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {agents.map(agent => {
          const bal = agent.currentBalanceUSD ?? (agent.netReceivableUSD - agent.netPayableUSD);
          const isReceivable = bal > 0;
          const isPayable = bal < 0;

          return (
            <div
              key={agent.id}
              className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                      {agent.code}
                    </span>
                    <h3 className="font-bold text-sm text-slate-900 mt-1">{agent.name}</h3>
                    <p className="text-xs text-slate-500">{agent.location}</p>
                  </div>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {agent.status}
                  </span>
                </div>

                {/* Financial Balance Summary */}
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2 font-mono text-xs">
                  <div className="flex justify-between items-center text-slate-500">
                    <span>Credit Limit:</span>
                    <span className="font-bold text-slate-900">
                      ${formatAmount(agent.creditLimitUSD, 'USD')}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-slate-500">
                    <span>Commission Split:</span>
                    <span className="font-bold text-slate-900">{agent.commissionRate ?? 0.5}%</span>
                  </div>

                  <div className="pt-2 border-t border-slate-200 flex justify-between items-center">
                    <span className="text-[11px] font-bold uppercase text-slate-600">
                      {isReceivable ? 'Due From Agent:' : isPayable ? 'Due To Agent:' : 'Net Position:'}
                    </span>
                    <span
                      className={`font-black text-sm ${
                        isReceivable ? 'text-amber-700' : isPayable ? 'text-emerald-700' : 'text-slate-900'
                      }`}
                    >
                      ${formatAmount(Math.abs(bal), 'USD')}
                    </span>
                  </div>
                </div>

                <div className="text-[11px] text-slate-500 font-mono">
                  Contact: {agent.contactPerson} • {agent.phone}
                </div>
              </div>

              {/* Settlement Action */}
              <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => handleOpenSettlement(agent)}
                  leftIcon={<ArrowRightLeft className="w-3.5 h-3.5" />}
                >
                  Record Settlement
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Settle Balance Modal */}
      {selectedAgent && (
        <Modal
          isOpen={isSettlementOpen}
          onClose={() => setIsSettlementOpen(false)}
          title={`Corridor Settlement: ${selectedAgent.name}`}
          subtitle={`Current Clearing Exposure: $${formatAmount(selectedAgent.currentBalanceUSD, 'USD')} USD`}
          maxWidth="md"
        >
          <div className="space-y-4 text-xs">
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Settlement Amount (USD)
              </label>
              <input
                type="number"
                step="any"
                value={settlementAmount}
                onChange={e => setSettlementAmount(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-lg font-mono text-sm font-bold bg-white outline-none focus:border-slate-900"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Settlement Channel
              </label>
              <select
                value={settlementMethod}
                onChange={e => setSettlementMethod(e.target.value as any)}
                className="w-full p-2.5 border border-slate-300 rounded-lg text-xs bg-white outline-none font-medium"
              >
                <option value="cash">Physical Cash Delivery (Handover)</option>
                <option value="bank_wire">Bank Wire Transfer (SWIFT / Local IBAN)</option>
                <option value="contra_clearing">Contra Clearing (Offset Hawala Pool)</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Settlement Voucher / Memo
              </label>
              <textarea
                value={settlementNotes}
                onChange={e => setSettlementNotes(e.target.value)}
                placeholder="Reference wire batch number or physical handover receipt..."
                className="w-full p-2 border border-slate-300 rounded-lg text-xs bg-white outline-none focus:border-slate-900"
                rows={2}
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsSettlementOpen(false)}
                disabled={isProcessing}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleCommitSettlement}
                isLoading={isProcessing}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
              >
                Commit Clearing Voucher
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
