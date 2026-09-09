import React from 'react';
import {
  LayoutDashboard,
  ArrowLeftRight,
  Send,
  Landmark,
  FileText,
  ShieldAlert,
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
  const { role, activeNav, setActiveNav, t, isRTL } = useApp();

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

  return (
    <aside
      className={`w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0 border-slate-800 ${
        isRTL ? 'border-l' : 'border-r'
      }`}
    >
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-between px-5 border-b border-slate-800 bg-slate-950/40">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 text-slate-950 font-black flex items-center justify-center text-sm shadow-md font-mono">
            S
          </div>
          <div>
            <div className="text-sm font-bold text-white tracking-tight leading-none flex items-center gap-1.5">
              <span>{t.appName}</span>
              <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 font-mono border border-emerald-800">
                PRO
              </span>
            </div>
            <div className="text-[10px] text-slate-400 font-mono mt-1">Sarai Shahzada v3.4</div>
          </div>
        </div>
      </div>

      {/* Nav List */}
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
                    onClick={() => setActiveNav(item.key)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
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
                        className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${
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

      {/* Bottom Profile Summary */}
      <div className="p-3 border-t border-slate-800 bg-slate-950/30">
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
    </aside>
  );
};
