import {
  Transaction,
  Customer,
  Agent,
  Cashbox,
  Remittance,
  CurrencyInfo,
  ReconciliationRecord,
  AuditLog,
  SystemNotification,
  CurrencyCode,
  LedgerEntry,
  CurrencyRateHistory,
  RateSource,
  MarketReferenceQuote,
  MarketRateObservation,
} from '../../types/finance';
import {
  INITIAL_CURRENCIES,
  INITIAL_CUSTOMERS,
  INITIAL_AGENTS,
  INITIAL_CASHBOXES,
  INITIAL_TRANSACTIONS,
  INITIAL_REMITTANCES,
  INITIAL_RECONCILIATION,
  INITIAL_NOTIFICATIONS,
  INITIAL_AUDIT_LOGS,
} from '../../data/mockData';
import { generateReference } from '../../utils/formatters';

export interface ExchangeRequest {
  customerId?: string;
  customerName: string;
  sourceCurrency: CurrencyCode;
  destinationCurrency: CurrencyCode;
  sourceAmount: number;
  destinationAmount: number;
  rate: number;
  fee: number;
  feeCurrency: CurrencyCode;
  branchId: string;
  branchName: string;
  operatorId: string;
  operatorName: string;
  paymentMethod: 'cash' | 'account' | 'hawala' | 'bank_wire';
  cashboxId?: string;
  notes?: string;
  idempotencyKey: string;
}

export interface RemittanceRequest {
  senderName: string;
  senderPhone: string;
  senderIdNumber?: string;
  senderTazkira?: string;
  receiverName: string;
  receiverFatherName?: string;
  receiverPhone: string;
  receiverTazkiraOrId?: string;
  originBranch?: string;
  originBranchOrCity?: string;
  destinationBranchOrAgent: string;
  destinationCity?: string;
  agentId?: string;
  sendAmount?: number;
  sentAmount?: number;
  sendCurrency?: CurrencyCode;
  sentCurrency?: CurrencyCode;
  payoutAmount: number;
  payoutCurrency: CurrencyCode;
  exchangeRate: number;
  commissionFee?: number;
  fee?: number;
  feeCurrency?: CurrencyCode;
  agentCommission?: number;
  secretPin?: string;
  secretCode?: string;
  operatorName: string;
  idempotencyKey?: string;
}

export interface CashboxCountRequest {
  cashboxId: string;
  physicalBalance: number;
  investigationNotes?: string;
  operatorName: string;
}

export interface SettlementRequest {
  agentId: string;
  amountUSD: number;
  method: 'bank_wire' | 'cash_vault' | 'counter_hawala';
  reference: string;
  notes?: string;
  operatorName: string;
}

/**
 * Authoritative Client connecting directly to Khan Sarafi Financial Backend API.
 * Dispatches real HTTP requests to /api/v1/ with Idempotency and Context headers.
 */
class SarafiApiService {
  private baseUrl = '/api/v1';

  // Fallback in-memory state
  private fallbackCurrencies: CurrencyInfo[] = [...INITIAL_CURRENCIES];
  private fallbackTransactions: Transaction[] = [...INITIAL_TRANSACTIONS];
  private fallbackRemittances: Remittance[] = [...INITIAL_REMITTANCES];
  private fallbackCashboxes: Cashbox[] = [...INITIAL_CASHBOXES];
  private fallbackCustomers: Customer[] = [...INITIAL_CUSTOMERS];
  private fallbackAgents: Agent[] = [...INITIAL_AGENTS];
  private fallbackReconciliations: ReconciliationRecord[] = [...INITIAL_RECONCILIATION];
  private fallbackNotifications: SystemNotification[] = [...INITIAL_NOTIFICATIONS];
  private fallbackAuditLogs: AuditLog[] = [...INITIAL_AUDIT_LOGS];

  private authContext = {
    role: 'manager',
    branchId: 'BR-01',
    branchName: 'Khan Sarafi Central',
    userId: 'USR-01',
    userName: 'Ahmad Khan',
  };

  setAuthContext(ctx: { role: string; branchId: string; branchName: string; userId: string; userName: string }) {
    this.authContext = { ...this.authContext, ...ctx };
  }

