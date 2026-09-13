import React, { useState, useEffect, useMemo } from 'react';
import { Search, ArrowRight, User, DollarSign, Send, Landmark, Building2, X, Sun, Moon } from 'lucide-react';
import { useApp, NavigationKey } from '../../context/AppContext';
import { api } from '../../services/api/apiClient';
import { Transaction, Remittance, Customer, Agent } from '../../types/finance';
import { formatAmount } from '../../utils/formatters';

interface CommandPaletteProps {
  onSelectTransaction?: (tx: Transaction) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ onSelectTransaction }) => {
  const { isCommandPaletteOpen, setIsCommandPaletteOpen, setActiveNav, theme, setTheme, toggleTheme, t } = useApp();
  const [query, setQuery] = useState('');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [remittances, setRemittances] = useState<Remittance[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [agents, setAgents] = useState<Agent[]>([]);

  useEffect(() => {
    if (isCommandPaletteOpen) {
      api.getTransactions().then(setTransactions);
      api.getRemittances().then(setRemittances);
      api.getCustomers().then(setCustomers);
      api.getAgents().then(setAgents);
      setQuery('');
    }
  }, [isCommandPaletteOpen]);

  // Filtered results
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { transactions: [], remittances: [], customers: [], agents: [], actions: [] };

    const matchedTx = transactions.filter(
      t =>
        t.reference.toLowerCase().includes(q) ||
        t.customerName.toLowerCase().includes(q) ||
        t.sourceCurrency.toLowerCase().includes(q)
    ).slice(0, 4);

    const matchedRem = remittances.filter(
      r =>
        r.hawalaCode.toLowerCase().includes(q) ||
        r.senderName.toLowerCase().includes(q) ||
        r.receiverName.toLowerCase().includes(q)
    ).slice(0, 4);

    const matchedCust = customers.filter(
      c =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.phone.includes(q)
    ).slice(0, 3);

    const matchedAgt = agents.filter(
      a =>
        a.name.toLowerCase().includes(q) ||
        a.code.toLowerCase().includes(q) ||
        a.location.toLowerCase().includes(q)
    ).slice(0, 3);

    const quickActions = [
      { id: 'act-1', title: t.exchangeTerminalF2, nav: 'exchange' as NavigationKey, icon: <DollarSign className="w-4 h-4" /> },
      { id: 'act-2', title: t.hawalaDesk, nav: 'remittance' as NavigationKey, icon: <Send className="w-4 h-4" /> },
      { id: 'act-3', title: t.auditCashbox, nav: 'cashbox' as NavigationKey, icon: <Landmark className="w-4 h-4" /> },
      { id: 'act-4', title: t.marketRates, nav: 'rates' as NavigationKey, icon: <Building2 className="w-4 h-4" /> },
      {
        id: 'act-dark',
        title: t.themeDark,
        action: () => { setTheme('dark'); setIsCommandPaletteOpen(false); },
        icon: <Moon className="w-4 h-4 text-emerald-400" />,
      },
      {
        id: 'act-light',
        title: t.themeLight,
        action: () => { setTheme('light'); setIsCommandPaletteOpen(false); },
        icon: <Sun className="w-4 h-4 text-amber-500" />,
      },
    ].filter(a =>
      a.title.toLowerCase().includes(q) ||
      (a.id.startsWith('act-') && ('theme'.includes(q) || 'dark'.includes(q) || 'light'.includes(q) || 'pro'.includes(q)))
    );

    return {
      transactions: matchedTx,
      remittances: matchedRem,
      customers: matchedCust,
      agents: matchedAgt,
      actions: quickActions,
    };
  }, [query, transactions, remittances, customers, agents, setTheme, setIsCommandPaletteOpen]);

  if (!isCommandPaletteOpen) return null;

  const handleSelectNav = (nav: NavigationKey) => {
    setActiveNav(nav);
    setIsCommandPaletteOpen(false);
  };

  const handleSelectTx = (tx: Transaction) => {
    setIsCommandPaletteOpen(false);
    if (onSelectTransaction) {
      onSelectTransaction(tx);
    } else {
      setActiveNav('transactions');
    }
  };

  const hasResults =
    filtered.transactions.length > 0 ||
    filtered.remittances.length > 0 ||
    filtered.customers.length > 0 ||
    filtered.agents.length > 0 ||
    filtered.actions.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-slate-950/50 backdrop-blur-xs animate-in fade-in duration-100">
      <div className="fixed inset-0" onClick={() => setIsCommandPaletteOpen(false)} />
      <div className="relative z-10 w-full max-w-2xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Search Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-100 bg-slate-50">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            autoFocus
            type="text"
            placeholder={t.searchPlaceholder}
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="w-full bg-transparent border-none outline-none px-3 text-sm text-slate-900 placeholder:text-slate-400 font-medium"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-slate-400 hover:text-slate-600 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-slate-200 text-slate-600 shrink-0 ml-2">
            ESC to close
          </span>
        </div>

        {/* Results Body */}
        <div className="max-h-[60vh] overflow-y-auto p-2 divide-y divide-slate-100 text-xs">
          {!query && (
            <div className="p-4 text-center">
              <p className="text-slate-500 font-medium">Type a customer name, reference (e.g. TX-2026-009182), or action</p>
              <div className="mt-3 flex flex-wrap gap-2 justify-center">
                <button
                  onClick={() => handleSelectNav('exchange')}
                  className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md font-mono"
                >
                  Exchange Terminal
                </button>
                <button
                  onClick={() => handleSelectNav('remittance')}
                  className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md font-mono"
                >
                  Hawala Remittance
                </button>
                <button
                  onClick={() => handleSelectNav('cashbox')}
                  className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md font-mono"
                >
                  Cashbox Audit
                </button>
              </div>
            </div>
          )}

          {query && !hasResults && (
            <div className="p-8 text-center text-slate-400">
              No matching transactions, remittances, or customers found for "{query}".
            </div>
          )}

          {/* Quick Actions */}
          {filtered.actions.length > 0 && (
            <div className="py-2">
              <div className="px-3 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">{t.quickActions}</div>
              {filtered.actions.map(action => (
                <button
                  key={action.id}
                  onClick={() => {
                    if ('action' in action && typeof action.action === 'function') {
                      action.action();
                    } else if ('nav' in action && action.nav) {
                      handleSelectNav(action.nav as NavigationKey);
                    }
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 text-left rtl:text-right rounded-lg hover:bg-slate-100 text-slate-800 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="p-1.5 rounded-md bg-slate-100 text-slate-600">{action.icon}</span>
                    <span className="font-semibold text-sm text-slate-900">{action.title}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 rtl:rotate-180" />
                </button>
              ))}
            </div>
          )}

          {/* Transactions */}
          {filtered.transactions.length > 0 && (
            <div className="py-2">
              <div className="px-3 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">{t.recentTransactions}</div>
              {filtered.transactions.map(tx => (
                <button
                  key={tx.id}
                  onClick={() => handleSelectTx(tx)}
                  className="w-full flex items-center justify-between px-3 py-2 text-left rtl:text-right rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-semibold text-slate-900">{tx.reference}</span>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-700">{tx.customerName}</span>
                    </div>
                    <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                      {formatAmount(tx.sourceAmount, tx.sourceCurrency)} {tx.sourceCurrency} →{' '}
                      {formatAmount(tx.destinationAmount, tx.destinationCurrency)} {tx.destinationCurrency} @ {tx.rate}
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {tx.status}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Remittances */}
          {filtered.remittances.length > 0 && (
            <div className="py-2">
              <div className="px-3 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">{t.navRemittance}</div>
              {filtered.remittances.map(rem => (
                <button
                  key={rem.id}
                  onClick={() => handleSelectNav('remittance')}
                  className="w-full flex items-center justify-between px-3 py-2 text-left rtl:text-right rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-semibold text-blue-700">{rem.hawalaCode}</span>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-700">{rem.senderName} → {rem.receiverName}</span>
                    </div>
                    <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                      Payout: {formatAmount(rem.payoutAmount, rem.payoutCurrency)} {rem.payoutCurrency} ({rem.destinationBranchOrAgent})
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                    {rem.status}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Customers */}
          {filtered.customers.length > 0 && (
            <div className="py-2">
              <div className="px-3 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">{t.navCustomers}</div>
              {filtered.customers.map(cust => (
                <button
                  key={cust.id}
                  onClick={() => handleSelectNav('customers')}
                  className="w-full flex items-center justify-between px-3 py-2 text-left rtl:text-right rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <User className="w-4 h-4 text-slate-400" />
                    <div>
                      <div className="font-semibold text-slate-900">{cust.name}</div>
                      <div className="text-[11px] text-slate-500 font-mono">{cust.code} • {cust.phone}</div>
                    </div>
                  </div>
                  <div className="text-right rtl:text-left text-[11px] font-mono text-slate-600">
                    ${formatAmount(cust.accountBalanceUSD, 'USD')}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
