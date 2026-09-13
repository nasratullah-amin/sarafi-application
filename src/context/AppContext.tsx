import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserRole, Branch, SystemUser } from '../types/finance';
import { Language, translations, TranslationDict, normalizeLanguage, isLanguageRTL } from '../i18n/translations';
import { INITIAL_BRANCHES, INITIAL_USERS } from '../data/mockData';
import { api } from '../services/api/apiClient';

export type NavigationKey = 
  | 'dashboard'
  | 'exchange'
  | 'remittance'
  | 'cashbox'
  | 'transactions'
  | 'reconciliation'
  | 'customers'
  | 'agents'
  | 'rates'
  | 'accounting'
  | 'reports'
  | 'audit'
  | 'admin'
  | 'security';

export type ThemeMode = 'light' | 'dark';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
}

interface AppContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  t: TranslationDict;
  isRTL: boolean;
  currentBranch: Branch;
  setCurrentBranch: (branch: Branch) => void;
  currentUser: SystemUser;
  activeNav: NavigationKey;
  setActiveNav: (nav: NavigationKey) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  isCommandPaletteOpen: boolean;
  setIsCommandPaletteOpen: (open: boolean) => void;
  isNotificationsOpen: boolean;
  setIsNotificationsOpen: (open: boolean) => void;
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;
  refreshKey: number;
  triggerRefresh: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [role, setRoleState] = useState<UserRole>('cashier');
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = typeof window !== 'undefined' ? (localStorage.getItem('khan_sarafi_language') as Language) : null;
    if (saved === 'en' || saved === 'fa-AF' || saved === 'ps-AF' || saved === 'da' || saved === 'ps') return saved;
    return 'en';
  });
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('khan_sarafi_theme') : null;
    if (saved === 'dark' || saved === 'light') return saved;
    return 'light';
  });
  const [currentBranch, setCurrentBranch] = useState<Branch>(INITIAL_BRANCHES[0]);
  const [activeNav, setActiveNavState] = useState<NavigationKey>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  const isRTL = isLanguageRTL(language);
  const normalizedLang = normalizeLanguage(language);
  const t = translations[language] || translations[normalizedLang] || translations.en;

  // Keep HTML attributes in sync with language & direction
  useEffect(() => {
    const rtl = isLanguageRTL(language);
    const norm = normalizeLanguage(language);
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    document.documentElement.lang = norm;
    try {
      localStorage.setItem('khan_sarafi_language', language);
    } catch {
      // ignore
    }
  }, [language]);

  // Synchronize theme with document root & local storage
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.setAttribute('data-theme', 'light');
    }
    try {
      localStorage.setItem('khan_sarafi_theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const currentUser = INITIAL_USERS.find(u => u.role === role) || INITIAL_USERS[0];

  // Sync API Client auth context whenever role, user, or branch changes
  useEffect(() => {
    api.setAuthContext({
      role,
      branchId: currentBranch.id,
      branchName: currentBranch.name,
      userId: currentUser.id,
      userName: currentUser.fullName,
    });
  }, [role, currentBranch, currentUser]);

  const setActiveNav = (nav: NavigationKey) => {
    setActiveNavState(nav);
    setIsMobileMenuOpen(false); // Close mobile drawer when route selected
  };

  const toggleTheme = () => {
    setThemeState(prev => {
      const next = prev === 'dark' ? 'light' : 'dark';
      addToast({
        type: 'info',
        title: next === 'dark' ? 'Pro Elite Dark Mode' : 'Clean Light Mode',
        message: next === 'dark' ? 'High-contrast obsidian financial terminal enabled.' : 'Daylight high-contrast banking interface enabled.',
      });
      return next;
    });
  };

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
  };

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    // Role-specific landing: Cashier lands on exchange, manager on dashboard or approvals
    if (newRole === 'cashier') {
      setActiveNavState('exchange');
    } else if (newRole === 'accountant') {
      setActiveNavState('accounting');
    } else if (newRole === 'auditor') {
      setActiveNavState('audit');
    } else {
      setActiveNavState('dashboard');
    }
    addToast({
      type: 'info',
      title: 'Active Role Switched',
      message: `Operating mode changed to ${newRole.toUpperCase()} profile.`,
    });
  };

  const setLanguage = (newLang: Language) => {
    setLanguageState(newLang);
  };

  const addToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts(prev => [...prev, { ...toast, id }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const triggerRefresh = () => {
    setRefreshKey(k => k + 1);
  };

  // Global keyboard shortcuts: Ctrl+K / Cmd+K for Command Palette, F2 for FX Exchange Terminal, F8 for Theme Toggle
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      } else if (e.key === 'F2') {
        e.preventDefault();
        setActiveNav('exchange');
      } else if (e.key === 'F8') {
        e.preventDefault();
        toggleTheme();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleTheme]);

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        language,
        setLanguage,
        theme,
        setTheme,
        toggleTheme,
        t,
        isRTL,
        currentBranch,
        setCurrentBranch,
        currentUser,
        activeNav,
        setActiveNav,
        isMobileMenuOpen,
        setIsMobileMenuOpen,
        isCommandPaletteOpen,
        setIsCommandPaletteOpen,
        isNotificationsOpen,
        setIsNotificationsOpen,
        toasts,
        addToast,
        removeToast,
        refreshKey,
        triggerRefresh,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextType {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
