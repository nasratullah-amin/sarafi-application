import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  DollarSign,
  TrendingUp,
  Download,
  Filter,
  FileSpreadsheet,
  CheckCircle2,
  PieChart,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api/apiClient';
import { LedgerEntry } from '../../types/finance';
import { formatAmount, formatDateTime } from '../../utils/formatters';
import { Button } from '../common/Button';

export const AccountingView: React.FC = () => {
  const { addToast } = useApp();
  const [ledgerEntries, setLedgerEntries] = useState<LedgerEntry[]>([]);
  const [activeTab, setActiveTab] = useState<'gl' | 'pnl' | 'coa'>('gl');

  useEffect(() => {
    api.getLedgerEntries().then(setLedgerEntries);
  }, []);

  const totalDebitsUSD = ledgerEntries
    .filter(e => e.currency === 'USD')
    .reduce((acc, e) => acc + e.debit, 0);

  const totalCreditsUSD = ledgerEntries
    .filter(e => e.currency === 'USD')
    .reduce((acc, e) => acc + e.credit, 0);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-black text-slate-950 tracking-tight flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-slate-900" />
            <span>General Ledger &amp; Financial Control</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Double-entry journal postings, Chart of Accounts, trial balance, and operating P&amp;L
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              addToast({
                type: 'success',
                title: 'Export Generated',
                message: 'General Ledger exported to spreadsheet format.',
              });
            }}
            leftIcon={<Download className="w-3.5 h-3.5" />}
          >
            Export Trial Balance
          </Button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 bg-white p-1.5 rounded-xl border border-slate-200 shadow-2xs w-fit">
        <button
          onClick={() => setActiveTab('gl')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
            activeTab === 'gl' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          General Ledger Entries
        </button>
        <button
          onClick={() => setActiveTab('pnl')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
            activeTab === 'pnl' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Income Statement (P&amp;L)
        </button>
        <button
          onClick={() => setActiveTab('coa')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
            activeTab === 'coa' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Chart of Accounts
        </button>
      </div>

      {/* General Ledger Tab */}
      {activeTab === 'gl' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
            <table className="w-full text-left border-collapse text-xs font-mono">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 text-[11px]">
                <tr>
                  <th className="py-3 px-4 font-bold font-sans">POSTING DATE</th>
                  <th className="py-3 px-4 font-bold font-sans">JOURNAL REF</th>
                  <th className="py-3 px-4 font-bold font-sans">ACCOUNT CODE &amp; TITLE</th>
                  <th className="py-3 px-4 font-bold font-sans">DESCRIPTION</th>
                  <th className="py-3 px-4 font-bold text-right font-sans">DEBIT</th>
                  <th className="py-3 px-4 font-bold text-right font-sans">CREDIT</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ledgerEntries.map(entry => (
                  <tr key={entry.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 text-slate-500">{formatDateTime(entry.createdAt)}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">{entry.reference}</td>
                    <td className="py-3 px-4">
                      <span className="font-bold text-slate-900">{entry.accountCode}</span>
                      <span className="text-slate-400 mx-1.5">•</span>
                      <span className="font-sans text-slate-700">{entry.accountName}</span>
                    </td>
                    <td className="py-3 px-4 font-sans text-slate-600 truncate max-w-xs">{entry.description}</td>
                    <td className="py-3 px-4 text-right font-bold text-slate-900">
                      {entry.debit > 0 ? `${formatAmount(entry.debit, entry.currency)} ${entry.currency}` : '—'}
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-slate-900">
                      {entry.credit > 0 ? `${formatAmount(entry.credit, entry.currency)} ${entry.currency}` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* P&L Tab */}
      {activeTab === 'pnl' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4">
            <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wider pb-2 border-b border-slate-100">
              Operating Revenue (Month-to-Date)
            </h3>
            <div className="space-y-3 font-mono text-xs">
              <div className="flex justify-between items-center">
                <span className="font-sans text-slate-600">Foreign Currency Trade Margin (FX Gains):</span>
                <span className="font-bold text-slate-900">$48,290.00</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-sans text-slate-600">Hawala Remittance Transfer Fees:</span>
                <span className="font-bold text-slate-900">$18,450.00</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-sans text-slate-600">Corridor Agent Commission Share:</span>
                <span className="font-bold text-slate-900">$5,820.00</span>
              </div>
              <div className="pt-3 border-t border-slate-200 flex justify-between items-center text-sm">
                <span className="font-bold font-sans text-slate-900">Total Operating Gross Margin:</span>
                <span className="font-black text-emerald-700">$72,560.00</span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4">
            <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wider pb-2 border-b border-slate-100">
              Operating Expenses &amp; Net Income
            </h3>
            <div className="space-y-3 font-mono text-xs">
              <div className="flex justify-between items-center">
                <span className="font-sans text-slate-600">Sarai Shahzada Vault &amp; Security Services:</span>
                <span className="font-bold text-slate-900">$4,500.00</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-sans text-slate-600">Staff Compensation (Tellers &amp; Compliance):</span>
                <span className="font-bold text-slate-900">$12,800.00</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-sans text-slate-600">Cash Shortage Adjustments (Write-offs):</span>
                <span className="font-bold text-slate-900">$300.00</span>
              </div>
              <div className="pt-3 border-t border-slate-200 flex justify-between items-center text-sm">
                <span className="font-bold font-sans text-slate-900">Net Operating Profit:</span>
                <span className="font-black text-emerald-700">$54,960.00</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Chart of Accounts Tab */}
      {activeTab === 'coa' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-mono text-[11px]">
              <tr>
                <th className="py-3 px-4 font-bold">CODE</th>
                <th className="py-3 px-4 font-bold">ACCOUNT TITLE</th>
                <th className="py-3 px-4 font-bold">CATEGORY</th>
                <th className="py-3 px-4 font-bold">NORMAL BALANCE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              <tr>
                <td className="py-3 px-4 font-bold text-slate-900">1010-USD</td>
                <td className="py-3 px-4 font-sans font-bold text-slate-900">Cash in Vault (USD)</td>
                <td className="py-3 px-4 uppercase font-sans text-slate-600">Current Asset</td>
                <td className="py-3 px-4 text-emerald-700 font-bold">Debit</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-slate-900">1020-AFN</td>
                <td className="py-3 px-4 font-sans font-bold text-slate-900">Cash in Vault (AFN)</td>
                <td className="py-3 px-4 uppercase font-sans text-slate-600">Current Asset</td>
                <td className="py-3 px-4 text-emerald-700 font-bold">Debit</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-slate-900">1100</td>
                <td className="py-3 px-4 font-sans font-bold text-slate-900">Due from Clearing Agents</td>
                <td className="py-3 px-4 uppercase font-sans text-slate-600">Current Asset</td>
                <td className="py-3 px-4 text-emerald-700 font-bold">Debit</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-slate-900">2100</td>
                <td className="py-3 px-4 font-sans font-bold text-slate-900">Due to Remittance Beneficiaries</td>
                <td className="py-3 px-4 uppercase font-sans text-slate-600">Current Liability</td>
                <td className="py-3 px-4 text-blue-700 font-bold">Credit</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-slate-900">4010</td>
                <td className="py-3 px-4 font-sans font-bold text-slate-900">Foreign Exchange Gain / Margin</td>
                <td className="py-3 px-4 uppercase font-sans text-slate-600">Operating Revenue</td>
                <td className="py-3 px-4 text-blue-700 font-bold">Credit</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-slate-900">4020</td>
                <td className="py-3 px-4 font-sans font-bold text-slate-900">Remittance Commission Revenue</td>
                <td className="py-3 px-4 uppercase font-sans text-slate-600">Operating Revenue</td>
                <td className="py-3 px-4 text-blue-700 font-bold">Credit</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-slate-900">5040</td>
                <td className="py-3 px-4 font-sans font-bold text-slate-900">Cash Shortage / Overage</td>
                <td className="py-3 px-4 uppercase font-sans text-slate-600">Expense / Contra</td>
                <td className="py-3 px-4 text-emerald-700 font-bold">Debit</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
