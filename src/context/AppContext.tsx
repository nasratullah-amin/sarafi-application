import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserRole, Branch, SystemUser } from '../types/finance';
import { Language, translations, TranslationDict } from '../i18n/translations';
import { INITIAL_BRANCHES, INITIAL_USERS } from '../data/mockData';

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
  const [language, setLanguageState] = useState<Language>('en');
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('khan_sarafi_theme') : null;
    if (saved === 'dark' || saved === 'light') return saved;
    return 'light';
  });
  const [currentBranch, setCurrentBranch] = useState<Branch>(INITIAL_BRANCHES[0]);
  const [activeNav, setActiveNav] = useState<NavigationKey>('dashboard');
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  const isRTL = language === 'da' || language === 'ps';
  const t = translations[language];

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

  // Update currentUser based on role
  const currentUser = INITIAL_USERS.find(u => u.role === role) || INITIAL_USERS[0];

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    // Role-specific landing: Cashier lands on exchange, manager on dashboard or approvals
    if (newRole === 'cashier') {
      setActiveNav('exchange');
    } else if (newRole === 'accountant') {
      setActiveNav('accounting');
    } else if (newRole === 'auditor') {
      setActiveNav('audit');
    } else {
      setActiveNav('dashboard');
    }
    addToast({
      type: 'info',
      title: 'Active Role Switched',
      message: `Operating mode changed to ${newRole.toUpperCase()} profile.`,
    });
  };

  const setLanguage = (newLang: Language) => {
    setLanguageState(newLang);
    document.documentElement.dir = newLang === 'da' || newLang === 'ps' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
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
