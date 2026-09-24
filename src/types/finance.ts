export const MARKET_DATA_STATUS = {
  FRESH: 'FRESH',
  STALE: 'STALE',
  UNAVAILABLE: 'UNAVAILABLE',
} as const;

export type MarketDataFreshness = (typeof MARKET_DATA_STATUS)[keyof typeof MARKET_DATA_STATUS];

export type UserRole = 'cashier' | 'manager' | 'owner' | 'accountant' | 'auditor' | 'admin';

export type CurrencyCode = 'USD' | 'AFN' | 'EUR' | 'AED' | 'PKR' | 'GBP' | 'CNY' | 'IRR' | 'TRY';

export type RateSource = 'MARKET_BENCHMARK' | 'CENTRAL_BANK' | 'MANUAL_DEALER' | 'BRANCH_APPROVED';
export type RateStatus = 'LIVE' | 'STALE' | 'OFFLINE';

export interface MarketReferenceQuote {
  currencyCode: CurrencyCode;
  pair: string;
  referenceRate: number; // AFN per 1 unit of foreign currency
  provider: string; // e.g. 'ExchangeRate-API Open Market Feed'
  timestamp: string; // ISO
  lastFetchedAt: string; // ISO
  freshness: MarketDataFreshness;
  isVerified: boolean;
  change24h?: number;
  anomalyDetected?: boolean;
  anomalyReason?: string;
}

export interface MarketRateObservation {
  id: string;
  pair: string;
  currencyCode: CurrencyCode;
  rate: number;
  timestamp: string;
  fetchedAt: string;
  source: string;
  freshness: MarketDataFreshness;
}

export type CandleTimeframe = '5m' | '15m' | '1H' | '4H' | '1D';

export interface MarketCandle {
  pair: string;
  timeframe: CandleTimeframe;
  timestamp: string; // ISO of interval start
  time: number; // epoch ms of interval start
  open: number;
  high: number;
  low: number;
  close: number;
  observationCount: number;
  isFinalized: boolean;
}

export interface TransactionRateSnapshot {
  appliedRate: number;
  tradeMode?: 'BUY' | 'SELL';
  referenceMarketRate?: number;
  operationalBuyRate?: number;
  operationalSellRate?: number;
  rateSource: RateSource;
  rateTimestamp: string;
  rateFreshness: RateStatus;
  spreadCaptured?: number;
  fee?: number;
  calculatedAt: string;
}

export interface CurrencyInfo {
  code: CurrencyCode;
  name: string;
  symbol: string;
  flag: string;
  buyRate: number; // In base currency AFN (operational buy)
  sellRate: number; // In base currency AFN (operational sell)
  midRate: number;
  spread: number;
  decimals: number;
  change24h: number;
  lastUpdated: string;
  source?: RateSource;
  status?: RateStatus;
  effectiveFrom?: string;
  effectiveUntil?: string;
  version?: number;
  notes?: string;
  tolerancePct?: number;
  referenceMarketRate?: number; // Verified benchmark reference from external market
  referenceSource?: string;
  referenceTimestamp?: string;
  referenceFreshness?: RateStatus;
  spreadAgainstMarket?: number;
  anomalyDetected?: boolean;
}

export interface CurrencyRateHistory {
  id: string;
  pair: string;
  currencyCode: CurrencyCode;
  previousBuyRate: number;
  previousSellRate: number;
  newBuyRate: number;
  newSellRate: number;
  midRate: number;
  spread: number;
  source: RateSource;
  actor: string;
  reason?: string;
  timestamp: string;
  effectiveFrom: string;
  effectiveUntil?: string;
  status: RateStatus;
}

export type TransactionType = 'exchange' | 'remittance_send' | 'remittance_payout' | 'cash_in' | 'cash_out' | 'transfer' | 'settlement' | 'adjustment';

export type TransactionStatus = 'draft' | 'pending_approval' | 'authorized' | 'processing' | 'completed' | 'cancelled' | 'reversed';

export interface Transaction {
  id: string;
  reference: string;
  type: TransactionType;
  date: string;
  createdAt: string;
  completedAt?: string;
  customerId?: string;
  customerName: string;
  customerPhone?: string;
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
  authorizedBy?: string;
  status: TransactionStatus;
  paymentMethod: 'cash' | 'account' | 'hawala' | 'bank_wire';
  cashboxId?: string;
  notes?: string;
  reversalReason?: string;
  reversalApprovedBy?: string;
  idempotencyKey: string;
  ledgerEntries?: LedgerEntry[];
  complianceVerified: boolean;
  rateSnapshot?: TransactionRateSnapshot;
  metadata?: Record<string, string | number | boolean>;
}

