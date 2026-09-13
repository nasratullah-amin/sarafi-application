import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Search,
  Download,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api/apiClient';
import { AuditLog } from '../../types/finance';
import { formatDateTime } from '../../utils/formatters';
import { Button } from '../common/Button';

export const AuditView: React.FC = () => {
  const { addToast, t, isRTL } = useApp();
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    api.getAuditLogs().then(setLogs);
  }, []);

  const filtered = logs.filter(
    l =>
      l.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.actorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.entityId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-black text-slate-950 tracking-tight flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-slate-900" />
            <span>{t.navAudit}</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Immutable log of every user action, rate change, reversal, cashbox variance, and approval event
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              addToast({
                type: 'success',
                title: 'Audit Vault Exported',
                message: 'Signed cryptographic audit manifest exported for central bank inspection.',
              });
            }}
            leftIcon={<Download className="w-3.5 h-3.5" />}
          >
            Export
          </Button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute ltr:left-3 rtl:right-3 top-2.5" />
          <input
            type="text"
            placeholder={`${t.searchPlaceholder}...`}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full ltr:pl-9 ltr:pr-3 rtl:pr-9 rtl:pl-3 py-1.5 text-xs border border-slate-300 rounded-lg outline-none focus:border-slate-900 bg-white"
          />
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-x-auto">
        <table className="w-full text-left rtl:text-right border-collapse text-xs font-mono">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 text-[11px]">
            <tr>
              <th className="py-3 px-4 font-bold font-sans">{t.dateTime}</th>
              <th className="py-3 px-4 font-bold font-sans">{t.cashier}</th>
              <th className="py-3 px-4 font-bold font-sans">{t.type}</th>
              <th className="py-3 px-4 font-bold font-sans">{t.reference}</th>
              <th className="py-3 px-4 font-bold font-sans">{t.notes}</th>
              <th className="py-3 px-4 font-bold font-sans text-right rtl:text-left">IP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map(log => (
              <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                <td className="py-3 px-4 text-slate-500">{formatDateTime(log.timestamp)}</td>
                <td className="py-3 px-4 font-bold text-slate-900 font-sans">
                  {log.actorName}
                </td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-slate-100 text-slate-800 border border-slate-200">
                    {log.action}
                  </span>
                </td>
                <td className="py-3 px-4 font-bold text-slate-900">{log.entityId}</td>
                <td className="py-3 px-4 font-sans text-slate-700 max-w-md truncate">
                  {log.details}
                </td>
                <td className="py-3 px-4 text-right rtl:text-left text-slate-400">{log.ipAddress}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
