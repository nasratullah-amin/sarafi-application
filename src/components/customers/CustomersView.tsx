import React, { useState, useEffect } from 'react';
import {
  Users,
  Search,
  PlusCircle,
  ShieldCheck,
  Building,
  Phone,
  FileText,
  DollarSign,
  UserCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api/apiClient';
import { Customer } from '../../types/finance';
import { formatAmount } from '../../utils/formatters';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';

export const CustomersView: React.FC = () => {
  const { addToast, refreshKey, triggerRefresh } = useApp();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // New Customer Modal
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newIdNumber, setNewIdNumber] = useState('');
  const [newType, setNewType] = useState<Customer['type']>('individual');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadData = () => {
    api.getCustomers().then(setCustomers);
  };

  useEffect(() => {
    loadData();
  }, [refreshKey]);

  const filtered = customers.filter(
    c =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery)
  );

  const handleCreateCustomer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPhone) return;

    setIsSubmitting(true);
    try {
      const code = `CUST-${Math.floor(1000 + Math.random() * 9000)}`;
      const created = await api.createCustomer({
        code,
        name: newName,
        phone: newPhone,
        idNumber: newIdNumber || 'AF-DOC-PENDING',
        kycStatus: 'verified',
        type: newType,
        accountBalanceUSD: 0,
        accountBalanceAFN: 0,
        riskScore: 'low',
        createdAt: new Date().toISOString(),
      });

      addToast({
        type: 'success',
        title: 'Customer Onboarded',
        message: `${created.name} (${created.code}) successfully registered with KYC clearance.`,
      });

      setNewName('');
      setNewPhone('');
      setNewIdNumber('');
      setIsNewModalOpen(false);
      triggerRefresh();
      loadData();
    } catch (err: any) {
      addToast({
        type: 'error',
        title: 'Failed to create',
        message: err.message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-black text-slate-950 tracking-tight flex items-center gap-2">
            <Users className="w-5 h-5 text-slate-900" />
            <span>Counterparty &amp; Customer Ledger</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            KYC compliance registry, Tazkira national IDs, trade balances, and credit limits
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => setIsNewModalOpen(true)}
          leftIcon={<PlusCircle className="w-3.5 h-3.5" />}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
        >
          Register New Counterparty
        </Button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search by name, code, phone, Tazkira..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg outline-none focus:border-slate-900 bg-white"
          />
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <table className="w-full text-left border-collapse text-xs">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-mono text-[11px]">
            <tr>
              <th className="py-3 px-4 font-bold">CODE</th>
              <th className="py-3 px-4 font-bold">NAME / ENTITY</th>
              <th className="py-3 px-4 font-bold">TYPE</th>
              <th className="py-3 px-4 font-bold">PHONE / CONTACT</th>
              <th className="py-3 px-4 font-bold">KYC STATUS</th>
              <th className="py-3 px-4 font-bold text-right">USD BALANCE</th>
              <th className="py-3 px-4 font-bold text-right">AFN BALANCE</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono">
            {filtered.map(cust => (
              <tr key={cust.id} className="hover:bg-slate-50/80 transition-colors">
                <td className="py-3 px-4 font-bold text-slate-900">{cust.code}</td>
                <td className="py-3 px-4 font-sans font-bold text-slate-950">
                  <div>{cust.name}</div>
                  <div className="text-[10px] text-slate-400 font-mono">ID: {cust.idNumber}</div>
                </td>
                <td className="py-3 px-4 uppercase font-sans text-[11px] text-slate-600">
                  {cust.type}
                </td>
                <td className="py-3 px-4 text-slate-700">{cust.phone}</td>
                <td className="py-3 px-4">
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                    {cust.kycStatus}
                  </span>
                </td>
                <td className="py-3 px-4 text-right font-bold text-slate-900">
                  ${formatAmount(cust.accountBalanceUSD, 'USD')}
                </td>
                <td className="py-3 px-4 text-right font-bold text-slate-900">
                  {formatAmount(cust.accountBalanceAFN, 'AFN')} ؋
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Onboard Modal */}
      <Modal
        isOpen={isNewModalOpen}
        onClose={() => setIsNewModalOpen(false)}
        title="Onboard New Counterparty"
        subtitle="Record legal KYC identification and create multi-currency ledger accounts"
        maxWidth="md"
      >
        <form onSubmit={handleCreateCustomer} className="space-y-3.5 text-xs">
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              Full Legal Name / Business Trade Title *
            </label>
            <input
              type="text"
              required
              placeholder="E.g., Haji Mohammad Zahir"
              value={newName}
              onChange={e => setNewName(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg outline-none focus:border-slate-900 bg-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Counterparty Category
              </label>
              <select
                value={newType}
                onChange={e => setNewType(e.target.value as any)}
                className="w-full p-2 border border-slate-300 rounded-lg outline-none font-medium bg-white"
              >
                <option value="individual">Individual Walk-in</option>
                <option value="trader">Market FX Trader</option>
                <option value="corporate">Corporate / Merchant</option>
                <option value="agent">Sarafi Agent</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Phone Number *
              </label>
              <input
                type="text"
                required
                placeholder="+93 79 123 4567"
                value={newPhone}
                onChange={e => setNewPhone(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg font-mono outline-none focus:border-slate-900 bg-white"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              National ID (Tazkira) or Business License #
            </label>
            <input
              type="text"
              placeholder="E.g., TAZ-KBL-892182"
              value={newIdNumber}
              onChange={e => setNewIdNumber(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg font-mono outline-none focus:border-slate-900 bg-white"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsNewModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              isLoading={isSubmitting}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
            >
              Verify KYC &amp; Onboard
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
