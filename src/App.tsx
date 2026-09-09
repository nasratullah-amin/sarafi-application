import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AppShell } from './components/layout/AppShell';
import { DashboardView } from './components/dashboard/DashboardView';
import { ExchangeTerminal } from './components/exchange/ExchangeTerminal';
import { TransactionsView } from './components/transactions/TransactionsView';
import { RemittanceView } from './components/remittance/RemittanceView';
import { CashboxView } from './components/cashbox/CashboxView';
import { ReconciliationView } from './components/reconciliation/ReconciliationView';
import { RatesView } from './components/rates/RatesView';
import { CustomersView } from './components/customers/CustomersView';
import { AgentsView } from './components/agents/AgentsView';
import { AccountingView } from './components/accounting/AccountingView';
import { ReportsView } from './components/reports/ReportsView';
import { AuditView } from './components/audit/AuditView';
import { AdminView } from './components/admin/AdminView';
import { SecuritySettingsView } from './components/security/SecuritySettingsView';

const AppContent: React.FC = () => {
  const { activeNav } = useApp();

  const renderCurrentView = () => {
    switch (activeNav) {
      case 'dashboard':
        return <DashboardView />;
      case 'exchange':
        return <ExchangeTerminal />;
      case 'transactions':
        return <TransactionsView />;
      case 'remittance':
        return <RemittanceView />;
      case 'cashbox':
        return <CashboxView />;
      case 'reconciliation':
        return <ReconciliationView />;
      case 'rates':
        return <RatesView />;
      case 'customers':
        return <CustomersView />;
      case 'agents':
        return <AgentsView />;
      case 'accounting':
        return <AccountingView />;
      case 'reports':
        return <ReportsView />;
      case 'audit':
        return <AuditView />;
      case 'admin':
        return <AdminView />;
      case 'security':
        return <SecuritySettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return <AppShell>{renderCurrentView()}</AppShell>;
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