export interface Remittance {
  id: string;
  hawalaCode: string;
  senderName: string;
  senderPhone: string;
  senderIdNumber?: string;
  receiverName: string;
  receiverPhone: string;
  receiverTazkiraOrId?: string;
  originBranch: string;
  originBranchOrCity?: string;
  destinationBranchOrAgent: string;
  destinationCity?: string;
  agentId?: string;
  sendAmount: number;
  sentAmount?: number;
  sendCurrency: CurrencyCode;
  sentCurrency?: CurrencyCode;
  payoutAmount: number;
  payoutCurrency: CurrencyCode;
  exchangeRate: number;
  commissionFee: number;
  agentCommission: number;
  fee?: number;
  feeCurrency?: CurrencyCode;
  status: 'pending' | 'pending_approval' | 'authorized' | 'in_transit' | 'ready_for_payout' | 'paid' | 'paid_out' | 'cancelled';
  secretPinHash?: string;
  createdAt: string;
  paidAt?: string;
  operatorName: string;
  payoutOperatorName?: string;
}

export interface Customer {
  id: string;
  code: string;
  name: string;
  phone: string;
  email?: string;
  idNumber: string;
  idType?: 'Tazkira' | 'Passport' | 'National ID' | 'Trade License';
  kycStatus: 'verified' | 'pending' | 'rejected' | 'expired';
  riskRating?: 'low' | 'medium' | 'high';
  riskScore?: 'low' | 'medium' | 'high';
  type?: 'individual' | 'trader' | 'corporate' | 'agent';
  accountBalanceUSD: number;
  accountBalanceAFN: number;
  totalTransactionsCount?: number;
  totalVolumeUSD?: number;
  notes?: string;
  createdAt: string;
}

export interface Agent {
  id: string;
  code: string;
  name: string;
  companyName: string;
  location: string;
  country: string;
  phone: string;
  contactPerson: string;
  netReceivableUSD: number;
  netPayableUSD: number;
  currentBalanceUSD?: number;
  creditLimitUSD: number;
  commissionRate?: number;
  status: 'active' | 'under_review' | 'suspended';
  lastSettlementDate: string;
  totalRemittanceVolumeUSD: number;
}

export interface Cashbox {
  id: string;
  name: string;
  branchId: string;
  currency: CurrencyCode;
  expectedBalance: number;
  physicalBalance: number;
  difference: number;
  status: 'balanced' | 'discrepancy' | 'closed' | 'reconciled';
  openedAt: string;
  lastCountedAt: string;
  cashierName: string;
}

export interface DenominationBreakdown {
  currency: CurrencyCode;
  denominations: {
    unit: number;
    count: number;
    subtotal: number;
  }[];
  total: number;
}

export interface ReconciliationRecord {
  id: string;
  date: string;
  cashboxId: string;
  cashboxName: string;
  branchName: string;
  currency: CurrencyCode;
  expectedAmount: number;
  physicalAmount: number;
  difference: number;
  status: 'resolved' | 'investigating' | 'approved_adjustment' | 'pending_review';
  investigatorNotes?: string;
  reason?: string;
  authorizedBy?: string;
  resolvedAt?: string;
}

export interface LedgerEntry {
  id: string;
  transactionRef: string;
  date: string;
  accountCode: string;
  accountName: string;
  debit: number;
  credit: number;
  currency: CurrencyCode;
  description: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actorId: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  entityType: 'transaction' | 'cashbox' | 'customer' | 'rate' | 'permission' | 'settlement' | 'auth';
  entityId: string;
  details: string;
  ipAddress: string;
  beforeState?: string;
  afterState?: string;
  severity: 'info' | 'warning' | 'critical';
}

export interface Branch {
  id: string;
  code: string;
  name: string;
  city: string;
  address: string;
  managerName: string;
  phone: string;
  activeTellersCount: number;
  cashHoldingsUSD: number;
  cashHoldingsAFN: number;
  status: 'active' | 'closed';
}

export interface SystemUser {
  id: string;
  username: string;
  fullName: string;
  role: UserRole;
  branchId: string;
  branchName: string;
  email: string;
  phone: string;
  isActive: boolean;
  lastLogin: string;
  mfaEnabled: boolean;
}

export interface SystemNotification {
  id: string;
  title: string;
  message: string;
  category: 'approval' | 'security' | 'transaction' | 'cash' | 'settlement' | 'system';
  severity: 'low' | 'medium' | 'high' | 'urgent';
  timestamp: string;
  read: boolean;
  actionUrl?: string;
  referenceId?: string;
}
