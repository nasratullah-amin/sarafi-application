import React, { useState, useEffect, useMemo } from 'react';
import {
  FileText,
  Search,
  Download,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Eye,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api/apiClient';
import { Transaction } from '../../types/finance';
import { formatAmount, formatRate, formatDateTime } from '../../utils/formatters';
import { StatusBadge } from '../common/StatusBadge';
import { Button } from '../common/Button';
import { TransactionDetailDrawer } from './TransactionDetailDrawer';

export const TransactionsView: React.FC = () => {
  const { refreshKey, addToast, t, isRTL } = useApp();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // Filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [currencyFilter, setCurrencyFilter] = useState<string>('all');
  const [dateRangePreset, setDateRangePreset] = useState<'today' | '7d' | 'all'>('all');

  // Sorting
  const [sortField, setSortField] = useState<'createdAt' | 'sourceAmount' | 'reference'>('createdAt');
  const [sortAsc, setSortAsc] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  // Load transactions
  const loadData = () => {
    api.getTransactions().then(setTransactions);
  };

  useEffect(() => {
    loadData();
  }, [refreshKey]);

  // Filtering & Sorting pipeline
  const filteredAndSorted = useMemo(() => {
    return transactions
      .filter(tx => {
        // Text search
        if (searchQuery) {
          const q = searchQuery.toLowerCase();
          const matchRef = tx.reference.toLowerCase().includes(q);
          const matchCust = tx.customerName.toLowerCase().includes(q);
          const matchOp = tx.operatorName.toLowerCase().includes(q);
          if (!matchRef && !matchCust && !matchOp) return false;
        }

        // Status
        if (statusFilter !== 'all' && tx.status !== statusFilter) return false;

        // Type
        if (typeFilter !== 'all' && tx.type !== typeFilter) return false;

        // Currency
        if (currencyFilter !== 'all') {
          if (tx.sourceCurrency !== currencyFilter && tx.destinationCurrency !== currencyFilter) {
            return false;
          }
        }

        // Date Preset
        if (dateRangePreset === 'today') {
          const today = new Date().toISOString().split('T')[0];
          if (!tx.createdAt.startsWith(today)) return false;
        }

        return true;
      })
      .sort((a, b) => {
        let comp = 0;
        if (sortField === 'createdAt') {
          comp = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        } else if (sortField === 'sourceAmount') {
          comp = a.sourceAmount - b.sourceAmount;
        } else if (sortField === 'reference') {
          comp = a.reference.localeCompare(b.reference);
        }
        return sortAsc ? comp : -comp;
      });
  }, [transactions, searchQuery, statusFilter, typeFilter, currencyFilter, dateRangePreset, sortField, sortAsc]);

  // Paginated slice
  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / pageSize));
  const paginatedList = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredAndSorted.slice(start, start + pageSize);
  }, [filteredAndSorted, currentPage, pageSize]);

  const handleRowClick = (tx: Transaction) => {
    setSelectedTransaction(tx);
    setIsDetailOpen(true);
  };

  const handleToggleSort = (field: 'createdAt' | 'sourceAmount' | 'reference') => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const handleExportCsv = () => {
    if (filteredAndSorted.length === 0) {
      addToast({
        type: 'warning',
        title: t.noTransactionsFound,
        message: t.noTransactionsFound,
      });
      return;
    }

    const headers = ['Reference', 'Date', 'Type', 'Customer', 'Source Currency', 'Source Amount', 'Dest Currency', 'Dest Amount', 'Rate', 'Fee', 'Branch', 'Operator', 'Status'];
    const rows = filteredAndSorted.map(t => [
      t.reference,
      t.createdAt,
      t.type,
      `"${t.customerName}"`,
      t.sourceCurrency,
      t.sourceAmount,
      t.destinationCurrency,
      t.destinationAmount,
      t.rate,
      t.fee,
      `"${t.branchName}"`,
      `"${t.operatorName}"`,
      t.status,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `SarafiPro_Transactions_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    addToast({
      type: 'success',
      title: t.exportCsv,
      message: `${t.exportCsv} (${filteredAndSorted.length})`,
    });
  };

  return (
    <div className="space-y-4">
      {/* View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-black text-slate-950 tracking-tight flex items-center gap-2">
            <FileText className="w-5 h-5 text-slate-900" />
            <span>{t.transactionLedger}</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {t.generalLedger} • {t.exchangeTerminalF2} • {t.hawalaDesk}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportCsv}
            leftIcon={<Download className="w-3.5 h-3.5" />}
          >
            {t.exportCsv}
          </Button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-3.5 shadow-2xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {/* Search */}
          <div className="relative lg:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute ltr:left-3 rtl:right-3 top-2.5" />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={e => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full ltr:pl-9 ltr:pr-3 rtl:pr-9 rtl:pl-3 py-1.5 text-xs border border-slate-300 rounded-lg outline-none focus:border-slate-900 bg-white"
            />
          </div>

          {/* Status filter */}
          <div>
            <select
              value={statusFilter}
              onChange={e => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full py-1.5 px-2.5 text-xs font-medium border border-slate-300 rounded-lg outline-none bg-white text-slate-700"
            >
              <option value="all">{t.all} ({t.status})</option>
              <option value="completed">{t.statusCompleted}</option>
              <option value="reversed">{t.statusReversed}</option>
              <option value="pending_approval">{t.statusPending}</option>
            </select>
          </div>

          {/* Type filter */}
          <div>
            <select
              value={typeFilter}
              onChange={e => {
                setTypeFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full py-1.5 px-2.5 text-xs font-medium border border-slate-300 rounded-lg outline-none bg-white text-slate-700"
            >
              <option value="all">{t.all} ({t.type})</option>
              <option value="exchange">{t.exchange}</option>
              <option value="remittance_send">{t.hawalaSend}</option>
              <option value="remittance_payout">{t.hawalaPayout}</option>
              <option value="settlement">{t.settlement}</option>
            </select>
          </div>

          {/* Currency filter */}
          <div>
            <select
              value={currencyFilter}
              onChange={e => {
                setCurrencyFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full py-1.5 px-2.5 text-xs font-medium border border-slate-300 rounded-lg outline-none bg-white text-slate-700"
            >
              <option value="all">{t.all} ({t.currency})</option>
              <option value="USD">USD</option>
              <option value="AFN">AFN</option>
              <option value="EUR">EUR</option>
              <option value="AED">AED</option>
              <option value="PKR">PKR</option>
            </select>
          </div>
        </div>

        {/* Date presets & Quick counter */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1">{t.time}:</span>
            <button
              onClick={() => {
                setDateRangePreset('today');
                setCurrentPage(1);
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                dateRangePreset === 'today' ? 'bg-slate-900 text-white font-bold' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {t.timeRange1D}
            </button>
            <button
              onClick={() => {
                setDateRangePreset('all');
                setCurrentPage(1);
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                dateRangePreset === 'all' ? 'bg-slate-900 text-white font-bold' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {t.all}
            </button>
          </div>

          <div className="text-slate-500 font-mono text-[11px]">
            {filteredAndSorted.length} {t.recentTransactions}
          </div>
        </div>
      </div>

      {/* Enterprise Data Table (Desktop) */}
      <div className="hidden md:block bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <table className="w-full text-left rtl:text-right border-collapse text-xs">
          <thead className="bg-slate-50/80 border-b border-slate-200 text-slate-500 font-mono text-[11px]">
            <tr>
              <th
                onClick={() => handleToggleSort('reference')}
                className="py-3 px-4 font-bold cursor-pointer hover:text-slate-900"
              >
                <div className="flex items-center gap-1">
                  <span>{t.referenceNumber}</span>
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th
                onClick={() => handleToggleSort('createdAt')}
                className="py-3 px-4 font-bold cursor-pointer hover:text-slate-900"
              >
                <div className="flex items-center gap-1">
                  <span>{t.date}</span>
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="py-3 px-4 font-bold">{t.customer}</th>
              <th className="py-3 px-4 font-bold">{t.type}</th>
              <th
                onClick={() => handleToggleSort('sourceAmount')}
                className="py-3 px-4 font-bold text-right rtl:text-left cursor-pointer hover:text-slate-900"
              >
                <div className="flex items-center justify-end rtl:justify-start gap-1">
                  <span>{t.amount}</span>
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="py-3 px-4 font-bold text-right rtl:text-left">{t.disbursed}</th>
              <th className="py-3 px-4 font-bold text-right rtl:text-left">{t.rate}</th>
              <th className="py-3 px-4 font-bold text-center">{t.status}</th>
              <th className="py-3 px-4 font-bold text-right rtl:text-left">{t.cashier}</th>
              <th className="py-3 px-4 font-bold text-center">{t.viewAll}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono">
            {paginatedList.length === 0 ? (
              <tr>
                <td colSpan={10} className="py-12 text-center text-slate-400 font-sans text-xs">
                  {t.noTransactionsFound}
                </td>
              </tr>
            ) : (
              paginatedList.map(tx => (
                <tr
                  key={tx.id}
                  onClick={() => handleRowClick(tx)}
                  className="hover:bg-slate-50/80 cursor-pointer transition-colors group"
                >
                  <td className="py-3 px-4 font-bold text-slate-950 flex items-center gap-1.5">
                    <span>{tx.reference}</span>
                  </td>
                  <td className="py-3 px-4 text-slate-500 font-sans text-[11px]">
                    {formatDateTime(tx.createdAt)}
                  </td>
                  <td className="py-3 px-4 font-sans font-medium text-slate-900 max-w-[140px] truncate">
                    {tx.customerName}
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-sans">
                      {tx.type.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right rtl:text-left font-bold text-slate-900">
                    {formatAmount(tx.sourceAmount, tx.sourceCurrency)} {tx.sourceCurrency}
                  </td>
                  <td className="py-3 px-4 text-right rtl:text-left font-bold text-emerald-700">
                    {formatAmount(tx.destinationAmount, tx.destinationCurrency)} {tx.destinationCurrency}
                  </td>
                  <td className="py-3 px-4 text-right rtl:text-left text-slate-600">
                    {formatRate(tx.rate)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <StatusBadge status={tx.status} />
                  </td>
                  <td className="py-3 px-4 text-right rtl:text-left text-slate-500 font-sans text-[11px] truncate max-w-[100px]">
                    {tx.operatorName.split(' ')[0]}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button className="p-1 rounded text-slate-400 group-hover:text-slate-900 group-hover:bg-slate-200 transition-colors">
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination Bar */}
        <div className="px-4 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
          <div>
            {t.page} <span className="font-bold text-slate-900">{currentPage}</span> {t.of}{' '}
            <span className="font-bold text-slate-900">{totalPages}</span>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              leftIcon={<ChevronLeft className="w-3.5 h-3.5 rtl:rotate-180" />}
            >
              {t.previous}
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              rightIcon={<ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />}
            >
              {t.next}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Stacked Card View (Section 21 responsive rule) */}
      <div className="md:hidden space-y-2.5">
        {paginatedList.map(tx => (
          <div
            key={tx.id}
            onClick={() => handleRowClick(tx)}
            className="p-3.5 bg-white border border-slate-200 rounded-xl shadow-2xs space-y-2 cursor-pointer active:bg-slate-50"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono font-bold text-slate-900">{tx.reference}</span>
              <StatusBadge status={tx.status} />
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600 font-medium">{tx.customerName}</span>
              <span className="text-slate-400 font-mono text-[10px]">{formatDateTime(tx.createdAt)}</span>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 font-mono text-xs">
              <div>
                <span className="text-[9px] text-slate-400 block uppercase">{t.source}</span>
                <span className="font-bold text-slate-900">
                  {formatAmount(tx.sourceAmount, tx.sourceCurrency)} {tx.sourceCurrency}
                </span>
              </div>
              <div className="text-right rtl:text-left">
                <span className="text-[9px] text-slate-400 block uppercase">{t.destination}</span>
                <span className="font-bold text-emerald-700">
                  {formatAmount(tx.destinationAmount, tx.destinationCurrency)} {tx.destinationCurrency}
                </span>
              </div>
            </div>
          </div>
        ))}

        {/* Mobile Pagination */}
        <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200 text-xs">
          <span>{currentPage} / {totalPages}</span>
          <div className="flex gap-2">
            <button
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              className="px-3 py-1 bg-slate-100 rounded disabled:opacity-50"
            >
              {t.previous}
            </button>
            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              className="px-3 py-1 bg-slate-100 rounded disabled:opacity-50"
            >
              {t.next}
            </button>
          </div>
        </div>
      </div>

      {/* Transaction Detail Slide-Over */}
      <TransactionDetailDrawer
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        transaction={selectedTransaction}
        onTransactionUpdated={loadData}
      />
    </div>
  );
};
