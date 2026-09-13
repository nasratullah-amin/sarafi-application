import React, { useState, useEffect } from 'react';
import { CheckCheck, Filter, AlertTriangle, ShieldCheck, DollarSign, ArrowRightLeft } from 'lucide-react';
import { Drawer } from '../common/Drawer';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api/apiClient';
import { SystemNotification } from '../../types/finance';

export const NotificationDrawer: React.FC = () => {
  const { isNotificationsOpen, setIsNotificationsOpen, setActiveNav, t, isRTL } = useApp();
  const [notifications, setNotifications] = useState<SystemNotification[]>([]);
  const [filterCategory, setFilterCategory] = useState<string>('all');

  useEffect(() => {
    if (isNotificationsOpen) {
      api.getNotifications().then(setNotifications);
    }
  }, [isNotificationsOpen]);

  const handleMarkAllRead = () => {
    notifications.forEach(n => api.markNotificationAsRead(n.id));
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleNotificationClick = (n: SystemNotification) => {
    api.markNotificationAsRead(n.id);
    setNotifications(prev => prev.map(item => (item.id === n.id ? { ...item, read: true } : item)));
    setIsNotificationsOpen(false);

    if (n.category === 'cash') {
      setActiveNav('cashbox');
    } else if (n.category === 'approval') {
      setActiveNav('remittance');
    } else if (n.category === 'settlement') {
      setActiveNav('agents');
    } else {
      setActiveNav('dashboard');
    }
  };

  const filtered = notifications.filter(n => (filterCategory === 'all' ? true : n.category === filterCategory));

  const getCategoryIcon = (category: SystemNotification['category']) => {
    switch (category) {
      case 'cash':
        return <AlertTriangle className="w-4 h-4 text-rose-600" />;
      case 'approval':
        return <ShieldCheck className="w-4 h-4 text-amber-600" />;
      case 'settlement':
        return <ArrowRightLeft className="w-4 h-4 text-blue-600" />;
      default:
        return <DollarSign className="w-4 h-4 text-slate-600" />;
    }
  };

  return (
    <Drawer
      isOpen={isNotificationsOpen}
      onClose={() => setIsNotificationsOpen(false)}
      title={t.notifications}
      subtitle={`${t.approvals} • ${t.discrepancies} • ${t.securityLogs}`}
      width="md"
    >
      <div className="space-y-4">
        {/* Actions & Filters */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={filterCategory}
              onChange={e => setFilterCategory(e.target.value)}
              className="text-xs font-semibold bg-slate-100 border-0 rounded px-2 py-1 text-slate-700 outline-none"
            >
              <option value="all">{t.all}</option>
              <option value="cash">{t.cashbox}</option>
              <option value="approval">{t.approvals}</option>
              <option value="settlement">{t.settlement}</option>
              <option value="system">{t.marketRates}</option>
            </select>
          </div>
          <button
            onClick={handleMarkAllRead}
            className="text-xs font-medium text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            {t.statusCompleted}
          </button>
        </div>

        {/* List */}
        <div className="space-y-2.5">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-slate-400 text-xs">
              {t.noTransactionsFound}
            </div>
          ) : (
            filtered.map(notif => (
              <div
                key={notif.id}
                onClick={() => handleNotificationClick(notif)}
                className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                  notif.read ? 'bg-white border-slate-200 opacity-75' : 'bg-slate-50 border-slate-300 shadow-xs'
                } hover:border-slate-400`}
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-white border border-slate-200 shadow-xs shrink-0 mt-0.5">
                    {getCategoryIcon(notif.category)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-slate-900 truncate">{notif.title}</h4>
                      <span className="text-[10px] text-slate-400 font-mono">{notif.timestamp}</span>
                    </div>
                    <p className="text-slate-600 mt-1 leading-relaxed">{notif.message}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 font-semibold">
                        {notif.category}
                      </span>
                      {notif.severity === 'urgent' && (
                        <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-rose-100 text-rose-800 font-semibold">
                          {t.highValueWarning}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </Drawer>
  );
};
