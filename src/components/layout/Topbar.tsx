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
<<<<<<< HEAD
    <header className="h-14 sm:h-16 bg-white border-b border-slate-200 px-2.5 sm:px-5 flex items-center justify-between gap-1.5 sm:gap-4 shrink-0 z-10 shadow-2xs">
      {/* Left: Mobile Menu Toggle + Global Search */}
      <div className="flex items-center gap-1.5 sm:gap-3 flex-1 min-w-0 max-w-md">
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(true)}
          className="lg:hidden p-1.5 sm:p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
=======
    <header className="h-16 bg-white border-b border-slate-200 px-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-4 shrink-0 z-10 shadow-2xs">
      {/* Left: Mobile Menu Toggle + Global Search */}
      <div className="flex items-center gap-2 sm:gap-3 flex-1 max-w-md">
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(true)}
          className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
>>>>>>> 19621d1 (updated5)
          aria-label="Open Navigation Menu"
          title="Open Navigation Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => setIsCommandPaletteOpen(true)}
<<<<<<< HEAD
          className="w-full flex items-center justify-between px-2 sm:px-3 py-1.5 sm:py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-xs text-slate-500 transition-colors shadow-2xs cursor-pointer text-left truncate"
        >
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 shrink-0" />
            <span className="font-normal text-slate-500 truncate text-[11px] sm:text-xs">{t.searchPlaceholder}</span>
=======
          className="w-full flex items-center justify-between px-2.5 sm:px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-xs text-slate-500 transition-colors shadow-2xs cursor-pointer text-left"
        >
          <div className="flex items-center gap-2 min-w-0">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="font-normal text-slate-500 truncate">{t.searchPlaceholder}</span>
>>>>>>> 19621d1 (updated5)
          </div>
          <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono font-semibold text-slate-500 bg-white border border-slate-200 rounded shadow-2xs ml-1">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right Controls: Branch, Role switcher, Language, Notifications, Theme, Quick Action */}
      <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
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

        {/* Role Switcher */}
        <div className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg bg-slate-900 text-white text-xs shadow-xs shrink-0">
          <UserCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0 hidden xs:inline" />
          <div className="hidden lg:block text-[10px] uppercase font-bold text-slate-400 mr-1">Role:</div>
          <select
            value={role}
            onChange={e => setRole(e.target.value as UserRole)}
            className="bg-transparent border-none text-white font-bold outline-none cursor-pointer text-[11px] sm:text-xs uppercase tracking-wider"
          >
            <option value="cashier" className="text-slate-900 font-medium">Cashier</option>
            <option value="manager" className="text-slate-900 font-medium">Manager</option>
            <option value="owner" className="text-slate-900 font-medium">Owner</option>
            <option value="accountant" className="text-slate-900 font-medium">Accountant</option>
            <option value="auditor" className="text-slate-900 font-medium">Auditor</option>
            <option value="admin" className="text-slate-900 font-medium">Admin</option>
          </select>
        </div>

        {/* Language Selector (EN, Dari, Pashto) */}
        <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-[11px] sm:text-xs font-semibold shrink-0">
          <button
            onClick={() => setLanguage('en')}
            className={`px-1.5 sm:px-2 py-0.5 sm:py-1 rounded transition-colors ${
              language === 'en' ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setLanguage('da')}
            className={`px-1.5 sm:px-2 py-0.5 sm:py-1 rounded transition-colors ${
              language === 'da' ? 'bg-white text-slate-900 shadow-2xs font-bold font-serif' : 'text-slate-500 hover:text-slate-900 font-serif'
            }`}
          >
            دری
          </button>
          <button
            onClick={() => setLanguage('ps')}
            className={`px-1.5 sm:px-2 py-0.5 sm:py-1 rounded transition-colors ${
              language === 'ps' ? 'bg-white text-slate-900 shadow-2xs font-bold font-serif' : 'text-slate-500 hover:text-slate-900 font-serif'
            }`}
          >
            پښتو
          </button>
        </div>

        {/* Theme Mode Toggle (Responsive compact button on mobile) */}
        <button
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          title={theme === 'light' ? 'Switch to Pro Elite Dark Mode' : 'Switch to Clean Light Mode'}
          className="p-1.5 sm:p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
          aria-label="Toggle theme"
        >
          {theme === 'light' ? (
            <Sun className="w-4 h-4 text-amber-500" />
          ) : (
            <Moon className="w-4 h-4 text-emerald-400" />
          )}
        </button>

        {/* Notifications Trigger */}
        <button
          onClick={() => setIsNotificationsOpen(true)}
          className="relative p-1.5 sm:p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
          aria-label="Open notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5 w-2 h-2 rounded-full bg-rose-600 ring-2 ring-white" />
        </button>

        {/* Quick Launch Exchange Button (for Cashier & Operators) */}
        {(role === 'cashier' || role === 'manager' || role === 'admin') && (
          <button
            onClick={() => setActiveNav('exchange')}
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded-lg text-xs font-bold shadow-xs transition-colors cursor-pointer shrink-0"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>{t.navExchange}</span>
          </button>
        )}
      </div>
    </header>
  );
};
