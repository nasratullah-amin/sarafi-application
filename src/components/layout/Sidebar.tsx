import React from 'react';
import {
  LayoutDashboard,
  ArrowLeftRight,
  Send,
  Landmark,
  FileText,
  Users,
  Building2,
  TrendingUp,
  BookOpen,
  PieChart,
  Scale,
  ShieldCheck,
  Settings,
  Lock,
  ChevronRight,
  X,
} from 'lucide-react';
import { useApp, NavigationKey } from '../../context/AppContext';
import { UserRole } from '../../types/finance';

interface NavItem {
  key: NavigationKey;
  label: string;
  icon: React.ReactNode;
  allowedRoles: UserRole[];
  badge?: string;
  badgeType?: 'warning' | 'info' | 'neutral';
}

export const Sidebar: React.FC = () => {
  const { role, activeNav, setActiveNav, isMobileMenuOpen, setIsMobileMenuOpen, t, isRTL } = useApp();

  const navSections: { title: string; items: NavItem[] }[] = [
    {
      title: 'Overview',
      items: [
        {
          key: 'dashboard',
          label: t.navDashboard,
          icon: <LayoutDashboard className="w-4 h-4" />,
          allowedRoles: ['owner', 'manager', 'accountant', 'admin', 'cashier'],
        },
      ],
    },
    {
      title: t.navOperations,
      items: [
        {
          key: 'exchange',
          label: t.navExchange,
          icon: <ArrowLeftRight className="w-4 h-4" />,
          allowedRoles: ['cashier', 'manager', 'owner', 'admin'],
          badge: 'F2',
          badgeType: 'neutral',
        },
        {
          key: 'remittance',
          label: t.navRemittance,
          icon: <Send className="w-4 h-4" />,
          allowedRoles: ['cashier', 'manager', 'owner', 'admin'],
          badge: '1 Pending',
          badgeType: 'info',
        },
        {
          key: 'cashbox',
          label: t.navCashbox,
          icon: <Landmark className="w-4 h-4" />,
          allowedRoles: ['cashier', 'manager', 'owner', 'auditor', 'admin'],
          badge: '-$300',
          badgeType: 'warning',
        },
        {
          key: 'transactions',
          label: 'Transaction Ledger',
          icon: <FileText className="w-4 h-4" />,
          allowedRoles: ['cashier', 'manager', 'owner', 'accountant', 'auditor', 'admin'],
        },
      ],
    },
    {
      title: 'Entities & Counterparties',
      items: [
        {
          key: 'customers',
          label: t.navCustomers,
          icon: <Users className="w-4 h-4" />,
          allowedRoles: ['cashier', 'manager', 'owner', 'admin'],
        },
        {
          key: 'agents',
          label: t.navAgents,
          icon: <Building2 className="w-4 h-4" />,
          allowedRoles: ['manager', 'owner', 'accountant', 'admin'],
        },
        {
          key: 'rates',
          label: t.navRates,
          icon: <TrendingUp className="w-4 h-4" />,
          allowedRoles: ['cashier', 'manager', 'owner', 'accountant', 'admin'],
        },
      ],
    },
    {
      title: 'Financial Control',
      items: [
        {
          key: 'reconciliation',
          label: t.navReconciliation,
          icon: <Scale className="w-4 h-4" />,
          allowedRoles: ['manager', 'accountant', 'auditor', 'owner', 'admin'],
          badge: 'Review',
          badgeType: 'warning',
        },
        {
          key: 'accounting',
          label: t.navAccounting,
          icon: <BookOpen className="w-4 h-4" />,
          allowedRoles: ['accountant', 'owner', 'admin'],
        },
        {
          key: 'reports',
          label: t.navReports,
          icon: <PieChart className="w-4 h-4" />,
          allowedRoles: ['owner', 'manager', 'accountant', 'admin'],
        },
      ],
    },
    {
      title: 'Governance & Security',
      items: [
        {
          key: 'audit',
          label: t.navAudit,
          icon: <ShieldCheck className="w-4 h-4" />,
          allowedRoles: ['auditor', 'owner', 'admin'],
        },
        {
          key: 'admin',
          label: t.navAdministration,
          icon: <Settings className="w-4 h-4" />,
          allowedRoles: ['admin', 'owner'],
        },
        {
          key: 'security',
          label: t.navSecurity,
          icon: <Lock className="w-4 h-4" />,
          allowedRoles: ['admin', 'owner', 'manager', 'cashier', 'accountant', 'auditor'],
        },
      ],
    },
  ];

  const renderNavList = () => (
    <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
      {navSections.map(section => {
        const visibleItems = section.items.filter(item => item.allowedRoles.includes(role));
        if (visibleItems.length === 0) return null;

        return (
          <div key={section.title} className="space-y-1">
            <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {section.title}
            </div>
            {visibleItems.map(item => {
              const isActive = activeNav === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => {
                    setActiveNav(item.key);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full min-h-[44px] sm:min-h-0 flex items-center justify-between px-3 py-2.5 sm:py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-emerald-600 text-white font-semibold shadow-xs'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className={isActive ? 'text-white' : 'text-slate-400'}>{item.icon}</span>
                    <span className="truncate">{item.label}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded uppercase tracking-wider shrink-0 ${
                        item.badgeType === 'warning'
                          ? 'bg-rose-950 text-rose-300 border border-rose-800'
                          : item.badgeType === 'info'
                          ? 'bg-blue-950 text-blue-300 border border-blue-800'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        );
      })}
    </div>
  );

  const renderFooter = () => (
    <div className="p-3 border-t border-slate-800 bg-slate-950/30 shrink-0">
      <div className="flex items-center justify-between px-2 py-1.5 rounded-lg bg-slate-800/60 border border-slate-700/50 text-[11px]">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 animate-pulse" />
          <div className="truncate">
            <div className="text-white font-semibold truncate leading-tight capitalize">{role} Mode</div>
            <div className="text-slate-400 text-[10px] font-mono truncate">SSL Pinning Active</div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Aside */}
      <aside
        className={`hidden lg:flex w-64 bg-slate-900 text-slate-300 flex-col shrink-0 border-slate-800 ${
          isRTL ? 'border-l' : 'border-r'
        }`}
      >
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-800 bg-slate-950/40 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500 text-slate-950 font-black flex items-center justify-center text-sm shadow-md font-mono">
              K
            </div>
            <div>
              <div className="text-sm font-bold text-white tracking-tight leading-none">
                {t.appName}
              </div>
              <div className="text-[10px] text-slate-400 font-mono mt-1">Khan Sarafi Central</div>
            </div>
          </div>
        </div>

        {renderNavList()}
        {renderFooter()}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {isMobileMenuOpen && (
<<<<<<< HEAD
        <div className="fixed inset-0 z-50 lg:hidden flex justify-start">
=======
        <div className="fixed inset-0 z-50 lg:hidden flex">
>>>>>>> 19621d1 (updated5)
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Container */}
          <div
<<<<<<< HEAD
            className="relative w-72 max-w-[85vw] bg-slate-900 text-slate-300 flex flex-col z-10 shadow-2xl h-full border-slate-800 rtl:border-l ltr:border-r"
=======
            className={`relative w-72 max-w-[85vw] bg-slate-900 text-slate-300 flex flex-col z-10 shadow-2xl h-full border-slate-800 ${
              isRTL ? 'mr-auto border-l' : 'ml-0 border-r'
            }`}
>>>>>>> 19621d1 (updated5)
          >
            <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800 bg-slate-950/60 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500 text-slate-950 font-black flex items-center justify-center text-sm shadow-md font-mono">
                  K
                </div>
                <div>
                  <div className="text-sm font-bold text-white tracking-tight leading-none">
                    {t.appName}
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono mt-1">Khan Sarafi Central</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Close navigation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {renderNavList()}
            {renderFooter()}
          </div>
        </div>
      )}
    </>
  );
};
