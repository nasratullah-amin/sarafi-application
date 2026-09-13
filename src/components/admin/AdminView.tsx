import React from 'react';
import { Settings, Check } from 'lucide-react';
import { INITIAL_USERS } from '../../data/mockData';
import { useApp } from '../../context/AppContext';

export const AdminView: React.FC = () => {
  const { t, isRTL } = useApp();

  const permissionsMatrix = [
    { name: 'Create Exchange Voucher (OTC)', cashier: true, manager: true, owner: true, accountant: false, auditor: false, admin: true },
    { name: 'Issue Hawala Remittance', cashier: true, manager: true, owner: true, accountant: false, auditor: false, admin: true },
    { name: 'Approve High-Value (> $5K) Hawala', cashier: false, manager: true, owner: true, accountant: false, auditor: false, admin: true },
    { name: 'Execute Authoritative Transaction Reversal', cashier: false, manager: true, owner: true, accountant: false, auditor: false, admin: true },
    { name: 'Edit & Broadcast Market Exchange Rates', cashier: false, manager: true, owner: true, accountant: false, auditor: false, admin: true },
    { name: 'Conduct Physical Cashbox Audit', cashier: true, manager: true, owner: true, accountant: true, auditor: true, admin: true },
    { name: 'Sign-off Reconciliation Variances', cashier: false, manager: true, owner: true, accountant: true, auditor: false, admin: true },
    { name: 'Post Journal Adjustments to General Ledger', cashier: false, manager: false, owner: true, accountant: true, auditor: false, admin: true },
    { name: 'View Unredacted Audit & Sanctions Logs', cashier: false, manager: false, owner: true, accountant: false, auditor: true, admin: true },
    { name: 'Configure Security & Branch Vaults', cashier: false, manager: false, owner: true, accountant: false, auditor: false, admin: true },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-black text-slate-950 tracking-tight flex items-center gap-2">
            <Settings className="w-5 h-5 text-slate-900" />
            <span>{t.navAdmin}</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Operational segregation of duties, staff credentials, and permission hierarchy
          </p>
        </div>
      </div>

      {/* Staff Directory */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
            {t.role} &amp; {t.securityLogs}
          </h3>
          <span className="text-xs text-slate-500 font-mono">{INITIAL_USERS.length} {t.role}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right border-collapse text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-mono text-[11px]">
              <tr>
                <th className="py-2.5 px-4 font-bold">{t.cashier}</th>
                <th className="py-2.5 px-4 font-bold">{t.customer}</th>
                <th className="py-2.5 px-4 font-bold">{t.role}</th>
                <th className="py-2.5 px-4 font-bold">{t.branch}</th>
                <th className="py-2.5 px-4 font-bold text-right rtl:text-left">{t.status}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {INITIAL_USERS.map(u => (
                <tr key={u.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-sans font-bold text-slate-950">{u.fullName}</td>
                  <td className="py-3 px-4 text-slate-600">{u.username}</td>
                  <td className="py-3 px-4">
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-900 text-white">
                      {u.role}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-sans text-slate-700">{u.branchId.toUpperCase()}</td>
                  <td className="py-3 px-4 text-right rtl:text-left">
                    <span className="text-emerald-700 font-bold text-[11px] flex items-center justify-end rtl:justify-start gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      {t.statusCompleted}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Role-Based Permissions Matrix (Section 23 requirement) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-100 bg-slate-50">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
            {t.role} • {t.securityLogs}
          </h3>
          <p className="text-[11px] text-slate-500">{t.complianceOfficer}</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right border-collapse text-xs">
            <thead className="bg-slate-50/80 border-b border-slate-200 text-slate-500 font-mono text-[10px]">
              <tr>
                <th className="py-2.5 px-4 font-bold font-sans">{t.type}</th>
                <th className="py-2.5 px-2 text-center font-bold uppercase">{t.roleCashier}</th>
                <th className="py-2.5 px-2 text-center font-bold uppercase">{t.roleManager}</th>
                <th className="py-2.5 px-2 text-center font-bold uppercase">{t.roleOwner}</th>
                <th className="py-2.5 px-2 text-center font-bold uppercase">{t.roleAccountant}</th>
                <th className="py-2.5 px-2 text-center font-bold uppercase">{t.roleAuditor}</th>
                <th className="py-2.5 px-2 text-center font-bold uppercase">{t.roleAdmin}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {permissionsMatrix.map((perm, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="py-2.5 px-4 font-medium text-slate-800 text-xs">{perm.name}</td>
                  <td className="py-2.5 px-2 text-center">{perm.cashier ? <Check className="w-4 h-4 text-emerald-600 mx-auto" /> : <span className="text-slate-300">—</span>}</td>
                  <td className="py-2.5 px-2 text-center">{perm.manager ? <Check className="w-4 h-4 text-emerald-600 mx-auto" /> : <span className="text-slate-300">—</span>}</td>
                  <td className="py-2.5 px-2 text-center">{perm.owner ? <Check className="w-4 h-4 text-emerald-600 mx-auto" /> : <span className="text-slate-300">—</span>}</td>
                  <td className="py-2.5 px-2 text-center">{perm.accountant ? <Check className="w-4 h-4 text-emerald-600 mx-auto" /> : <span className="text-slate-300">—</span>}</td>
                  <td className="py-2.5 px-2 text-center">{perm.auditor ? <Check className="w-4 h-4 text-emerald-600 mx-auto" /> : <span className="text-slate-300">—</span>}</td>
                  <td className="py-2.5 px-2 text-center">{perm.admin ? <Check className="w-4 h-4 text-emerald-600 mx-auto" /> : <span className="text-slate-300">—</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
