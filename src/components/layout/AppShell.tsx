import React, { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { ToastContainer } from '../common/Toast';
import { CommandPalette } from '../search/CommandPalette';
import { NotificationDrawer } from '../notifications/NotificationDrawer';
import { useApp } from '../../context/AppContext';
import { Phone } from 'lucide-react';
import { Transaction } from '../../types/finance';

interface AppShellProps {
  children: ReactNode;
  onSelectTransaction?: (tx: Transaction) => void;
}

export const AppShell: React.FC<AppShellProps> = ({ children, onSelectTransaction }) => {
  const { t, currentBranch } = useApp();

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-100 text-slate-900 font-sans">
      {/* Role-Aware Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Topbar */}
        <Topbar />

        {/* Dynamic Workspace Container */}
        <main className="flex-1 overflow-y-auto p-2.5 sm:p-4 lg:p-6 bg-slate-50/75">
          <div className="max-w-7xl mx-auto w-full">{children}</div>
        </main>

        {/* Operational Status Bar */}
        <footer className="min-h-8 py-1 bg-slate-900 text-slate-400 border-t border-slate-800 px-2.5 sm:px-4 flex flex-wrap items-center justify-between gap-1.5 text-[10px] sm:text-[11px] font-mono shrink-0 select-none">
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-1 text-emerald-400 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>{t.online}</span>
            </div>
            <span className="text-slate-700">|</span>
            <div className="hidden sm:flex items-center gap-1 text-slate-300">
              <span className="text-slate-400">{t.branch}:</span>
              <span className="text-white font-medium">{currentBranch.name}</span>
            </div>
            <span className="hidden sm:inline text-slate-700">|</span>
            <div className="hidden md:flex items-center gap-1 text-slate-300">
              <span className="text-slate-400">{t.vaultReserves}:</span>
              <span className="text-white font-medium">${(currentBranch.cashHoldingsUSD).toLocaleString()}</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-slate-300">
            <span className="text-slate-400 hidden sm:inline">Developer:</span>
            <span className="text-emerald-400 font-semibold font-sans">Nasrat Khan</span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <a
              href="tel:+93771726772"
              className="flex items-center gap-1 text-slate-300 hover:text-emerald-300 transition-colors font-mono"
            >
              <Phone className="w-3 h-3 text-emerald-400" />
              <span>+93 77 172 6772</span>
            </a>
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
