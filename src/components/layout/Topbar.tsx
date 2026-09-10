import React from 'react';
import {
  Search,
  Bell,
  Building,
  UserCheck,
  PlusCircle,
  Sun,
  Moon,
  Menu,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { INITIAL_BRANCHES } from '../../data/mockData';
import { UserRole } from '../../types/finance';

export const Topbar: React.FC = () => {
  const {
    role,
    setRole,
    language,
    setLanguage,
    theme,
    setTheme,
    t,
    currentBranch,
    setCurrentBranch,
    setIsMobileMenuOpen,
    setIsCommandPaletteOpen,
    setIsNotificationsOpen,
    setActiveNav,
  } = useApp();

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-4 shrink-0 z-10 shadow-2xs">
      {/* Left: Mobile Menu Toggle + Global Search */}
      <div className="flex items-center gap-2 sm:gap-3 flex-1 max-w-md">
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(true)}
          className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
          aria-label="Open Navigation Menu"
          title="Open Navigation Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => setIsCommandPaletteOpen(true)}
          className="w-full flex items-center justify-between px-2.5 sm:px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-xs text-slate-500 transition-colors shadow-2xs cursor-pointer text-left"
        >
          <div className="flex items-center gap-2 min-w-0">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="font-normal text-slate-500 truncate">{t.searchPlaceholder}</span>
          </div>
          <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono font-semibold text-slate-500 bg-white border border-slate-200 rounded shadow-2xs">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right Controls: Branch, Role switcher, Language, Notifications, Quick Action */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Branch Selector */}
        <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs">
          <Building className="w-3.5 h-3.5 text-slate-500" />
          <select
            value={currentBranch.id}
            onChange={e => {
              const b = INITIAL_BRANCHES.find(item => item.id === e.target.value);
              if (b) setCurrentBranch(b);
            }}
            className="bg-transparent border-none text-slate-800 font-semibold outline-none cursor-pointer text-xs"
          >
            {INITIAL_BRANCHES.map(b => (
              <option key={b.id} value={b.id}>
                {b.name} ({b.city})
              </option>
            ))}
          </select>
        </div>

        {/* Role Switcher (Crucial for testing all 6 role workflows!) */}
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 text-white text-xs shadow-xs">
          <UserCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <div className="hidden lg:block text-[10px] uppercase font-bold text-slate-400 mr-1">Role:</div>
          <select
            value={role}
            onChange={e => setRole(e.target.value as UserRole)}
            className="bg-transparent border-none text-white font-bold outline-none cursor-pointer text-xs uppercase tracking-wider"
          >
            <option value="cashier" className="text-slate-900 font-medium">Cashier</option>
            <option value="manager" className="text-slate-900 font-medium">Branch Manager</option>
            <option value="owner" className="text-slate-900 font-medium">Owner</option>
            <option value="accountant" className="text-slate-900 font-medium">Accountant</option>
            <option value="auditor" className="text-slate-900 font-medium">Auditor</option>
            <option value="admin" className="text-slate-900 font-medium">Admin</option>
          </select>
        </div>

        {/* Language Selector (EN, Dari, Pashto) */}
        <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold">
          <button
            onClick={() => setLanguage('en')}
            className={`px-2 py-1 rounded transition-colors ${
              language === 'en' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setLanguage('da')}
            className={`px-2 py-1 rounded transition-colors ${
              language === 'da' ? 'bg-white text-slate-900 shadow-2xs font-serif' : 'text-slate-500 hover:text-slate-900 font-serif'
            }`}
          >
            دری
          </button>
          <button
            onClick={() => setLanguage('ps')}
            className={`px-2 py-1 rounded transition-colors ${
              language === 'ps' ? 'bg-white text-slate-900 shadow-2xs font-serif' : 'text-slate-500 hover:text-slate-900 font-serif'
            }`}
          >
            پښتو
          </button>
        </div>

        {/* Theme Mode Toggle (Clean Light vs Pro Elite Dark) */}
        <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold">
          <button
            onClick={() => setTheme('light')}
            title="Clean Light Mode"
            className={`flex items-center gap-1 px-2 py-1 rounded transition-all cursor-pointer ${
              theme === 'light'
                ? 'bg-white text-amber-600 shadow-2xs font-bold'
                : 'text-slate-400 hover:text-slate-700'
            }`}
            aria-label="Clean Light Mode"
          >
            <Sun className="w-3.5 h-3.5" />
            <span className="hidden xl:inline text-[11px]">{t.themeLight || 'Light'}</span>
          </button>
          <button
            onClick={() => setTheme('dark')}
            title="Pro Elite Dark Mode (F8)"
            className={`flex items-center gap-1.5 px-2 py-1 rounded transition-all cursor-pointer ${
              theme === 'dark'
                ? 'bg-slate-900 text-emerald-400 shadow-2xs font-bold'
                : 'text-slate-400 hover:text-slate-700'
            }`}
            aria-label="Pro Elite Dark Mode"
          >
            <Moon className="w-3.5 h-3.5" />
            <span className="hidden xl:inline text-[11px]">{t.themeDark || 'Pro Elite'}</span>
          </button>
        </div>

        {/* Notifications Trigger */}
        <button
          onClick={() => setIsNotificationsOpen(true)}
          className="relative p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Open notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-600 ring-2 ring-white" />
        </button>

        {/* Quick Launch Exchange Button (for Cashier & Operators) */}
        {(role === 'cashier' || role === 'manager' || role === 'admin') && (
          <button
            onClick={() => setActiveNav('exchange')}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded-lg text-xs font-bold shadow-xs transition-colors cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>{t.navExchange}</span>
          </button>
        )}
      </div>
    </header>
  );
};