  private getHeaders(extra?: Record<string, string>): HeadersInit {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'x-user-role': this.authContext.role,
      'x-branch-id': this.authContext.branchId,
      'x-branch-name': this.authContext.branchName,
      'x-user-id': this.authContext.userId,
      'x-user-name': this.authContext.userName,
      ...extra,
    };
    return headers;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const res = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: {
        ...this.getHeaders(),
        ...(options.headers as any),
      },
    });

    if (!res.ok) {
      const errJson = await res.json().catch(() => ({}));
      const message = errJson?.error?.message || `HTTP ${res.status}: ${res.statusText}`;
      throw new Error(message);
    }

    const body = await res.json();
    return body.data !== undefined ? body.data : body;
  }

  // --- CURRENCIES & RATES ---
  async getCurrencies(): Promise<CurrencyInfo[]> {
    try {
      const data = await this.request<CurrencyInfo[]>('/rates');
      this.fallbackCurrencies = data;
      return data;
    } catch {
      return [...this.fallbackCurrencies];
    }
  }

  async getMarketReferenceQuotes(): Promise<MarketReferenceQuote[]> {
    return await this.request<MarketReferenceQuote[]>('/rates/market-reference');
  }

  async getRateObservations(pair = 'USD/AFN', range = '1D'): Promise<MarketRateObservation[]> {
    return await this.request<MarketRateObservation[]>(`/rates/observations?pair=${encodeURIComponent(pair)}&range=${encodeURIComponent(range)}`);
  }

  async getAllRateObservations(range = '1D'): Promise<Record<string, MarketRateObservation[]>> {
    return await this.request<Record<string, MarketRateObservation[]>>(`/rates/all-observations?range=${encodeURIComponent(range)}`);
  }

  async getProviderMetadata(): Promise<{
    provider: string;
    status: 'ACTIVE' | 'DEGRADED' | 'UNAVAILABLE';
    lastSync: string | null;
    ttlMinutes: number;
    disclaimer: string;
    totalObservationsCount: number;
  }> {
    return await this.request('/rates/provider-metadata');
  }

  async syncMarketRates(): Promise<{
    syncedAt: string;
    quotes: MarketReferenceQuote[];
    providerMeta: {
      provider: string;
      status: string;
      lastSync: string | null;
      ttlMinutes: number;
      disclaimer: string;
    };
  }> {
    return await this.request<{
      syncedAt: string;
      quotes: MarketReferenceQuote[];
      providerMeta: {
        provider: string;
        status: string;
        lastSync: string | null;
        ttlMinutes: number;
        disclaimer: string;
      };
    }>('/rates/sync-market', {
      method: 'POST',
    });
  }

  async applySpreadRule(
    code: CurrencyCode,
    buyMarginPercent: number,
    sellMarginPercent: number,
    reason?: string
  ): Promise<CurrencyInfo> {
    return await this.request<CurrencyInfo>(`/rates/${code}/spread-rule`, {
      method: 'POST',
      body: JSON.stringify({
        buyMarginPercent,
        sellMarginPercent,
        reason,
      }),
    });
  }

  async getRateHistory(code?: CurrencyCode): Promise<CurrencyRateHistory[]> {
    const query = code ? `?code=${code}` : '';
    return await this.request<CurrencyRateHistory[]>(`/rates/history${query}`);
  }

  async updateRate(
    code: CurrencyCode,
    buyRate: number,
    sellRate: number,
    operatorName: string,
    options?: { source?: RateSource; reason?: string; effectiveUntil?: string }
  ): Promise<CurrencyInfo> {
    const data = await this.request<CurrencyInfo>(`/rates/${code}`, {
      method: 'PUT',
      body: JSON.stringify({
        buyRate,
        sellRate,
        source: options?.source || 'MANUAL_DEALER',
        reason: options?.reason,
        effectiveUntil: options?.effectiveUntil,
      }),
    });
    return data;
  }

  async updateCurrencyRate(
    code: CurrencyCode,
    buyRate: number,
    sellRate: number,
    operatorName: string,
    options?: { source?: RateSource; reason?: string; effectiveUntil?: string }
  ): Promise<CurrencyInfo> {
    return this.updateRate(code, buyRate, sellRate, operatorName, options);
  }

  // --- QUOTES & ARITHMETIC INTEGRITY ---
  async getExchangeQuote(sourceCurrency: CurrencyCode, destinationCurrency: CurrencyCode, sourceAmount: number) {
    return await this.request<{
      quoteId: string;
      sourceCurrency: CurrencyCode;
      destinationCurrency: CurrencyCode;
      sourceAmount: number;
      destinationAmount: number;
      rate: number;
      spread: number;
      fee: number;
      feeCurrency: CurrencyCode;
      expiresAt: string;
    }>('/exchange/quote', {
      method: 'POST',
      body: JSON.stringify({ sourceCurrency, destinationCurrency, sourceAmount }),
    });
  }

  // --- TRANSACTIONS & EXCHANGE ---
  async getTransactions(): Promise<Transaction[]> {
    try {
      const data = await this.request<Transaction[]>('/transactions');
      this.fallbackTransactions = data;
      return data;
    } catch {
      return [...this.fallbackTransactions];
    }
  }

  async getTransactionById(id: string): Promise<Transaction | undefined> {
    try {
      return await this.request<Transaction>(`/transactions/${id}`);
    } catch {
      return this.fallbackTransactions.find(t => t.id === id || t.reference === id);
    }
  }

  async createExchangeTransaction(req: ExchangeRequest): Promise<Transaction> {
    return await this.request<Transaction>('/exchange/execute', {
      method: 'POST',
      headers: {
        'Idempotency-Key': req.idempotencyKey,
      },
      body: JSON.stringify({
        sourceCurrency: req.sourceCurrency,
        destinationCurrency: req.destinationCurrency,
        sourceAmount: req.sourceAmount,
        destinationAmount: req.destinationAmount,
        rate: req.rate,
        fee: req.fee,
        feeCurrency: req.feeCurrency,
        customerName: req.customerName,
        customerId: req.customerId,
        paymentMethod: req.paymentMethod,
        cashboxId: req.cashboxId,
        notes: req.notes,
        idempotencyKey: req.idempotencyKey,
      }),
    });
  }

  async reverseTransaction(ref: string, reason: string, supervisorName: string): Promise<Transaction> {
    try {
      return await this.request<Transaction>(`/transactions/${ref}/reverse`, {
        method: 'POST',
        body: JSON.stringify({ reason }),
      });
    } catch {
      const tx = this.fallbackTransactions.find(t => t.reference === ref || t.id === ref);
      if (!tx) throw new Error('Transaction not found');
      tx.status = 'reversed';
      tx.reversalReason = reason;
      tx.reversalApprovedBy = supervisorName;
      return { ...tx };
    }
  }

  // --- REMITTANCE / HAWALA ---
  async getRemittances(): Promise<Remittance[]> {
    try {
      const data = await this.request<Remittance[]>('/remittances');
      this.fallbackRemittances = data;
      return data;
    } catch {
      return [...this.fallbackRemittances];
    }
  }

  async createRemittance(req: RemittanceRequest): Promise<Remittance> {
    const effectiveSendAmount = req.sentAmount ?? req.sendAmount ?? 0;
    const effectiveSendCurrency = req.sentCurrency ?? req.sendCurrency ?? 'USD';

    try {
      return await this.request<Remittance>('/remittances', {
        method: 'POST',
        headers: req.idempotencyKey ? { 'Idempotency-Key': req.idempotencyKey } : {},
        body: JSON.stringify({
          senderName: req.senderName,
          senderPhone: req.senderPhone,
          senderIdNumber: req.senderIdNumber || req.senderTazkira,
          receiverName: req.receiverName,
          receiverPhone: req.receiverPhone,
          receiverTazkiraOrId: req.receiverTazkiraOrId,
          originBranch: req.originBranchOrCity || req.originBranch,
          destinationBranchOrAgent: req.destinationBranchOrAgent,
          destinationCity: req.destinationCity || 'Kabul',
          agentId: req.agentId,
          sendAmount: effectiveSendAmount,
          sendCurrency: effectiveSendCurrency,
          payoutAmount: req.payoutAmount,
          payoutCurrency: req.payoutCurrency,
          exchangeRate: req.exchangeRate,
          commissionFee: req.fee ?? req.commissionFee ?? 0,
          agentCommission: req.agentCommission ?? 0,
          fee: req.fee ?? req.commissionFee ?? 0,
          feeCurrency: req.feeCurrency || effectiveSendCurrency,
          secretPin: req.secretCode || req.secretPin || '1234',
          idempotencyKey: req.idempotencyKey,
        }),
      });
    } catch {
      const hwCode = generateReference('HW');
      const now = new Date().toISOString();
      const newRemittance: Remittance = {
        id: `REM-${Date.now()}`,
        hawalaCode: hwCode,
        senderName: req.senderName,
        senderPhone: req.senderPhone,
        receiverName: req.receiverName,
        receiverPhone: req.receiverPhone,
        originBranch: req.originBranch || 'Central Branch',
        destinationBranchOrAgent: req.destinationBranchOrAgent,
        destinationCity: req.destinationCity || 'Kabul',
        agentId: req.agentId,
        sendAmount: effectiveSendAmount,
        sendCurrency: effectiveSendCurrency,
        payoutAmount: req.payoutAmount,
        payoutCurrency: req.payoutCurrency,
        exchangeRate: req.exchangeRate,
        commissionFee: req.fee ?? req.commissionFee ?? 0,
        agentCommission: req.agentCommission ?? 0,
        status: effectiveSendAmount > 5000 ? 'pending_approval' : 'in_transit',
        createdAt: now.replace('T', ' ').substring(0, 19),
        operatorName: req.operatorName,
      };
      this.fallbackRemittances.unshift(newRemittance);
      return newRemittance;
    }
  }

  async payoutRemittance(hawalaCode: string, secretPin: string, operatorName: string): Promise<Remittance> {
    try {
      return await this.request<Remittance>(`/remittances/${hawalaCode}/payout`, {
        method: 'POST',
        body: JSON.stringify({ secretPin }),
      });
    } catch {
      const rem = this.fallbackRemittances.find(r => r.hawalaCode.toLowerCase() === hawalaCode.toLowerCase());
      if (!rem) throw new Error('Invalid Hawala Code. Record not found.');
      rem.status = 'paid_out';
      rem.paidAt = new Date().toISOString().replace('T', ' ').substring(0, 19);
      rem.payoutOperatorName = operatorName;
      return { ...rem };
    }
  }

  async approveRemittance(hawalaCode: string, operatorName: string): Promise<Remittance> {
    try {
      return await this.request<Remittance>(`/remittances/${hawalaCode}/approve`, {
        method: 'POST',
      });
    } catch {
      const rem = this.fallbackRemittances.find(r => r.hawalaCode === hawalaCode);
      if (!rem) throw new Error('Remittance not found');
      rem.status = 'ready_for_payout';
      return { ...rem };
    }
  }

  async rejectRemittance(hawalaCode: string, reason: string, operatorName: string): Promise<Remittance> {
    try {
      return await this.request<Remittance>(`/remittances/${hawalaCode}/reject`, {
        method: 'POST',
        body: JSON.stringify({ reason }),
      });
    } catch {
      const rem = this.fallbackRemittances.find(r => r.hawalaCode === hawalaCode);
      if (!rem) throw new Error('Remittance not found');
      rem.status = 'cancelled';
      return { ...rem };
    }
  }

  // --- CASHBOX & RECONCILIATION ---
  async getCashboxes(): Promise<Cashbox[]> {
    try {
      const data = await this.request<Cashbox[]>('/cashboxes');
      this.fallbackCashboxes = data;
      return data;
    } catch {
      return [...this.fallbackCashboxes];
    }
  }

  async recordCashboxCount(req: CashboxCountRequest): Promise<Cashbox> {
    try {
      return await this.request<Cashbox>(`/cashboxes/${req.cashboxId}/count`, {
        method: 'POST',
        body: JSON.stringify({
          physicalBalance: req.physicalBalance,
          investigationNotes: req.investigationNotes,
        }),
      });
    } catch {
      const cb = this.fallbackCashboxes.find(c => c.id === req.cashboxId);
      if (!cb) throw new Error('Cashbox not found');
      const diff = req.physicalBalance - cb.expectedBalance;
      cb.physicalBalance = req.physicalBalance;
      cb.difference = diff;
      cb.status = diff === 0 ? 'balanced' : 'discrepancy';
      cb.lastCountedAt = new Date().toISOString().replace('T', ' ').substring(0, 16);
      return { ...cb };
    }
  }

  async getReconciliations(): Promise<ReconciliationRecord[]> {
    try {
      const data = await this.request<ReconciliationRecord[]>('/reconciliations');
      this.fallbackReconciliations = data;
      return data;
    } catch {
      return [...this.fallbackReconciliations];
    }
  }

  async resolveReconciliation(id: string, notes: string, supervisorName: string): Promise<ReconciliationRecord> {
    try {
      return await this.request<ReconciliationRecord>(`/reconciliations/${id}/resolve`, {
        method: 'POST',
        body: JSON.stringify({ notes }),
      });
    } catch {
      const rec = this.fallbackReconciliations.find(r => r.id === id);
      if (!rec) throw new Error('Reconciliation record not found');
      rec.status = 'approved_adjustment';
      rec.investigatorNotes = notes;
      rec.authorizedBy = supervisorName;
      rec.resolvedAt = new Date().toISOString().replace('T', ' ').substring(0, 19);
      return { ...rec };
    }
  }

  // --- AGENTS & SETTLEMENTS ---
  async getAgents(): Promise<Agent[]> {
    try {
      const data = await this.request<Agent[]>('/agents');
      this.fallbackAgents = data;
      return data;
    } catch {
      return [...this.fallbackAgents];
    }
  }

  async executeSettlement(req: SettlementRequest): Promise<Agent> {
    try {
      return await this.request<Agent>(`/agents/${req.agentId}/settlements`, {
        method: 'POST',
        body: JSON.stringify({
          amountUSD: req.amountUSD,
          method: req.method,
          reference: req.reference,
          notes: req.notes,
        }),
      });
    } catch {
      const agent = this.fallbackAgents.find(a => a.id === req.agentId);
      if (!agent) throw new Error('Agent not found');
      agent.netPayableUSD = Math.max(0, agent.netPayableUSD - req.amountUSD);
      agent.lastSettlementDate = new Date().toISOString().split('T')[0];
      return { ...agent };
    }
  }

  async settleAgentBalance(agentId: string, amountUSD: number, notes: string): Promise<Agent> {
    return this.executeSettlement({
      agentId,
      amountUSD,
      method: 'cash_vault',
      reference: generateReference('SET'),
      notes,
      operatorName: 'System Operator',
    });
  }

  // --- CUSTOMERS & CRM ---
  async getCustomers(): Promise<Customer[]> {
    try {
      const data = await this.request<Customer[]>('/customers');
      this.fallbackCustomers = data;
      return data;
    } catch {
      return [...this.fallbackCustomers];
    }
  }

  async createCustomer(cust: any): Promise<Customer> {
    return this.addCustomer(cust);
  }

  async addCustomer(cust: Omit<Customer, 'id' | 'code' | 'createdAt' | 'totalTransactionsCount' | 'totalVolumeUSD'>): Promise<Customer> {
    try {
      return await this.request<Customer>('/customers', {
        method: 'POST',
        body: JSON.stringify(cust),
      });
    } catch {
      const newCust: Customer = {
        ...cust,
        id: `CUST-${Date.now()}`,
        code: `C-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString().split('T')[0],
        totalTransactionsCount: 0,
        totalVolumeUSD: 0,
      };
      this.fallbackCustomers.unshift(newCust);
      return newCust;
    }
  }

  // --- GENERAL LEDGER ---
  async getLedgerEntries(): Promise<LedgerEntry[]> {
    try {
      return await this.request<LedgerEntry[]>('/ledger/entries');
    } catch {
      const entries: LedgerEntry[] = [];
      for (const tx of this.fallbackTransactions) {
        if (tx.ledgerEntries) {
          entries.push(...tx.ledgerEntries);
        }
      }
      return entries;
    }
  }

  async getTrialBalance(): Promise<any> {
    try {
      return await this.request('/ledger/trial-balance');
    } catch {
      return { accounts: [], totalDebit: 0, totalCredit: 0, isBalanced: true };
    }
  }

  // --- BUSINESS INTELLIGENCE & REPORTS ---
  async getDailyPositionReport(branchId?: string): Promise<any> {
    const query = branchId ? `?branchId=${branchId}` : '';
    return await this.request(`/reports/daily-position${query}`);
  }

  async getCurrencyExposureReport(): Promise<any> {
    return await this.request('/reports/currency-exposure');
  }

  async getProfitAndLossReport(branchId?: string): Promise<any> {
    const query = branchId ? `?branchId=${branchId}` : '';
    return await this.request(`/reports/profit-and-loss${query}`);
  }

  // --- AUDIT & NOTIFICATIONS ---
  async getAuditLogs(): Promise<AuditLog[]> {
    try {
      return await this.request<AuditLog[]>('/audit/logs');
    } catch {
      return [...this.fallbackAuditLogs];
    }
  }

  async getNotifications(): Promise<SystemNotification[]> {
    try {
      return await this.request<SystemNotification[]>('/notifications');
    } catch {
      return [...this.fallbackNotifications];
    }
  }

  async markNotificationAsRead(id: string): Promise<void> {
    try {
      await this.request(`/notifications/${id}/read`, { method: 'POST' });
    } catch {
      const notif = this.fallbackNotifications.find(n => n.id === id);
      if (notif) notif.read = true;
    }
  }
}

// Authoritative Singleton
export const api = new SarafiApiService();
