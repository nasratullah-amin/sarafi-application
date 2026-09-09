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
} from '../../types/finance';
import {
  INITIAL_CURRENCIES,
  INITIAL_BRANCHES,
  INITIAL_USERS,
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
 * Enterprise Service Interface for Sarafi Platform
 * In production this calls /api/v1 endpoints with HttpOnly session cookies.
 * The MockAdapter fulfills this exact contract.
 */
class SarafiApiService {
  // In-memory state persistent across view switches
  private currencies: CurrencyInfo[] = [...INITIAL_CURRENCIES];
  private transactions: Transaction[] = [...INITIAL_TRANSACTIONS];
  private remittances: Remittance[] = [...INITIAL_REMITTANCES];
  private cashboxes: Cashbox[] = [...INITIAL_CASHBOXES];
  private customers: Customer[] = [...INITIAL_CUSTOMERS];
  private agents: Agent[] = [...INITIAL_AGENTS];
  private reconciliations: ReconciliationRecord[] = [...INITIAL_RECONCILIATION];
  private notifications: SystemNotification[] = [...INITIAL_NOTIFICATIONS];
  private auditLogs: AuditLog[] = [...INITIAL_AUDIT_LOGS];
  private seenIdempotencyKeys = new Set<string>();

  private delay(ms = 250): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // --- CURRENCIES & RATES ---
  async getCurrencies(): Promise<CurrencyInfo[]> {
    await this.delay(100);
    return [...this.currencies];
  }

  async updateRate(code: CurrencyCode, buyRate: number, sellRate: number, operatorName: string): Promise<CurrencyInfo> {
    await this.delay(200);
    const index = this.currencies.findIndex(c => c.code === code);
    if (index === -1) throw new Error('Currency not found');

    const before = `${this.currencies[index].buyRate}/${this.currencies[index].sellRate}`;
    const mid = (buyRate + sellRate) / 2;
    const spread = Math.abs(sellRate - buyRate);

    this.currencies[index] = {
      ...this.currencies[index],
      buyRate,
      sellRate,
      midRate: mid,
      spread,
      lastUpdated: new Date().toISOString(),
    };

    // Log to audit
    this.addAuditLog({
      action: 'RATE_UPDATED',
      actorId: 'USR-OP',
      actorName: operatorName,
      actorRole: 'manager',
      entityType: 'rate',
      entityId: code,
      details: `Rate for ${code} modified: Buy ${buyRate}, Sell ${sellRate}`,
      beforeState: before,
      afterState: `${buyRate}/${sellRate}`,
      severity: 'info',
    });

    return { ...this.currencies[index] };
  }

  async updateCurrencyRate(code: CurrencyCode, buyRate: number, sellRate: number, operatorName: string): Promise<CurrencyInfo> {
    return this.updateRate(code, buyRate, sellRate, operatorName);
  }

  // --- TRANSACTIONS & EXCHANGE ---
  async getTransactions(): Promise<Transaction[]> {
    await this.delay(150);
    return [...this.transactions];
  }

  async getTransactionById(id: string): Promise<Transaction | undefined> {
    await this.delay(80);
    return this.transactions.find(t => t.id === id || t.reference === id);
  }

  async createExchangeTransaction(req: ExchangeRequest): Promise<Transaction> {
    await this.delay(350); // Simulate authentic server processing & ledger locking

    // Idempotency check
    if (this.seenIdempotencyKeys.has(req.idempotencyKey)) {
      const existing = this.transactions.find(t => t.idempotencyKey === req.idempotencyKey);
      if (existing) return existing;
      throw new Error('Duplicate transaction submission detected.');
    }
    this.seenIdempotencyKeys.add(req.idempotencyKey);

    const ref = generateReference('TX');
    const now = new Date().toISOString();

    // Create double-entry ledger impact
    const isBuyUSD = req.sourceCurrency !== 'USD' && req.destinationCurrency === 'USD';
    const newTx: Transaction = {
      id: `TX-${Date.now()}`,
      reference: ref,
      type: 'exchange',
      date: now.split('T')[0],
      createdAt: now.replace('T', ' ').substring(0, 19),
      completedAt: now.replace('T', ' ').substring(0, 19),
      customerId: req.customerId,
      customerName: req.customerName,
      sourceCurrency: req.sourceCurrency,
      destinationCurrency: req.destinationCurrency,
      sourceAmount: req.sourceAmount,
      destinationAmount: req.destinationAmount,
      rate: req.rate,
      fee: req.fee,
      feeCurrency: req.feeCurrency,
      branchId: req.branchId,
      branchName: req.branchName,
      operatorId: req.operatorId,
      operatorName: req.operatorName,
      status: 'completed',
      paymentMethod: req.paymentMethod,
      cashboxId: req.cashboxId,
      notes: req.notes || 'Counter FX Exchange executed.',
      idempotencyKey: req.idempotencyKey,
      complianceVerified: true,
      ledgerEntries: [
        {
          id: `LE-${Date.now()}-1`,
          transactionRef: ref,
          date: now.split('T')[0],
          accountCode: `1010-${req.sourceCurrency}`,
          accountName: `Cashbox Tendered - ${req.sourceCurrency}`,
          debit: req.sourceAmount,
          credit: 0,
          currency: req.sourceCurrency,
          description: `Received ${req.sourceCurrency} cash tender from ${req.customerName}`,
        },
        {
          id: `LE-${Date.now()}-2`,
          transactionRef: ref,
          date: now.split('T')[0],
          accountCode: `1020-${req.destinationCurrency}`,
          accountName: `Cashbox Disbursed - ${req.destinationCurrency}`,
          debit: 0,
          credit: req.destinationAmount,
          currency: req.destinationCurrency,
          description: `Disbursed ${req.destinationCurrency} to ${req.customerName}`,
        },
      ],
    };

    // Prepend to transaction list
    this.transactions.unshift(newTx);

    // Update affected cashbox balances
    this.updateCashboxForExchange(req);

    // Audit log
    this.addAuditLog({
      action: 'TRANSACTION_CREATED',
      actorId: req.operatorId,
      actorName: req.operatorName,
      actorRole: 'cashier',
      entityType: 'transaction',
      entityId: ref,
      details: `Executed FX: ${req.sourceAmount} ${req.sourceCurrency} -> ${req.destinationAmount} ${req.destinationCurrency} @ ${req.rate}`,
      severity: 'info',
    });

    return newTx;
  }

  private updateCashboxForExchange(req: ExchangeRequest) {
    // Source currency box increases
    const srcBox = this.cashboxes.find(cb => cb.currency === req.sourceCurrency);
    if (srcBox) {
      srcBox.expectedBalance += req.sourceAmount;
      srcBox.physicalBalance += req.sourceAmount;
    }
    // Destination currency box decreases
    const destBox = this.cashboxes.find(cb => cb.currency === req.destinationCurrency);
    if (destBox) {
      destBox.expectedBalance -= req.destinationAmount;
      destBox.physicalBalance -= req.destinationAmount;
    }
  }

  async reverseTransaction(ref: string, reason: string, supervisorName: string): Promise<Transaction> {
    await this.delay(300);
    const tx = this.transactions.find(t => t.reference === ref || t.id === ref);
    if (!tx) throw new Error('Transaction not found');
    if (tx.status === 'reversed') throw new Error('Transaction already reversed');

    tx.status = 'reversed';
    tx.reversalReason = reason;
    tx.reversalApprovedBy = supervisorName;

    // Compensate cashbox
    const srcBox = this.cashboxes.find(cb => cb.currency === tx.sourceCurrency);
    if (srcBox) {
      srcBox.expectedBalance -= tx.sourceAmount;
      srcBox.physicalBalance -= tx.sourceAmount;
    }
    const destBox = this.cashboxes.find(cb => cb.currency === tx.destinationCurrency);
    if (destBox) {
      destBox.expectedBalance += tx.destinationAmount;
      destBox.physicalBalance += tx.destinationAmount;
    }

    this.addAuditLog({
      action: 'TRANSACTION_REVERSED',
      actorId: 'SUP-01',
      actorName: supervisorName,
      actorRole: 'manager',
      entityType: 'transaction',
      entityId: ref,
      details: `Reversed transaction ${ref}. Reason: ${reason}`,
      severity: 'critical',
    });

    return { ...tx };
  }

  // --- REMITTANCE / HAWALA ---
  async getRemittances(): Promise<Remittance[]> {
    await this.delay(120);
    return [...this.remittances];
  }

  async createRemittance(req: RemittanceRequest): Promise<Remittance> {
    await this.delay(300);
    const hwCode = generateReference('HW');
    const now = new Date().toISOString();
    const effectiveSendAmount = req.sentAmount ?? req.sendAmount ?? 0;
    const effectiveSendCurrency = req.sentCurrency ?? req.sendCurrency ?? 'USD';
    const effectiveOrigin = req.originBranchOrCity ?? req.originBranch ?? 'Central Branch';
    const effectivePin = req.secretCode || req.secretPin || '1234';

    const newRemittance: Remittance = {
      id: `REM-${Date.now()}`,
      hawalaCode: hwCode,
      senderName: req.senderName,
      senderPhone: req.senderPhone,
      senderIdNumber: req.senderIdNumber || req.senderTazkira,
      receiverName: req.receiverName,
      receiverPhone: req.receiverPhone,
      receiverTazkiraOrId: req.receiverTazkiraOrId,
      originBranch: effectiveOrigin,
      originBranchOrCity: effectiveOrigin,
      destinationBranchOrAgent: req.destinationBranchOrAgent,
      destinationCity: req.destinationCity || 'Kabul',
      agentId: req.agentId,
      sendAmount: effectiveSendAmount,
      sentAmount: effectiveSendAmount,
      sendCurrency: effectiveSendCurrency,
      sentCurrency: effectiveSendCurrency,
      payoutAmount: req.payoutAmount,
      payoutCurrency: req.payoutCurrency,
      exchangeRate: req.exchangeRate,
      commissionFee: req.fee ?? req.commissionFee ?? 0,
      agentCommission: req.agentCommission ?? 0,
      fee: req.fee ?? req.commissionFee ?? 0,
      feeCurrency: req.feeCurrency || effectiveSendCurrency,
      status: effectiveSendAmount > 5000 ? 'pending_approval' : 'in_transit',
      secretPinHash: `PIN-***-${effectivePin.slice(-3)}`,
      createdAt: now.replace('T', ' ').substring(0, 19),
      operatorName: req.operatorName,
    };

    this.remittances.unshift(newRemittance);

    // Also record transaction entry for accounting
    const txRef = generateReference('TX');
    this.transactions.unshift({
      id: `TX-${Date.now()}`,
      reference: txRef,
      type: 'remittance_send',
      date: now.split('T')[0],
      createdAt: now.replace('T', ' ').substring(0, 19),
      completedAt: now.replace('T', ' ').substring(0, 19),
      customerName: req.senderName,
      sourceCurrency: req.sendCurrency,
      destinationCurrency: req.payoutCurrency,
      sourceAmount: req.sendAmount,
      destinationAmount: req.payoutAmount,
      rate: req.exchangeRate,
      fee: req.commissionFee,
      feeCurrency: req.sendCurrency,
      branchId: 'BR-01',
      branchName: req.originBranch,
      operatorId: 'USR-01',
      operatorName: req.operatorName,
      status: 'completed',
      paymentMethod: 'hawala',
      idempotencyKey: req.idempotencyKey,
      complianceVerified: true,
      notes: `Hawala outbound dispatch ${hwCode} -> ${req.destinationBranchOrAgent}`,
    });

    // Update agent receivable if agent dispatched
    if (req.agentId) {
      const agt = this.agents.find(a => a.id === req.agentId);
      if (agt) {
        agt.netPayableUSD += (req.sendCurrency === 'USD' ? req.sendAmount : req.sendAmount / 68.20);
      }
    }

    this.addAuditLog({
      action: 'HAWALA_DISPATCHED',
      actorId: 'USR-OP',
      actorName: req.operatorName,
      actorRole: 'cashier',
      entityType: 'transaction',
      entityId: hwCode,
      details: `Dispatched Hawala ${hwCode} for ${req.sendAmount} ${req.sendCurrency} to ${req.receiverName}`,
      severity: 'info',
    });

    return newRemittance;
  }

  async payoutRemittance(hawalaCode: string, secretPin: string, operatorName: string): Promise<Remittance> {
    await this.delay(300);
    const rem = this.remittances.find(r => r.hawalaCode.toLowerCase() === hawalaCode.toLowerCase());
    if (!rem) throw new Error('Invalid Hawala Code. Record not found.');
    if (rem.status === 'paid_out') throw new Error('This Hawala has already been disbursed and paid out.');

    rem.status = 'paid_out';
    rem.paidAt = new Date().toISOString().replace('T', ' ').substring(0, 19);
    rem.payoutOperatorName = operatorName;

    // Disburse cash from payout currency box
    const box = this.cashboxes.find(cb => cb.currency === rem.payoutCurrency);
    if (box) {
      box.expectedBalance -= rem.payoutAmount;
      box.physicalBalance -= rem.payoutAmount;
    }

    this.addAuditLog({
      action: 'HAWALA_PAID_OUT',
      actorId: 'USR-OP',
      actorName: operatorName,
      actorRole: 'cashier',
      entityType: 'transaction',
      entityId: hawalaCode,
      details: `Paid out Hawala ${hawalaCode}: ${rem.payoutAmount} ${rem.payoutCurrency} to ${rem.receiverName}`,
      severity: 'info',
    });

    return { ...rem };
  }

  async approveRemittance(hawalaCode: string, operatorName: string): Promise<Remittance> {
    await this.delay(200);
    const rem = this.remittances.find(r => r.hawalaCode === hawalaCode);
    if (!rem) throw new Error('Remittance not found');
    rem.status = 'ready_for_payout';
    this.addAuditLog({
      action: 'REMITTANCE_APPROVED',
      actorId: 'MGR-01',
      actorName: operatorName,
      actorRole: 'manager',
      entityType: 'transaction',
      entityId: hawalaCode,
      details: `Approved high-value Hawala ${hawalaCode}`,
      severity: 'info',
    });
    return { ...rem };
  }

  async rejectRemittance(hawalaCode: string, reason: string, operatorName: string): Promise<Remittance> {
    await this.delay(200);
    const rem = this.remittances.find(r => r.hawalaCode === hawalaCode);
    if (!rem) throw new Error('Remittance not found');
    rem.status = 'cancelled';
    this.addAuditLog({
      action: 'REMITTANCE_REJECTED',
      actorId: 'MGR-01',
      actorName: operatorName,
      actorRole: 'manager',
      entityType: 'transaction',
      entityId: hawalaCode,
      details: `Rejected Hawala ${hawalaCode}. Reason: ${reason}`,
      severity: 'warning',
    });
    return { ...rem };
  }

  // --- CASHBOX & RECONCILIATION ---
  async getCashboxes(): Promise<Cashbox[]> {
    await this.delay(100);
    return [...this.cashboxes];
  }

  async recordCashboxCount(req: CashboxCountRequest): Promise<Cashbox> {
    await this.delay(200);
    const cb = this.cashboxes.find(c => c.id === req.cashboxId);
    if (!cb) throw new Error('Cashbox not found');

    const diff = req.physicalBalance - cb.expectedBalance;
    cb.physicalBalance = req.physicalBalance;
    cb.difference = diff;
    cb.status = diff === 0 ? 'balanced' : 'discrepancy';
    cb.lastCountedAt = new Date().toISOString().replace('T', ' ').substring(0, 16);

    if (diff !== 0) {
      // Create discrepancy record
      this.reconciliations.unshift({
        id: `RC-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        cashboxId: cb.id,
        cashboxName: cb.name,
        branchName: 'Sarai Shahzada Central',
        currency: cb.currency,
        expectedAmount: cb.expectedBalance,
        physicalAmount: req.physicalBalance,
        difference: diff,
        status: 'investigating',
        investigatorNotes: req.investigationNotes || 'Discrepancy registered during physical audit.',
        reason: 'Physical count variance',
      });

      // Send urgent alert notification
      this.notifications.unshift({
        id: `NOTIF-${Date.now()}`,
        title: 'Immediate Cashbox Variance',
        message: `${cb.name} has a variance of ${diff} ${cb.currency}.`,
        category: 'cash',
        severity: 'urgent',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        read: false,
        referenceId: cb.id,
      });
    }

    this.addAuditLog({
      action: 'CASHBOX_AUDIT_COUNT',
      actorId: 'USR-OP',
      actorName: req.operatorName,
      actorRole: 'cashier',
      entityType: 'cashbox',
      entityId: cb.id,
      details: `Count registered: ${req.physicalBalance} ${cb.currency}. Variance: ${diff}`,
      severity: diff === 0 ? 'info' : 'warning',
    });

    return { ...cb };
  }

  async getReconciliations(): Promise<ReconciliationRecord[]> {
    await this.delay(120);
    return [...this.reconciliations];
  }

  async resolveReconciliation(id: string, notes: string, supervisorName: string): Promise<ReconciliationRecord> {
    await this.delay(200);
    const rec = this.reconciliations.find(r => r.id === id);
    if (!rec) throw new Error('Reconciliation record not found');

    rec.status = 'approved_adjustment';
    rec.investigatorNotes = notes;
    rec.authorizedBy = supervisorName;
    rec.resolvedAt = new Date().toISOString().replace('T', ' ').substring(0, 19);

    return { ...rec };
  }

  // --- AGENTS & SETTLEMENTS ---
  async getAgents(): Promise<Agent[]> {
    await this.delay(100);
    return [...this.agents];
  }

  async executeSettlement(req: SettlementRequest): Promise<Agent> {
    await this.delay(300);
    const agent = this.agents.find(a => a.id === req.agentId);
    if (!agent) throw new Error('Agent not found');

    agent.netPayableUSD = Math.max(0, agent.netPayableUSD - req.amountUSD);
    agent.lastSettlementDate = new Date().toISOString().split('T')[0];

    this.addAuditLog({
      action: 'AGENT_SETTLEMENT',
      actorId: 'MGR-01',
      actorName: req.operatorName,
      actorRole: 'manager',
      entityType: 'settlement',
      entityId: agent.id,
      details: `Settled ${req.amountUSD} USD with ${agent.name} via ${req.method}. Ref: ${req.reference}`,
      severity: 'info',
    });

    return { ...agent };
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
    await this.delay(100);
    return [...this.customers];
  }

  async createCustomer(cust: any): Promise<Customer> {
    return this.addCustomer(cust);
  }

  async addCustomer(cust: Omit<Customer, 'id' | 'code' | 'createdAt' | 'totalTransactionsCount' | 'totalVolumeUSD'>): Promise<Customer> {
    await this.delay(200);
    const newCust: Customer = {
      ...cust,
      id: `CUST-${Date.now()}`,
      code: `C-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString().split('T')[0],
      totalTransactionsCount: 0,
      totalVolumeUSD: 0,
    };
    this.customers.unshift(newCust);
    return newCust;
  }

  // --- GENERAL LEDGER ---
  async getLedgerEntries(): Promise<any[]> {
    await this.delay(100);
    const entries: any[] = [];
    for (const tx of this.transactions) {
      if (tx.ledgerEntries) {
        entries.push(...tx.ledgerEntries);
      }
    }
    // If no transactions have entries yet, return sample double-entry records
    if (entries.length === 0) {
      return [
        {
          id: 'LE-001',
          transactionRef: 'TX-2026-009182',
          date: '2026-09-08',
          accountCode: '1010-USD',
          accountName: 'Cash in Vault (USD)',
          debit: 10000,
          credit: 0,
          currency: 'USD',
          description: 'Receipt of USD tender for OTC exchange',
        },
        {
          id: 'LE-002',
          transactionRef: 'TX-2026-009182',
          date: '2026-09-08',
          accountCode: '1020-AFN',
          accountName: 'Cash in Vault (AFN)',
          debit: 0,
          credit: 682000,
          currency: 'AFN',
          description: 'Disbursement of AFN currency for OTC exchange',
        },
        {
          id: 'LE-003',
          transactionRef: 'TX-2026-009181',
          date: '2026-09-08',
          accountCode: '1100',
          accountName: 'Due from Clearing Agents (Dubai)',
          debit: 25000,
          credit: 0,
          currency: 'USD',
          description: 'Hawala dispatch corridor receivable booking',
        },
      ];
    }
    return entries;
  }

  // --- AUDIT & NOTIFICATIONS ---
  async getAuditLogs(): Promise<AuditLog[]> {
    await this.delay(100);
    return [...this.auditLogs];
  }

  async getNotifications(): Promise<SystemNotification[]> {
    await this.delay(80);
    return [...this.notifications];
  }

  async markNotificationAsRead(id: string): Promise<void> {
    const notif = this.notifications.find(n => n.id === id);
    if (notif) notif.read = true;
  }

  private addAuditLog(log: Omit<AuditLog, 'id' | 'timestamp' | 'ipAddress'>) {
    this.auditLogs.unshift({
      ...log,
      id: `AUD-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      ipAddress: '192.168.10.42',
    });
  }
}

// Singleton API service instance
export const api = new SarafiApiService();
