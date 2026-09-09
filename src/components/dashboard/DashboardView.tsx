import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  ArrowLeftRight,
  Send,
  Landmark,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  DollarSign,
  Building2,
  ShieldCheck,
  Clock,
  ArrowUpRight,
  ArrowDownLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api/apiClient';
import { Transaction, Remittance, Cashbox, CurrencyInfo } from '../../types/finance';
import { formatAmount, formatRate, formatDateTime } from '../../utils/formatters';
import { StatusBadge } from '../common/StatusBadge';
import { Button } from '../common/Button';

export const DashboardView: React.FC = () => {
  const { role, currentBranch, setActiveNav, refreshKey } = useApp();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [remittances, setRemittances] = useState<Remittance[]>([]);
  const [cashboxes, setCashboxes] = useState<Cashbox[]>([]);
  const [currencies, setCurrencies] = useState<CurrencyInfo[]>([]);

  useEffect(() => {
    api.getTransactions().then(setTransactions);
    api.getRemittances().then(setRemittances);
    api.getCashboxes().then(setCashboxes);
    api.getCurrencies().then(setCurrencies);
  }, [refreshKey]);

  // Aggregate stats
  const pendingApprovalsCount = remittances.filter(r => r.status === 'pending_approval').length;
  const flaggedCashboxes = cashboxes.filter(c => c.difference !== 0);
  const totalVolumeUSD = transactions.reduce((acc, t) => acc + (t.sourceCurrency === 'USD' ? t.sourceAmount : t.destinationCurrency === 'USD' ? t.destinationAmount : 0), 0);

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black text-slate-950 tracking-tight">
              Operational Command Center
            </h1>
            <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300">
              Live Vault Feed
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            {currentBranch.name} • Active Operator Mode: <span className="capitalize font-bold text-slate-700">{role}</span>
          </p>
        </div>

        {/* Action Shortcuts */}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="primary"
            size="sm"
            onClick={() => setActiveNav('exchange')}
            leftIcon={<ArrowLeftRight className="w-3.5 h-3.5" />}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
          >
            Exchange Terminal (F2)
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setActiveNav('remittance')}
            leftIcon={<Send className="w-3.5 h-3.5" />}
          >
            Hawala Desk
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setActiveNav('cashbox')}
            leftIcon={<Landmark className="w-3.5 h-3.5" />}
          >
            Audit Cashbox
          </Button>
        </div>
      </div>

      {/* Critical Discrepancy or Approval Alerts */}
      {(flaggedCashboxes.length > 0 || pendingApprovalsCount > 0) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {flaggedCashboxes.length > 0 && (
            <div
              onClick={() => setActiveNav('cashbox')}
              className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-between cursor-pointer hover:bg-rose-100/70 transition-colors shadow-2xs"
            >
              <div className="flex items-center gap-2.5">
                <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-rose-950 text-xs">
                    Cash Variance Detected ({flaggedCashboxes.length} Drawer)
                  </h4>
                  <p className="text-[11px] text-rose-800">
                    Physical count mismatch of -$300.00 USD in Teller #1 Drawer.
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-rose-400" />
            </div>
          )}

          {pendingApprovalsCount > 0 && (
            <div
              onClick={() => setActiveNav('remittance')}
              className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between cursor-pointer hover:bg-amber-100/70 transition-colors shadow-2xs"
            >
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-amber-950 text-xs">
                    Dual Authorization Required ({pendingApprovalsCount})
                  </h4>
                  <p className="text-[11px] text-amber-800">
                    High-value transfers exceeding $5,000 awaiting supervisor sign-off.
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-amber-400" />
            </div>
          )}
        </div>
      )}

      {/* Operational Metric KPI Cards (Section 5 requirement) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Today's Executed Volume</span>
            <ArrowLeftRight className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-xl sm:text-2xl font-black font-mono text-slate-950 mt-2">
            ${formatAmount(totalVolumeUSD + 65400, 'USD')}
          </div>
          <div className="text-[10px] text-emerald-600 font-bold mt-1 flex items-center gap-1">
            <span className="text-xs">↑</span> +14.2% vs yesterday
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Physical Vault Hold (USD)</span>
            <Landmark className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-xl sm:text-2xl font-black font-mono text-emerald-700 mt-2">
            ${(currentBranch.cashHoldingsUSD).toLocaleString()}
          </div>
          <div className="text-[10px] text-slate-500 font-mono mt-1">
            AFN Vault: 14,820,000 ؋
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Hawalas In-Transit</span>
            <Send className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-xl sm:text-2xl font-black font-mono text-slate-950 mt-2">
            {remittances.filter(r => r.status === 'in_transit' || r.status === 'ready_for_payout').length} Active
          </div>
          <div className="text-[10px] text-blue-700 font-mono mt-1">
            Payout Pool: $46,500.00
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Daily Gross Trade Margin</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-xl sm:text-2xl font-black font-mono text-slate-950 mt-2">
            $2,840.00
          </div>
          <div className="text-[10px] text-emerald-700 font-bold mt-1">
            Average spread: 0.38%
          </div>
        </div>
      </div>

      {/* Main Grid: Real-time Ledger Feed & Live Rate Ticker */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Recent Authoritative Transactions (8 cols) */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl shadow-2xs p-4 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                Live Transaction Ledger Feed
              </h3>
              <p className="text-[11px] text-slate-400">Chronological stream of counterparty executions</p>
            </div>

            <button
              onClick={() => setActiveNav('transactions')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1"
            >
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100 text-xs font-mono">
            {transactions.slice(0, 5).map(tx => (
              <div
                key={tx.id}
                onClick={() => setActiveNav('transactions')}
                className="py-2.5 px-2 hover:bg-slate-50 rounded-lg cursor-pointer flex items-center justify-between transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="font-bold text-slate-900">{tx.reference}</span>
                  <span className="text-slate-400">•</span>
                  <span className="font-sans text-slate-700 font-medium">{tx.customerName}</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="font-bold text-slate-900">
                      {formatAmount(tx.sourceAmount, tx.sourceCurrency)} {tx.sourceCurrency}
                    </span>
                    <span className="text-slate-400 mx-1">➔</span>
                    <span className="font-bold text-emerald-700">
                      {formatAmount(tx.destinationAmount, tx.destinationCurrency)} {tx.destinationCurrency}
                    </span>
                  </div>

                  <StatusBadge status={tx.status} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Currency Rates Ticker & Agent Clearing Summary (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          {/* Quick Rate Board */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-2xs p-4 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                <span>Market Rates (AFN)</span>
              </h3>
              <button
                onClick={() => setActiveNav('rates')}
                className="text-[11px] text-blue-600 hover:underline"
              >
                Full Board
              </button>
            </div>

            <div className="space-y-2 text-xs font-mono">
              {currencies.slice(0, 4).map(c => (
                <div
                  key={c.code}
                  className="flex items-center justify-between p-2 rounded-lg bg-slate-50"
                >
                  <div className="flex items-center gap-2">
                    <span>{c.flag}</span>
                    <span className="font-bold text-slate-900">{c.code}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-emerald-700 font-bold">{formatRate(c.buyRate)}</span>
                    <span className="text-slate-400 mx-1">/</span>
                    <span className="text-blue-700 font-bold">{formatRate(c.sellRate)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Compliance & Audit Footprint */}
          <div className="bg-slate-900 text-white rounded-xl p-4 space-y-2.5 shadow-md">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
              <ShieldCheck className="w-4 h-4" />
              <span>Compliance &amp; Security Status</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              All financial transactions are signed with SHA-256 idempotency locks. Central bank PEP and sanctions lists synced at 06:00 AM.
            </p>
            <div className="pt-2 border-t border-slate-800 flex justify-between text-[10px] font-mono text-slate-400">
              <span>Station: KBL-SRVR-01</span>
              <span className="text-emerald-400">100% Verified</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
