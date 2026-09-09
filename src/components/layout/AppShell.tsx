import React, { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { ToastContainer } from '../common/Toast';
import { CommandPalette } from '../search/CommandPalette';
import { NotificationDrawer } from '../notifications/NotificationDrawer';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Activity, Wifi, Clock, ArrowUpDown } from 'lucide-react';
import { Transaction } from '../../types/finance';

interface AppShellProps {
  children: ReactNode;
  onSelectTransaction?: (tx: Transaction) => void;
}

export const AppShell: React.FC<AppShellProps> = ({ children, onSelectTransaction }) => {
  const { isRTL, t, currentBranch, currentUser } = useApp();

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-100 text-slate-900 font-sans">
      {/* Role-Aware Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Topbar */}
        <Topbar />

        {/* Dynamic Workspace Container */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-50/75">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>

        {/* Operational Status Bar */}
        <footer className="h-8 bg-slate-900 text-slate-400 border-t border-slate-800 px-4 flex items-center justify-between text-[11px] font-mono shrink-0 select-none">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>{t.online}</span>
            </div>
            <span className="text-slate-700">|</span>
            <div className="hidden sm:flex items-center gap-1 text-slate-300">
              <span className="text-slate-400">Branch:</span>
              <span className="text-white font-medium">{currentBranch.name}</span>
            </div>
            <span className="hidden sm:inline text-slate-700">|</span>
            <div className="hidden md:flex items-center gap-1 text-slate-300">
              <span className="text-slate-400">Vault Hold:</span>
              <span className="text-white font-medium">${(currentBranch.cashHoldingsUSD).toLocaleString()}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden lg:inline text-slate-400">Shortcuts: F2 (Exchange) • ⌘K (Search) • ESC (Close)</span>
            <span className="text-slate-700 hidden lg:inline">|</span>
            <div className="flex items-center gap-1 text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Audit Hash Logged</span>
            </div>
          </div>
        </footer>
      </div>

      {/* Global Overlays */}
      <CommandPalette onSelectTransaction={onSelectTransaction} />
      <NotificationDrawer />
      <ToastContainer />
    </div>
  );
};
