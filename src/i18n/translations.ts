export type Language = 'en' | 'fa-AF' | 'ps-AF' | 'da' | 'ps';

export interface TranslationDict {
  // Brand & Shell
  appName: string;
  appSubtitle: string;
  searchPlaceholder: string;
  online: string;
  offline: string;
  role: string;
  branch: string;
  operator: string;
  notifications: string;
  quickActions: string;
  vaultHoldLabel: string;
  developerLabel: string;
  phoneLabel: string;
  openNavMenu: string;
  openNotifications: string;
  switchTheme: string;
  reviewBadge: string;
  pendingBadge: string;

  // Nav sections & items
  navOverview: string;
  navDashboard: string;
  navOperations: string;
  navExchange: string;
  navRemittance: string;
  navCashbox: string;
  navTransfers: string;
  navApprovals: string;
  navTransactionLedger: string;
  navEntities: string;
  navCustomers: string;
  navAccounts: string;
  navKyc: string;
  navAgents: string;
  navBalances: string;
  navSettlements: string;
  navBranches: string;
  navFinancialControl: string;
  navCurrencies: string;
  navRates: string;
  navRateHistory: string;
  navExposure: string;
  navAccounting: string;
  navLedger: string;
  navProfitLoss: string;
  navExpenses: string;
  navReconciliation: string;
  navReports: string;
  navGovernance: string;
  navAudit: string;
  navAdministration: string;
  navUsers: string;
  navRoles: string;
  navPermissions: string;
  navSettings: string;
  navSecurity: string;

  // Roles
  roleCashier: string;
  roleManager: string;
  roleOwner: string;
  roleAccountant: string;
  roleAuditor: string;
  roleAdmin: string;

  // Theme
  themeMode: string;
  themeLight: string;
  themeDark: string;

  // Dashboard
  commandCenter: string;
  liveVaultBadge: string;
  operatorMode: string;
  cashVarianceDetected: string;
  cashVarianceDesc: string;
  pendingApprovals: string;
  pendingApprovalsDesc: string;
  totalVolumeUSD: string;
  vaultReserves: string;
  activeDrawers: string;
  auditCashbox: string;
  hawalaDesk: string;
  exchangeTerminalF2: string;
  recentTransactions: string;
  viewAll: string;
  drawersLabel: string;
  allBalanced: string;
  pendingPayout: string;

  // Exchange Terminal
  exchangeTitle: string;
  exchangeSubtitle: string;
  buyCurrency: string;
  sellCurrency: string;
  buyModeButton: string;
  sellModeButton: string;
  selectCustomer: string;
  walkInCustomer: string;
  presetAmountLabel: string;
  appliedExchangeRate: string;
  customRateOverride: string;
  resetForm: string;
  customerReceivesNet: string;
  customerPaysNet: string;
  amountToSell: string;
  amountToBuy: string;
  exchangeRate: string;
  marketRate: string;
  fee: string;
  customerReceives: string;
  customerGives: string;
  reviewTransaction: string;
  confirmTransaction: string;
  newExchange: string;
  printReceipt: string;
  viewDetails: string;
  transactionSuccess: string;
  rateTimestamp: string;
  sourceAmount: string;
  destinationAmount: string;
  thermalReceipt: string;
  standardReceipt: string;
  invalidAmount: string;
  invalidAmountDesc: string;
  txAuthorized: string;
  txAuthorizedDesc: string;
  txRejected: string;
  txReviewTitle: string;
  txReviewNotice: string;
  idempotencyKey: string;
  executingTrader: string;
  counterparty: string;
  paymentChannel: string;
  cashDesk: string;

  // Remittance (Hawala)
  remittanceTitle: string;
  remittanceSubtitle: string;
  newHawala: string;
  payoutHawala: string;
  sender: string;
  receiver: string;
  senderPhone: string;
  receiverPhone: string;
  originBranch: string;
  destinationAgent: string;
  sendAmount: string;
  payoutAmount: string;
  hawalaCode: string;
  secretPin: string;
  verifyAndPayout: string;
  remittanceStatus: string;
  commission: string;
  pendingApproval: string;
  approved: string;
  disbursed: string;
  rejected: string;

  // Cashbox
  cashboxTitle: string;
  cashboxSubtitle: string;
  currentBalance: string;
  expectedBalance: string;
  physicalBalance: string;
  difference: string;
  balanced: string;
  discrepancy: string;
  cashIn: string;
  cashOut: string;
  interBranchTransfer: string;
  denominationCounter: string;
  startCount: string;
  reconcileCashbox: string;
  investigationNotes: string;

  // Common UI
  status: string;
  date: string;
  dateTime: string;
  reference: string;
  type: string;
  actions: string;
  search: string;
  filter: string;
  clearFilters: string;
  exportCsv: string;
  print: string;
  save: string;
  cancel: string;
  approve: string;
  reject: string;
  reverse: string;
  reverseConfirmation: string;
  idempotentProcessing: string;
  warningNotice: string;
  refresh: string;
  close: string;
  back: string;
  details: string;
  notes: string;
  total: string;
  currency: string;
  amount: string;
  rate: string;
  time: string;
  user: string;
  success: string;
  error: string;
  all: string;
  loading: string;
  noResults: string;

  // Rates & Market
  ratesTitle: string;
  ratesSubtitle: string;
  liveRates: string;
  rateHistory: string;
  rateSpread: string;
  rateMid: string;
  rateFreshness: string;
  rateSource: string;
  rateStatus: string;
  statusLive: string;
  statusStale: string;
  statusOffline: string;
  sourceCentralBank: string;
  sourceMarket: string;
  sourceDealer: string;
  sourceBranch: string;
  editRate: string;
  rateReason: string;
  effectiveUntil: string;
  previousRate: string;
  newRate: string;
  rateHistoryEmpty: string;
  marketReference: string;
  verifiedFeed: string;
  operationalRate: string;
  syncRates: string;
  syncingRates: string;
  rateFresh: string;
  rateStale: string;
  rateUnavailable: string;
  autoSpread: string;
  spreadMargin: string;
  referenceDisclaimer: string;
  anomalyDetected: string;
  spreadVsMarket: string;
  pair: string;
  marketBenchmark: string;
  operationalBuy: string;
  operationalSell: string;
  dealerSpread: string;

  // Dedicated Live Charts
  liveChartHeader: string;
  liveChartSubtitle: string;
  liveObservations: string;
  monitoringFeed: string;
  insufficientData: string;
  timeRange1H: string;
  timeRange4H: string;
  timeRange1D: string;
  timeRange1W: string;
  timeRange1M: string;
  twentyFourHourChange: string;
  lastObservation: string;
  noObservationsYet: string;
  viewPairChart: string;

  // Reports
  reportsTitle: string;
  reportsSubtitle: string;
  dailyPosition: string;
  currencyExposure: string;
  profitLoss: string;
  trialBalance: string;
  totalHoldings: string;
  longPosition: string;
  shortPosition: string;
  neutralPosition: string;
  exportReport: string;

  // Transactions & Ledger
  transactionsTitle: string;
  transactionsSubtitle: string;
  allTransactions: string;
  reverseTransaction: string;
  reversalReason: string;
  complianceStatus: string;

  // Errors
  errRateExpired: string;
  errInsufficientCash: string;
  errCustomerNotFound: string;
  errIdempotency: string;

  // Extended UI Keys
  variance: string;
  confirm: string;
  customer: string;
  transactionLedger: string;
  marketRates: string;
  fullBoard: string;
  statusActive: string;
  voucherRef: string;
  cashier: string;
  give: string;
  receive: string;
  appliedRate: string;
  cashbox: string;
  approvals: string;
  settlement: string;
  discrepancies: string;
  auditPending: string;
  receiverName: string;
  fatherName: string;
  secretCode: string;
  newRemittance: string;
  senderName: string;
  destination: string;
  agents: string;
  exchange: string;
  exchangeDetails: string;
  account: string;
  navAdmin: string;
  limit: string;

  // System Security & Header
  sslPinningActive: string;
  allBranches: string;

  // Status Badges
  statusCompleted: string;
  statusPendingApproval: string;
  statusPendingReview: string;
  statusPending: string;
  statusDraft: string;
  statusInvestigating: string;
  statusDiscrepancy: string;
  statusBalanced: string;
  statusVerified: string;
  statusRejected: string;
  statusCancelled: string;
  statusReversed: string;
  statusAuthorized: string;
  statusResolved: string;
  statusApprovedAdjustment: string;

  // Transaction Detail & Ledger
  financialRecord: string;
  copyRef: string;
  copied: string;
  tenderedInflow: string;
  disbursedOutflow: string;
  teller: string;
  operationNotes: string;
  auditComplianceTrail: string;
  ledgerAccountingPosting: string;
  accountCodeAndTitle: string;
  debit: string;
  credit: string;
  printAuditedSlip: string;
  reversalReasonRequired: string;
  reversalReasonPlaceholder: string;
  executeReversal: string;
  reversalConfirmNotice: string;
  searchTxPlaceholder: string;
  period: string;
  today: string;
  last7Days: string;
  allTime: string;
  inflow: string;
  outflow: string;
  noTransactionsFound: string;

  // Exchange Terminal & Modals
  quickPreset: string;
  noCustomerFound: string;
  branchLocation: string;
  tel: string;
  teller1: string;
  signedReceiptProof: string;
  customerSignature: string;
  cashierSeal: string;
  verifiedReceipt: string;
  confirmPhysicalCashAgreement: string;
  idempotencyGuardActive: string;
  txSuccessNotice: string;
  candlestickView: string;
  lineView: string;
  openPrice: string;
  highPrice: string;
  lowPrice: string;
  closePrice: string;

  // Customers & KYC
  customersSubtitle: string;
  searchCustomerPlaceholder: string;
  totalKycRegistered: string;
  corporateTraders: string;
  totalBalanceUSD: string;
  noCustomersMatch: string;
  onboardCustomer: string;
  tazkiraId: string;
  accountType: string;
  individual: string;
  corporate: string;

  // Agents & Counterparties
  agentsSubtitle: string;
  netReceivable: string;
  netPayable: string;
  settleBalance: string;
  settlementMethod: string;
  contraClearing: string;
  bankWire: string;

  // Accounting & Reports
  accountingSubtitle: string;
  pnl: string;
  chartOfAccounts: string;
  operatingPnlYtd: string;
  revenueStreams: string;
  netOperatingMargin: string;
  totalSystemExposure: string;
  prudentialCompliance: string;
  withinDabThresholds: string;
  portfolioPercent: string;
  statusCompliant: string;

  // Reconciliation & Cash Count
  reconciliationSubtitle: string;
  varianceAudit: string;
  recountAndClear: string;
  glWriteoff: string;
  resolveDiscrepancy: string;

  // Audit & Administration
  auditSubtitle: string;
  adminSubtitle: string;
  activeOperators: string;
  segregationMatrix: string;
  capability: string;
  authorized: string;

  // Security & Hardening
  securityTitle: string;
  securitySubtitle: string;
  interfaceDisplayTheme: string;
  cleanLightMode: string;
  cleanLightModeDesc: string;
  proEliteDarkMode: string;
  proEliteDarkModeDesc: string;
  sessionLock: string;
  requireDualApproval: string;
  enforceIpWhitelist: string;
  applySecurityPolicy: string;

  // Command Palette & Notifications
  openExchangeTerminal: string;
  startHawala: string;
  cashboxBalancing: string;
  viewMarketBoard: string;
  switchToDark: string;
  switchToLight: string;
  notificationSubtitle: string;
  markAllRead: string;
  noNotifications: string;

  // Additional Operational & Verification Keys
  identityDocument: string;
  trader: string;
  agent: string;
  statusInvalid: string;
  actionFailed: string;
  noResultsFound: string;
  source: string;
  spread: string;
  securityLogs: string;
  highValueWarning: string;
  marketVolatilityNotice: string;
  saveRate: string;
  recountClear: string;
  journalAdjustment: string;
  verificationCode: string;
  auditStatus: string;
  usdEquivalent: string;
  grossProfit: string;
  spreadRate: string;
  commissionFee: string;
  expenses: string;
  complianceOfficer: string;
  saveChanges: string;
  generalLedger: string;
  hawalaSend: string;
  hawalaPayout: string;
  referenceNumber: string;
  page: string;
  of: string;
  previous: string;
  next: string;

  profitAndLoss: string;
  revenue: string;
  commissionShare: string;
  totalTradeVolume: string;
  netIncome: string;
  hawalaCorridors: string;
  receivables: string;
  payables: string;
  handover: string;
  actionReversal: string;
}

const enDict: TranslationDict = {
  appName: 'Khan Sarafi',
  appSubtitle: 'Foreign Exchange & Remittance Enterprise Platform',
  searchPlaceholder: 'Search customer, reference (TX/HW), agent, branch... (Ctrl + K)',
  online: 'Live Operational Feed',
  offline: 'Offline Mode',
  role: 'Role',
  branch: 'Active Branch',
  operator: 'Operator',
  notifications: 'Notifications',
  quickActions: 'Quick Actions',
  vaultHoldLabel: 'Vault Hold',
  developerLabel: 'Developer',
  phoneLabel: 'Phone',
  openNavMenu: 'Open Navigation Menu',
  openNotifications: 'Open notifications',
  switchTheme: 'Toggle Theme',
  reviewBadge: 'Review',
  pendingBadge: 'Pending',

  navOverview: 'Overview',
  navDashboard: 'Dashboard',
  navOperations: 'Operations',
  navExchange: 'Exchange Terminal',
  navRemittance: 'Remittance / Hawala',
  navCashbox: 'Cashbox & Vaults',
  navTransfers: 'Transfers',
  navApprovals: 'Approvals Queue',
  navTransactionLedger: 'Transaction Ledger',
  navEntities: 'Entities & Counterparties',
  navCustomers: 'Customers & CRM',
  navAccounts: 'Accounts',
  navKyc: 'KYC & Compliance',
  navAgents: 'Agents & Corresp.',
  navBalances: 'Agent Balances',
  navSettlements: 'Settlements',
  navBranches: 'Branches',
  navFinancialControl: 'Financial Control',
  navCurrencies: 'Currencies & Rates',
  navRates: 'Market Rates',
  navRateHistory: 'Rate History',
  navExposure: 'Currency Exposure',
  navAccounting: 'Accounting & Ledger',
  navLedger: 'General Ledger',
  navProfitLoss: 'Profit & Loss',
  navExpenses: 'Expenses',
  navReconciliation: 'Reconciliation',
  navReports: 'Reports & Analytics',
  navGovernance: 'Governance & Security',
  navAudit: 'Audit Trail',
  navAdministration: 'Administration',
  navUsers: 'User Management',
  navRoles: 'Roles & RBAC',
  navPermissions: 'Permissions',
  navSettings: 'System Settings',
  navSecurity: 'Security & Sessions',

  roleCashier: 'Cashier',
  roleManager: 'Manager',
  roleOwner: 'Owner',
  roleAccountant: 'Accountant',
  roleAuditor: 'Auditor',
  roleAdmin: 'System Admin',

  themeMode: 'Theme Mode',
  themeLight: 'Clean Light',
  themeDark: 'Pro Elite Dark',

  commandCenter: 'Operational Command Center',
  liveVaultBadge: 'Live Vault Feed',
  operatorMode: 'Active Operator Mode',
  cashVarianceDetected: 'Cash Variance Detected',
  cashVarianceDesc: 'Immediate physical cash count & supervisor investigation required.',
  pendingApprovals: 'Pending Remittance Approvals',
  pendingApprovalsDesc: 'Exceeds branch tier threshold. Secondary supervisor sign-off required.',
  totalVolumeUSD: 'Total Daily Volume (USD Equiv.)',
  vaultReserves: 'Active Vault Reserves',
  activeDrawers: 'Active Cashbox Drawers',
  auditCashbox: 'Audit Cashbox',
  hawalaDesk: 'Hawala Desk',
  exchangeTerminalF2: 'Exchange Terminal (F2)',
  recentTransactions: 'Recent Operational Trades',
  viewAll: 'View All',
  drawersLabel: 'drawers',
  allBalanced: 'All drawers balanced',
  pendingPayout: 'Pending Payout',

  exchangeTitle: 'FX Exchange Terminal',
  exchangeSubtitle: 'High-throughput cashier currency trade execution engine',
  buyCurrency: 'BUY (From Customer)',
  sellCurrency: 'SELL (To Customer)',
  buyModeButton: 'BUY (Receive Foreign)',
  sellModeButton: 'SELL (Disburse Foreign)',
  selectCustomer: 'Select Customer',
  walkInCustomer: 'Walk-In Customer (Cash OTC)',
  presetAmountLabel: 'Quick Amount',
  appliedExchangeRate: 'Applied Exchange Rate',
  customRateOverride: 'Dealer Override Rate',
  resetForm: 'Reset Form',
  customerReceivesNet: 'Customer Receives (Net)',
  customerPaysNet: 'Customer Pays (Net)',
  amountToSell: 'Amount Sold',
  amountToBuy: 'Amount Purchased',
  exchangeRate: 'Applied Rate',
  marketRate: 'Market Benchmark',
  fee: 'Transaction Fee',
  customerReceives: 'Customer Receives',
  customerGives: 'Customer Pays',
  reviewTransaction: 'Review Transaction',
  confirmTransaction: 'Authorize & Commit Transaction',
  newExchange: 'Start New Exchange',
  printReceipt: 'Print Official Receipt',
  viewDetails: 'View Full Audit Record',
  transactionSuccess: 'Transaction Processed & Ledger Updated',
  rateTimestamp: 'Rate Lock Timestamp',
  sourceAmount: 'Tendered Amount',
  destinationAmount: 'Disbursed Amount',
  thermalReceipt: 'Thermal Receipt (80mm)',
  standardReceipt: 'Full A4 Invoice',
  invalidAmount: 'Invalid Amount',
  invalidAmountDesc: 'Please enter a valid foreign currency amount greater than zero.',
  txAuthorized: 'Transaction Authorized & Recorded',
  txAuthorizedDesc: 'Voucher successfully committed to ledger and cashbox.',
  txRejected: 'Transaction Rejected',
  txReviewTitle: 'Transaction Review & Idempotency Lock',
  txReviewNotice: 'Verify counterparty particulars, currency amounts, applied rate, and branch cash impact before committing.',
  idempotencyKey: 'Idempotency Key',
  executingTrader: 'Executing Trader',
  counterparty: 'Customer / Counterparty',
  paymentChannel: 'Payment Channel',
  cashDesk: 'Physical Cash OTC Desk',

  remittanceTitle: 'Hawala & Remittance Operations',
  remittanceSubtitle: 'Cross-border and inter-city money transfer network',
  newHawala: 'New Hawala Order',
  payoutHawala: 'Disburse Payout',
  sender: 'Sender Particulars',
  receiver: 'Beneficiary Particulars',
  senderPhone: 'Sender Phone',
  receiverPhone: 'Beneficiary Phone',
  originBranch: 'Origin Branch',
  destinationAgent: 'Payout Agent / Branch',
  sendAmount: 'Principal Send Amount',
  payoutAmount: 'Beneficiary Payout Amount',
  hawalaCode: 'Hawala Security Code',
  secretPin: 'Secret Verification PIN',
  verifyAndPayout: 'Disburse Hawala Payout',
  remittanceStatus: 'Remittance Lifecycle',
  commission: 'Operating Commission',
  pendingApproval: 'Pending Approval',
  approved: 'Approved & Staged',
  disbursed: 'Disbursed & Paid',
  rejected: 'Rejected',

  cashboxTitle: 'Cashbox & Vault Balancing',
  cashboxSubtitle: 'Real-time drawer balance monitoring and physical cash verification',
  currentBalance: 'Recorded System Balance',
  expectedBalance: 'Expected Balance',
  physicalBalance: 'Physical Counted Balance',
  difference: 'Discrepancy (Variance)',
  balanced: 'Cashbox Balanced',
  discrepancy: 'Variance Detected',
  cashIn: 'Cash-In (Deposit)',
  cashOut: 'Cash-Out (Withdrawal)',
  interBranchTransfer: 'Inter-Branch Transfer',
  denominationCounter: 'Denomination Breakdown Counter',
  startCount: 'Physical Cash Audit',
  reconcileCashbox: 'Commit Reconciliation',
  investigationNotes: 'Mandatory Investigation Notes',

  status: 'Status',
  date: 'Date',
  dateTime: 'Date & Time',
  reference: 'Reference #',
  type: 'Type',
  actions: 'Actions',
  search: 'Search',
  filter: 'Filter',
  clearFilters: 'Clear Filters',
  exportCsv: 'Export CSV',
  print: 'Print Document',
  save: 'Save Changes',
  cancel: 'Cancel',
  approve: 'Approve',
  reject: 'Reject',
  reverse: 'Request Reversal',
  reverseConfirmation: 'Financial Reversal Protocol: This will generate compensating double-entry ledger adjustments.',
  idempotentProcessing: 'Verifying idempotency key & server ledger lock...',
  warningNotice: 'Financial Commitment Notice: Authorizing this record immediately locks branch cash reserves and impacts general ledger balances.',
  refresh: 'Refresh Live Data',
  close: 'Close',
  back: 'Back',
  details: 'View Details',
  notes: 'Operational Notes',
  total: 'Total',
  currency: 'Currency',
  amount: 'Amount',
  rate: 'Exchange Rate',
  time: 'Time',
  user: 'Operator',
  success: 'Operation Completed',
  error: 'System Error',
  all: 'All',
  loading: 'Loading live data...',
  noResults: 'No records match the specified criteria.',

  ratesTitle: 'Authoritative Exchange Rates',
  ratesSubtitle: 'Central bank & market benchmark foreign exchange rate fixing',
  liveRates: 'Live Rates',
  rateHistory: 'Rate History & Audit',
  rateSpread: 'Spread',
  rateMid: 'Mid Rate',
  rateFreshness: 'Rate Freshness',
  rateSource: 'Rate Source',
  rateStatus: 'Status',
  statusLive: 'Live',
  statusStale: 'Stale (>30m)',
  statusOffline: 'Offline (>3h)',
  sourceCentralBank: 'Central Bank (DAB)',
  sourceMarket: 'Market Benchmark',
  sourceDealer: 'Manual Dealer Fixing',
  sourceBranch: 'Branch Approved',
  editRate: 'Update Rate',
  rateReason: 'Justification / Market Reason',
  effectiveUntil: 'Effective Until',
  previousRate: 'Previous Rate',
  newRate: 'New Rate',
  rateHistoryEmpty: 'No historical modifications found.',
  marketReference: 'Market Reference',
  verifiedFeed: 'Verified Global Reference Feed',
  operationalRate: 'Sarafi Operational Rate',
  syncRates: 'Sync Market Feed',
  syncingRates: 'Syncing Live Feed...',
  rateFresh: 'Fresh',
  rateStale: 'Stale (>30m)',
  rateUnavailable: 'Unavailable',
  autoSpread: 'Apply Margin Rule',
  spreadMargin: 'Spread Margin',
  referenceDisclaimer: 'External reference quotes reflect open market benchmarks from ExchangeRate-API. The local Sarafi operates separate authoritative buy and sell rates.',
  anomalyDetected: 'Volatility Alert (>15%)',
  spreadVsMarket: 'Margin vs Market',
  pair: 'Pair',
  marketBenchmark: 'Market Benchmark',
  operationalBuy: 'Operational Buy',
  operationalSell: 'Operational Sell',
  dealerSpread: 'Dealer Spread',

  liveChartHeader: 'Dedicated Live Market Chart',
  liveChartSubtitle: 'Continuous tick-by-tick real observations received from verified market feed',
  liveObservations: 'Real Observations',
  monitoringFeed: 'Monitoring live market feed',
  insufficientData: 'Accumulating live feed observations for selected range.',
  timeRange1H: '1H',
  timeRange4H: '4H',
  timeRange1D: '1D',
  timeRange1W: '1W',
  timeRange1M: '1M',
  twentyFourHourChange: '24h Movement',
  lastObservation: 'Last Recorded Tick',
  noObservationsYet: 'Awaiting next verified market update.',
  viewPairChart: 'View Dedicated Chart',

  reportsTitle: 'Financial Reports & Intelligence',
  reportsSubtitle: 'Operational analytics, cash positions, and regulatory reporting',
  dailyPosition: 'Daily Cash Position',
  currencyExposure: 'Net Currency Exposure',
  profitLoss: 'Profit & Loss Statement',
  trialBalance: 'Trial Balance',
  totalHoldings: 'Total Holdings',
  longPosition: 'Long (Surplus)',
  shortPosition: 'Short (Deficit)',
  neutralPosition: 'Balanced',
  exportReport: 'Export Official Statement',

  transactionsTitle: 'Transaction Ledger & Settlement',
  transactionsSubtitle: 'Comprehensive real-time operational transaction history',
  allTransactions: 'All Transactions',
  reverseTransaction: 'Reverse Transaction',
  reversalReason: 'Reversal Justification',
  complianceStatus: 'Compliance & AML',

  errRateExpired: 'Exchange rate quote has expired. Please refresh the latest market rates.',
  errInsufficientCash: 'Insufficient cash in branch drawer for this disbursement.',
  errCustomerNotFound: 'Specified customer could not be located in records.',
  errIdempotency: 'Duplicate transaction detected with identical idempotency token.',

  // Extended UI Keys
  variance: 'Variance',
  confirm: 'Confirm',
  customer: 'Customer',
  transactionLedger: 'Transaction Ledger',
  marketRates: 'Market Rates',
  fullBoard: 'Full Board',
  statusActive: 'Active',
  voucherRef: 'Voucher Reference',
  cashier: 'Cashier / Trader',
  give: 'Gives',
  receive: 'Receives',
  appliedRate: 'Applied Rate',
  cashbox: 'Cashbox',
  approvals: 'Approvals',
  settlement: 'Settlement',
  discrepancies: 'Discrepancies',
  auditPending: 'Pending Audit',
  receiverName: 'Receiver Name',
  fatherName: 'Father Name',
  secretCode: 'Secret Code / PIN',
  newRemittance: 'New Hawala Remittance',
  senderName: 'Sender Name',
  destination: 'Destination',
  agents: 'Agents',
  exchange: 'Exchange',
  exchangeDetails: 'Exchange Details',
  account: 'Account',
  navAdmin: 'Administration & Security',
  limit: 'Credit Limit',

  // System Security & Header
  sslPinningActive: 'SSL Pinning Active',
  allBranches: 'All Branches',

  // Status Badges
  statusCompleted: 'Completed',
  statusPendingApproval: 'Pending Approval',
  statusPendingReview: 'Pending Review',
  statusPending: 'Pending',
  statusDraft: 'Draft',
  statusInvestigating: 'Investigating',
  statusDiscrepancy: 'Discrepancy',
  statusBalanced: 'Balanced',
  statusVerified: 'Verified',
  statusRejected: 'Rejected',
  statusCancelled: 'Cancelled',
  statusReversed: 'Reversed',
  statusAuthorized: 'Authorized',
  statusResolved: 'Resolved',
  statusApprovedAdjustment: 'Approved Adjustment',

  // Transaction Detail & Ledger
  financialRecord: 'Financial Record',
  copyRef: 'Copy Reference',
  copied: 'Copied',
  tenderedInflow: 'Tendered Inflow (Customer Paid)',
  disbursedOutflow: 'Disbursed Outflow (Customer Received)',
  teller: 'Teller',
  operationNotes: 'Operation Notes',
  auditComplianceTrail: 'Audit & Compliance Trail',
  ledgerAccountingPosting: 'Ledger & Accounting Posting',
  accountCodeAndTitle: 'Account Code & Title',
  debit: 'Debit',
  credit: 'Credit',
  printAuditedSlip: 'Print Audited Slip',
  reversalReasonRequired: 'Reversal Reason Required',
  reversalReasonPlaceholder: 'Enter official audit justification for reversal...',
  executeReversal: 'Execute Reversal',
  reversalConfirmNotice: 'Compensating ledger entries will be posted. This action is immutable.',
  searchTxPlaceholder: 'Search reference, customer, teller...',
  period: 'Period',
  today: 'Today',
  last7Days: 'Last 7 Days',
  allTime: 'All Time',
  inflow: 'Inflow',
  outflow: 'Outflow',
  noTransactionsFound: 'No transactions match the selected filters.',

  // Exchange Terminal & Modals
  quickPreset: 'Presets',
  noCustomerFound: 'No customer found',
  branchLocation: 'Branch Location',
  tel: 'Phone / Tel',
  teller1: 'Teller Station #1',
  signedReceiptProof: 'Receipt valid as official proof of exchange.',
  customerSignature: 'Customer Signature',
  cashierSeal: 'Cashier Stamp & Seal',
  verifiedReceipt: 'System Signed • Central Ledger Synced',
  confirmPhysicalCashAgreement: 'I verify physical cash has been counted and customer agreement confirmed.',
  idempotencyGuardActive: 'Idempotency Guard Active • Non-reversible financial commit',
  txSuccessNotice: 'Transaction Authorized & Recorded',
  candlestickView: 'Candlestick (OHLC)',
  lineView: 'Line Chart',
  openPrice: 'Open',
  highPrice: 'High',
  lowPrice: 'Low',
  closePrice: 'Close',

  // Customers & KYC
  customersSubtitle: 'KYC compliance registry, Tazkira national IDs, trade balances, and credit limits',
  searchCustomerPlaceholder: 'Search customer by name, code (CUST-...), or mobile phone...',
  totalKycRegistered: 'Total KYC Registered',
  corporateTraders: 'Corporate Traders',
  totalBalanceUSD: 'Total Balance (USD)',
  noCustomersMatch: 'No customers match your search criteria.',
  onboardCustomer: 'Onboard Customer',
  tazkiraId: 'Tazkira / National ID',
  accountType: 'Account Type',
  individual: 'Individual',
  corporate: 'Corporate',

  // Agents & Counterparties
  agentsSubtitle: 'Hawala partner clearing balances, credit exposures, and inter-city settlement reconciliations',
  netReceivable: 'Net Receivable (Sarafi Claims)',
  netPayable: 'Net Payable (Agent Claims)',
  settleBalance: 'Settle Balance',
  settlementMethod: 'Settlement Method',
  contraClearing: 'Contra Clearing (Corridor Offset)',
  bankWire: 'Bank Wire / Hawala Transfer',

  // Accounting & Reports
  accountingSubtitle: 'Double-entry journal postings, Chart of Accounts, trial balance, and operating P&L',
  pnl: 'Profit & Loss (P&L)',
  chartOfAccounts: 'Chart of Accounts',
  operatingPnlYtd: 'Operating Profit & Loss Statement (YTD)',
  revenueStreams: 'Revenue Streams',
  netOperatingMargin: 'Net Operating Margin',
  totalSystemExposure: 'Total System Exposure (USD Equivalent)',
  prudentialCompliance: 'Prudential Limit Compliance',
  withinDabThresholds: 'Within DAB Thresholds (< 20% Net Single Asset)',
  portfolioPercent: 'Portfolio %',
  statusCompliant: 'Compliant',

  // Reconciliation & Cash Count
  reconciliationSubtitle: 'End-of-day cash counts, vault verification, variance investigations, and supervisor sign-offs',
  varianceAudit: 'Cashbox Reconciliation & Physical Variance Audit',
  recountAndClear: 'Physical Recount Matched (Clear Variance)',
  glWriteoff: 'Write-off to General Ledger Loss',
  resolveDiscrepancy: 'Resolve Discrepancy',

  // Audit & Administration
  auditSubtitle: 'Immutable log of every user action, rate change, reversal, cashbox variance, and approval event',
  adminSubtitle: 'Operational segregation of duties, staff credentials, and permission hierarchy',
  activeOperators: 'Active System Operators & Assigned Roles',
  segregationMatrix: 'Enterprise Segregation of Duties Matrix',
  capability: 'Operational Capability',
  authorized: 'Authorized',

  // Security & Hardening
  securityTitle: 'Operational Application Security & Station Hardening',
  securitySubtitle: 'Financial grade security posture: session timeouts, anti-replay guards, and branch IP whitelisting',
  interfaceDisplayTheme: 'Interface Display Theme Mode',
  cleanLightMode: 'Clean Light Mode',
  cleanLightModeDesc: 'High-contrast daylight banking workspace with crisp typography.',
  proEliteDarkMode: 'Pro Elite Dark Mode',
  proEliteDarkModeDesc: 'High-throughput trading floor aesthetic, deep obsidian tones, and low eye strain.',
  sessionLock: 'Automatic Inactivity Session Lock',
  requireDualApproval: 'Require Dual Supervisor Approval on High-Value Trades (> $5,000)',
  enforceIpWhitelist: 'Enforce Branch Subnet / IP Range Whitelisting',
  applySecurityPolicy: 'Apply Security Policy',

  // Command Palette & Notifications
  openExchangeTerminal: 'Open FX Exchange Terminal',
  startHawala: 'Start New Hawala Remittance',
  cashboxBalancing: 'Cashbox Physical Count & Balancing',
  viewMarketBoard: 'View Live Market Rates Board',
  switchToDark: 'Switch to Pro Elite Dark Mode',
  switchToLight: 'Switch to Clean Light Mode',
  notificationSubtitle: 'Critical approvals, cash variances, and security events',
  markAllRead: 'Mark all as read',
  noNotifications: 'No notifications found.',

  identityDocument: 'Identity Document / Tazkira',
  trader: 'Trader',
  agent: 'Agent',
  statusInvalid: 'Invalid Entry',
  actionFailed: 'Action Failed',
  noResultsFound: 'No matching records found',
  source: 'Source',
  spread: 'Spread',
  securityLogs: 'Security Audit Logs',
  highValueWarning: 'High-Value Regulatory Compliance Alert',
  marketVolatilityNotice: 'Notice: Market rates reflect Sarai Shahzada real-time benchmarking',
  saveRate: 'Save Operational Rate',
  recountClear: 'Recount & Clear',
  journalAdjustment: 'Post Journal Adjustment',
  verificationCode: 'Verification Code',
  auditStatus: 'Audit Status',
  usdEquivalent: 'USD Equivalent',
  grossProfit: 'Gross Profit',
  spreadRate: 'Spread Rate',
  commissionFee: 'Commission Fee',
  expenses: 'Operating Expenses',
  complianceOfficer: 'Compliance Officer',
  saveChanges: 'Save Changes',
  generalLedger: 'General Ledger',
  hawalaSend: 'Send Hawala',
  hawalaPayout: 'Payout Hawala',
  referenceNumber: 'Reference Number',
  page: 'Page',
  of: 'of',
  previous: 'Previous',
  next: 'Next',

  profitAndLoss: 'Profit & Loss Statement',
  revenue: 'Revenue',
  commissionShare: 'Commission Revenue Share',
  totalTradeVolume: 'Total Trade Volume',
  netIncome: 'Net Operating Income',
  hawalaCorridors: 'Active Hawala Corridors',
  receivables: 'Receivables',
  payables: 'Payables',
  handover: 'Cash Handover',
  actionReversal: 'Transaction Reversal',
};

const faDict: TranslationDict = {
  appName: 'صرافی خان',
  appSubtitle: 'سیستم جامع مدیریت معاملات اسعار و حواله‌جات',
  searchPlaceholder: 'جستجوی مشتری، شماره معامله (TX/HW)، نماینده یا شعبه... (Ctrl + K)',
  online: 'سیستم فعال و وصل به شبکه',
  offline: 'حالت آفلاین',
  role: 'نقش کاربر',
  branch: 'شعبه فعال',
  operator: 'صراف / متصدی',
  notifications: 'اطلاعیه‌ها',
  quickActions: 'عملیات سریع',
  vaultHoldLabel: 'موجودی خزینه',
  developerLabel: 'توسعه‌دهنده',
  phoneLabel: 'شماره تماس',
  openNavMenu: 'باز کردن مینو',
  openNotifications: 'باز کردن اطلاعیه‌ها',
  switchTheme: 'تغییر تم',
  reviewBadge: 'بررسی',
  pendingBadge: 'در انتظار',

  navOverview: 'نمای کلی',
  navDashboard: 'داشبورد کاری',
  navOperations: 'عملیات صرافی',
  navExchange: 'ترمینال تبادله اسعار',
  navRemittance: 'حواله‌جات و هوله‌ها',
  navCashbox: 'صندوق نقدی و خزینه',
  navTransfers: 'انتقالات بین شعبات',
  navApprovals: 'تأییدات مدیریتی',
  navTransactionLedger: 'دفتر کل معاملات',
  navEntities: 'طرف‌های معامله و همکاران',
  navCustomers: 'مشتریان و حسابات',
  navAccounts: 'حساب‌های مالی',
  navKyc: 'احراز هویت و اسناد',
  navAgents: 'همکاران و نمایندگان',
  navBalances: 'بیلانس نمایندگان',
  navSettlements: 'تسویه‌حساب‌ها',
  navBranches: 'مدیریت شعبات',
  navFinancialControl: 'کنترول مالی و تفتیش',
  navCurrencies: 'نرخ اسعار و بازار',
  navRates: 'تابلوی زنده نرخ‌ها',
  navRateHistory: 'تاریخچه نرخ‌ها',
  navExposure: 'ریسک اسعار',
  navAccounting: 'حسابداری و روزنامچه',
  navLedger: 'دفتر کل (لجر)',
  navProfitLoss: 'مفاد و ضرر',
  navExpenses: 'مصارفات عملیاتی',
  navReconciliation: 'تطبیق حساب و مغایرت',
  navReports: 'گزارشات مدیریتی',
  navGovernance: 'امنیت و نظارت',
  navAudit: 'ردپای امنیتی و نظارت',
  navAdministration: 'تنظیمات و ادمین',
  navUsers: 'کاربران سیستم',
  navRoles: 'صلاحیت‌ها و نقش‌ها',
  navPermissions: 'سطوح دسترسی',
  navSettings: 'تنظیمات عمومی',
  navSecurity: 'امنیت و نشست‌ها',

  roleCashier: 'صراف / متصدی نقده',
  roleManager: 'مدیر عمومی',
  roleOwner: 'مالک / شریک',
  roleAccountant: 'حسابدار',
  roleAuditor: 'تفتیش / ناظر',
  roleAdmin: 'ادمین سیستم',

  themeMode: 'حالت تم',
  themeLight: 'روشن معیاری',
  themeDark: 'تاریک پرو الیت',

  commandCenter: 'مرکز قومانده عملیاتی صرافی',
  liveVaultBadge: 'خزینه لحظه‌ای',
  operatorMode: 'حالت متصدی فعال',
  cashVarianceDetected: 'مغایرت نقدی ثبت شد',
  cashVarianceDesc: 'شمارش فوری نقده و بررسی مدیر الزامی است.',
  pendingApprovals: 'حواله‌های در انتظار تأیید',
  pendingApprovalsDesc: 'فراتر از حد نصاب شعبه است. تأیید مدیر دوم نیاز است.',
  totalVolumeUSD: 'مجموع حجم روزانه (معادل دالر)',
  vaultReserves: 'مجموع موجودی خزینه‌ها',
  activeDrawers: 'صندوق‌های فعال شعبه',
  auditCashbox: 'تفتیش صندوق',
  hawalaDesk: 'میز حواله‌جات',
  exchangeTerminalF2: 'ترمینال صرافی (F2)',
  recentTransactions: 'معاملات اخیر ارزی و حواله',
  viewAll: 'مشاهده همه',
  drawersLabel: 'صندوق',
  allBalanced: 'تمام صندوق‌ها متوازن هستند',
  pendingPayout: 'آماده پرداخت',

  exchangeTitle: 'ترمینال تبادله ارز',
  exchangeSubtitle: 'محیط سریع اجرای معاملات ارزی صرافی با قابلیت تراز لحظه‌ای',
  buyCurrency: 'خرید (از مشتری)',
  sellCurrency: 'فروش (به مشتری)',
  buyModeButton: 'خرید اسعار (دریافت اسعار خارجی)',
  sellModeButton: 'فروش اسعار (پرداخت اسعار خارجی)',
  selectCustomer: 'انتخاب مشتری',
  walkInCustomer: 'مشتری بدون حساب (نقدی)',
  presetAmountLabel: 'مبلغ سریع',
  appliedExchangeRate: 'نرخ اعمال شده',
  customRateOverride: 'تغییر دستی نرخ',
  resetForm: 'پاک کردن فورم',
  customerReceivesNet: 'قابل پرداخت به مشتری (خالص)',
  customerPaysNet: 'دریافتی از مشتری (خالص)',
  amountToSell: 'مقدار فروش',
  amountToBuy: 'مقدار خرید',
  exchangeRate: 'نرخ اجرا',
  marketRate: 'نرخ مرجع بازار',
  fee: 'کمیشن معامله',
  customerReceives: 'مشتری دریافت می‌کند',
  customerGives: 'مشتری پرداخت می‌کند',
  reviewTransaction: 'بازبینی معامله',
  confirmTransaction: 'تأیید و اجرای قطعی معامله',
  newExchange: 'معامله جدید',
  printReceipt: 'چاپ سند رسمی',
  viewDetails: 'مشاهده جزئیات کامل',
  transactionSuccess: 'معامله با موفقیت ثبت روزنامچه گردید',
  rateTimestamp: 'زمان قفل نرخ',
  sourceAmount: 'مبلغ پرداختی مشتری',
  destinationAmount: 'مبلغ دریافتی مشتری',
  thermalReceipt: 'سند حرارتی (۸۰ میلی‌متری)',
  standardReceipt: 'فاکتور مکمل A4',
  invalidAmount: 'مبلغ نامعتبر',
  invalidAmountDesc: 'لطفاً مبلغ اسعار خارجی را بیشتر از صفر وارد نمایید.',
  txAuthorized: 'معامله تأیید و ثبت شد',
  txAuthorizedDesc: 'سند با موفقیت به روزنامچه و صندوق ثبت گردید.',
  txRejected: 'معامله رد گردید',
  txReviewTitle: 'بازبینی معامله و قفل مالی',
  txReviewNotice: 'مشخصات مشتری، ارقام اسعار، نرخ اعمال‌شده و اثرات نقدی شعبه را قبل از نهایی‌سازی بررسی فرمایید.',
  idempotencyKey: 'کلید یکتایی مالی',
  executingTrader: 'صراف اجراکننده',
  counterparty: 'طرف معامله / مشتری',
  paymentChannel: 'کانال پرداخت',
  cashDesk: 'باجه نقدی حضوری',

  remittanceTitle: 'عملیات حواله‌جات و صرافی',
  remittanceSubtitle: 'شبکه تبادلات پولی بین‌شهری و بین‌المللی با ضریب اطمینان بالا',
  newHawala: 'ثبت حواله جدید',
  payoutHawala: 'پرداخت حواله',
  sender: 'مشخصات فرستنده',
  receiver: 'مشخصات گیرنده',
  senderPhone: 'شماره تماس فرستنده',
  receiverPhone: 'شماره تماس گیرنده',
  originBranch: 'شعبه مبدأ',
  destinationAgent: 'نماینده / شعبه پرداخت‌کننده',
  sendAmount: 'مبلغ اصل حواله',
  payoutAmount: 'مبلغ قابل پرداخت به گیرنده',
  hawalaCode: 'کد امنیتی حواله',
  secretPin: 'کد محرمانه تأیید',
  verifyAndPayout: 'اجرای پرداخت حواله',
  remittanceStatus: 'وضعیت حواله',
  commission: 'کمیشن و کارمزد',
  pendingApproval: 'در انتظار تأیید',
  approved: 'تأیید شده و آماده',
  disbursed: 'پرداخت شده',
  rejected: 'رد شده',

  cashboxTitle: 'تطبیق و تراز صندوق نقدی',
  cashboxSubtitle: 'نظارت لحظه‌ای بر دخل نقدی شعبه و تراز اسکناس‌های فیزیکی',
  currentBalance: 'موجودی ثبت شده در سیستم',
  expectedBalance: 'موجودی انتظاری',
  physicalBalance: 'شمارش فیزیکی دخل',
  difference: 'مغایرت نقدی (کسری/اضافی)',
  balanced: 'صندوق کاملاً متوازن است',
  discrepancy: 'مغایرت در صندوق شناسایی شد',
  cashIn: 'رسید نقدی (ورود به صندوق)',
  cashOut: 'برد نقدی (خروج از صندوق)',
  interBranchTransfer: 'انتقال بین شعبات',
  denominationCounter: 'شمارش ریز اسعار و بانکنوت‌ها',
  startCount: 'تفتیش و شمارش نقدینگی',
  reconcileCashbox: 'ثبت نهایی تطبیق صندوق',
  investigationNotes: 'یادداشت اجباری بررسی مغایرت',

  status: 'وضعیت',
  date: 'تاریخ',
  dateTime: 'تاریخ و زمان',
  reference: 'شماره سند',
  type: 'نوع معامله',
  actions: 'عملیات',
  search: 'جستجو',
  filter: 'فیلتر',
  clearFilters: 'پاک کردن فیلترها',
  exportCsv: 'خروجی اکسل (CSV)',
  print: 'چاپ سند',
  save: 'ذخیره تغییرات',
  cancel: 'انصراف',
  approve: 'تأیید',
  reject: 'رد درخواست',
  reverse: 'درخواست ابطال معامله',
  reverseConfirmation: 'پروتکل ابطال مالی: سند تعدیلی معکوس در سیستم حسابداری ثبت خواهد شد.',
  idempotentProcessing: 'بررسی عدم تکرار معامله و قفل امنیتی روزنامچه...',
  warningNotice: 'توجه مالی: ثبت نهایی معامله مستقیماً بر موجودی نقدی شعبه و دفاتر کل تأثیر می‌گذارد.',
  refresh: 'تازه‌سازی اطلاعات',
  close: 'بستن',
  back: 'بازگشت',
  details: 'مشاهده جزئیات',
  notes: 'یادداشت‌های عملیاتی',
  total: 'مجموع',
  currency: 'واحد پول',
  amount: 'مقدار / مبلغ',
  rate: 'نرخ معامله',
  time: 'ساعت',
  user: 'متصدی',
  success: 'عملیات با موفقیت انجام شد',
  error: 'خطای سیستمی',
  all: 'همه موارد',
  loading: 'در حال بارگذاری اطلاعات...',
  noResults: 'هیچ سندی مطابق با معیار انتخابی یافت نشد.',

  ratesTitle: 'تابلوی رسمی نرخ اسعار',
  ratesSubtitle: 'تنظیم و مدیریت نرخ اسعار بر مبنای د افغانستان بانک و بازار سرای شهزاده',
  liveRates: 'نرخ‌های لحظه‌ای',
  rateHistory: 'تاریخچه تغییرات نرخ',
  rateSpread: 'اسپرد (تفاوت خرید و فروش)',
  rateMid: 'نرخ میانه',
  rateFreshness: 'تازگی نرخ',
  rateSource: 'مرجع نرخ',
  rateStatus: 'وضعیت نرخ',
  statusLive: 'زنده و فعال',
  statusStale: 'قدیمی (بیشتر از ۳۰ دقیقه)',
  statusOffline: 'قطع ارتباط (بیشتر از ۳ ساعت)',
  sourceCentralBank: 'بانک مرکزی (د افغانستان بانک)',
  sourceMarket: 'شاخص بازار آزاد',
  sourceDealer: 'تنظیم دستی صراف',
  sourceBranch: 'تأیید شده شعبه',
  editRate: 'به‌روزرسانی نرخ',
  rateReason: 'دلیل تغییر نرخ / نوسان بازار',
  effectiveUntil: 'معتبر تا تاریخ',
  previousRate: 'نرخ قبلی',
  newRate: 'نرخ جدید',
  rateHistoryEmpty: 'هیچ سابقه تغییری برای این اسعار ثبت نشده است.',
  marketReference: 'شاخص مرجع بازار',
  verifiedFeed: 'فید معتبر و بین‌المللی نرخ‌ها',
  operationalRate: 'نرخ اجرایی صرافی',
  syncRates: 'همگام‌سازی با بازار',
  syncingRates: 'در حال دریافت اطلاعات...',
  rateFresh: 'به‌روز و معتبر',
  rateStale: 'نیاز به به‌روزرسانی (>30m)',
  rateUnavailable: 'نامعتبر',
  autoSpread: 'اعمال قاعده مفاد خودکار',
  spreadMargin: 'حاشیه مفاد (اسپرد)',
  referenceDisclaimer: 'نرخ‌های مرجع بر اساس داده‌های زنده ExchangeRate-API می‌باشد. صرافی برای معاملات حضوری خود نرخ‌های مستقل اعمال می‌نماید.',
  anomalyDetected: 'هشدار نوسان شدید بازار (>15%)',
  spreadVsMarket: 'تفاوت با نرخ بازار',
  pair: 'جفت اسعار',
  marketBenchmark: 'نرخ مرجع بازار',
  operationalBuy: 'خرید صرافی',
  operationalSell: 'فروش صرافی',
  dealerSpread: 'اسپرد معامله',

  liveChartHeader: 'گراف زنده و لحظه‌ای نرخ اسعار',
  liveChartSubtitle: 'مشاهدات واقعی و لحظه‌ای ثبت شده از فید معتبر بازار',
  liveObservations: 'مشاهدات زنده ثبت‌شده',
  monitoringFeed: 'در حال دریافت اطلاعات زنده از فید بازار',
  insufficientData: 'در حال جمع‌آوری مشاهدات زنده برای این بازه زمانی.',
  timeRange1H: '۱ساعت',
  timeRange4H: '۴ساعت',
  timeRange1D: '۱روز',
  timeRange1W: '۱هفته',
  timeRange1M: '۱ماه',
  twentyFourHourChange: 'تغییرات ۲۴ ساعته',
  lastObservation: 'آخرین مشاهده ثبت شده',
  noObservationsYet: 'در انتظار دریافت نوبت بعدی اطلاعات بازار.',
  viewPairChart: 'مشاهده گراف جفت اسعار',

  reportsTitle: 'گزارشات جامع مالی و مدیریتی',
  reportsSubtitle: 'تحلیل نقدینگی، وضعیت اسعار و اسناد مالی قابل ارائه به نظارت',
  dailyPosition: 'تراز نقدینگی روزانه',
  currencyExposure: 'وضعیت ریسک اسعار',
  profitLoss: 'صورت حساب مفاد و ضرر',
  trialBalance: 'بیلانس آزمایشی',
  totalHoldings: 'مجموع دارایی‌های نقدی',
  longPosition: 'وضعیت فزونی (Long)',
  shortPosition: 'وضعیت کسری (Short)',
  neutralPosition: 'متوازن و بدون ریسک',
  exportReport: 'دریافت خروجی گزارش رسمی',

  transactionsTitle: 'دفتر کل معاملات و تسویه‌حساب',
  transactionsSubtitle: 'ثبت جامع و لحظه‌ای کلیه تراکنش‌های نقدی، ارزی و حواله‌جات',
  allTransactions: 'تمام معاملات',
  reverseTransaction: 'ابطال معامله',
  reversalReason: 'علت و توجیه ابطال',
  complianceStatus: 'وضعیت انطباق و نظارت',

  errRateExpired: 'اعتبار نرخ اسعار منقضی شده است. لطفاً نرخ‌های جدید را دریافت نمایید.',
  errInsufficientCash: 'موجودی نقده صندوق شعبه برای این پرداخت کافی نمی‌باشد.',
  errCustomerNotFound: 'مشتری مورد نظر یافت نشد.',
  errIdempotency: 'معامله تکراری با همین مشخصات شناسایی شد.',

  // Extended UI Keys
  variance: 'مغایرت',
  confirm: 'تأیید',
  customer: 'مشتری',
  transactionLedger: 'دفتر معاملات',
  marketRates: 'نرخ‌های بازار',
  fullBoard: 'تابلوی کامل',
  statusActive: 'فعال',
  voucherRef: 'شماره سند',
  cashier: 'صراف / متصدی',
  give: 'پرداختی مشتری',
  receive: 'دریافتی مشتری',
  appliedRate: 'نرخ اعمال شده',
  cashbox: 'صندوق',
  approvals: 'تأییدات',
  settlement: 'تسویه‌حساب',
  discrepancies: 'مغایرت‌ها',
  auditPending: 'در انتظار تفتیش',
  receiverName: 'نام گیرنده',
  fatherName: 'نام پدر',
  secretCode: 'کد محرمانه / پین',
  newRemittance: 'حواله جدید',
  senderName: 'نام فرستنده',
  destination: 'مقصد',
  agents: 'نمایندگان',
  exchange: 'تبادله',
  exchangeDetails: 'جزئیات تبادله',
  account: 'حساب مالی',
  navAdmin: 'ادمین و مدیریت امنیت',
  limit: 'سقف اعتبار',

  // System Security & Header
  sslPinningActive: 'رمزنگاری امن SSL فعال',
  allBranches: 'تمام شعبات',

  // Status Badges
  statusCompleted: 'تکمیل شده',
  statusPendingApproval: 'در انتظار تایید',
  statusPendingReview: 'در انتظار بررسی',
  statusPending: 'در انتظار',
  statusDraft: 'پیش‌نویس',
  statusInvestigating: 'تحت بررسی',
  statusDiscrepancy: 'دارای مغایرت',
  statusBalanced: 'تراز شده',
  statusVerified: 'تصدیق شده',
  statusRejected: 'رد شده',
  statusCancelled: 'لغو شده',
  statusReversed: 'مسترد شده',
  statusAuthorized: 'مجاز شده',
  statusResolved: 'حل شده',
  statusApprovedAdjustment: 'تعدیل تایید شده',

  // Transaction Detail & Ledger
  financialRecord: 'سند مالی معامله',
  copyRef: 'کاپی شماره معامله',
  copied: 'کاپی شد',
  tenderedInflow: 'ورودی نقدی (پرداخت مشتری)',
  disbursedOutflow: 'خروجی نقدی (دریافت مشتری)',
  teller: 'صراف / متصدی',
  operationNotes: 'یادداشت‌های معامله',
  auditComplianceTrail: 'ردیابی تفتیش و انطباق',
  ledgerAccountingPosting: 'ثبت در ژورنال و دفتر کل',
  accountCodeAndTitle: 'کد و عنوان حساب',
  debit: 'دبیت (بدهکار)',
  credit: 'کردیت (بستانکار)',
  printAuditedSlip: 'چاپ سند رسمی تفتیش',
  reversalReasonRequired: 'دلیل استرداد الزامی است',
  reversalReasonPlaceholder: 'دلیل رسمی استرداد جهت تفتیش را وارد نمایید...',
  executeReversal: 'اجرای استرداد معامله',
  reversalConfirmNotice: 'سند معکوس در دفتر کل ثبت خواهد شد. این عملیات غیرقابل بازگشت است.',
  searchTxPlaceholder: 'جستجوی شماره معامله، مشتری، صراف...',
  period: 'دوره زمانی',
  today: 'امروز',
  last7Days: '۷ روز اخیر',
  allTime: 'کل دوره',
  inflow: 'ورودی',
  outflow: 'خروجی',
  noTransactionsFound: 'هیچ معامله‌ای با فیلترهای انتخابی یافت نشد.',

  // Exchange Terminal & Modals
  quickPreset: 'مقادیر سریع',
  noCustomerFound: 'مشتری یافت نشد',
  branchLocation: 'موقعیت شعبه',
  tel: 'شماره تماس',
  teller1: 'میز شماره ۱ صرافی',
  signedReceiptProof: 'این رسید سند رسمی و معتبر تبادله اسعار می‌باشد.',
  customerSignature: 'امضای مشتری',
  cashierSeal: 'مهر و امضای صراف',
  verifiedReceipt: 'امضای دیجیتال سیستم • همگام با دفتر کل',
  confirmPhysicalCashAgreement: 'تایید می‌گردد که نقدینگی فیزیکی دقیقاً شمارش شده و توافق مشتری اخذ گردید.',
  idempotencyGuardActive: 'محافظت از ثبت تکراری فعال است • ثبت قطعی و غیرقابل بازگشت',
  txSuccessNotice: 'معامله با موفقیت تایید و در دفاتر ثبت گردید',
  candlestickView: 'نمودار شمعی (OHLC)',
  lineView: 'نمودار خطی',
  openPrice: 'آغاز',
  highPrice: 'بالاترین',
  lowPrice: 'پایین‌ترین',
  closePrice: 'پایان',

  // Customers & KYC
  customersSubtitle: 'مرکز ثبت هویت KYC، تذکره، بیلانس و حدود اعتباری مشتریان',
  searchCustomerPlaceholder: 'جستجوی نام مشتری، کد (CUST-...) یا شماره تلفن...',
  totalKycRegistered: 'مجموع مشتریان تایید شده',
  corporateTraders: 'مشتریان تجاری / شرکتی',
  totalBalanceUSD: 'مجموع بیلانس (دالر)',
  noCustomersMatch: 'هیچ مشتری با این مشخصات یافت نشد.',
  onboardCustomer: 'ثبت مشتری جدید',
  tazkiraId: 'نمبر تذکره یا پاسپورت',
  accountType: 'نوعیت حساب',
  individual: 'انفرادی / حقیقی',
  corporate: 'تجاری / شرکتی',

  // Agents & Counterparties
  agentsSubtitle: 'حسابات تسویه‌حساب نمایندگان حواله، حدود اعتباری و موازنه شهری',
  netReceivable: 'طلب صرافی از نماینده',
  netPayable: 'بدهی صرافی به نماینده',
  settleBalance: 'تسویه حساب',
  settlementMethod: 'روش تسویه حساب',
  contraClearing: 'تهاتر و تصفیه متقابل',
  bankWire: 'انتقال بانکی یا حواله‌ای',

  // Accounting & Reports
  accountingSubtitle: 'دفتر روزنامه دوبل، جدول حساب‌ها (COA)، بیلانس آزمایشی و سود و زیان',
  pnl: 'سود و زیان (P&L)',
  chartOfAccounts: 'جدول کل حساب‌ها (COA)',
  operatingPnlYtd: 'صورت سود و زیان عملیاتی (از ابتدای سال)',
  revenueStreams: 'منابع عواید',
  netOperatingMargin: 'حاشیه سود خالص عملیاتی',
  totalSystemExposure: 'مجموع ریسک اسعار سیستم (معادل دالر)',
  prudentialCompliance: 'رعایت مقررات احتیاطی',
  withinDabThresholds: 'مطابق معیارات د افغانستان بانک (کمتر از ۲۰٪ در یک دارایی)',
  portfolioPercent: 'فیصدی پورتفولیو',
  statusCompliant: 'مطابق مقررات',

  // Reconciliation & Cash Count
  reconciliationSubtitle: 'شمارش پایان روز نقدینه، تایید خزانه، بررسی مغایرت‌ها و تایید مدیریت',
  varianceAudit: 'تطبیق صندوق و تفتیش مغایرت فیزیکی',
  recountAndClear: 'شمارش مجدد مطابقت دارد (رفع مغایرت)',
  glWriteoff: 'ثبت در حساب کسری/اضافی صندوق (دفتر کل)',
  resolveDiscrepancy: 'حل و تسویه مغایرت',

  // Audit & Administration
  auditSubtitle: 'ثبت تغییرناپذیر تمام اقدامات کاربران، تغییرات نرخ، استردادها و تفتیش',
  adminSubtitle: 'تفکیک وظایف و اختیارات، مشخصات کارمندان و سطوح دسترسی',
  activeOperators: 'اپراتورهای فعال سیستم و نقش‌های تخصیص‌یافته',
  segregationMatrix: 'ماتریس تفکیک وظایف و امنیت مالی',
  capability: 'صلاحیت عملیاتی',
  authorized: 'مجاز',

  // Security & Hardening
  securityTitle: 'امنیت عملیاتی سیستم و ایمن‌سازی ایستگاه کاری',
  securitySubtitle: 'امنیت پیشرفته بانکی: انقضای نشست، محافظت از ارسال مجدد و محدودیت IP',
  interfaceDisplayTheme: 'حالت تم نمایشی سیستم',
  cleanLightMode: 'حالت روشن استاندارد',
  cleanLightModeDesc: 'فضای کاری استاندارد با کنتراست بالا برای استفاده در روشنایی روز.',
  proEliteDarkMode: 'حالت تاریک حرفه‌ای (Elite)',
  proEliteDarkModeDesc: 'محیط تاریک مخصوص صرافان با پس‌زمینه تیره و کاهش خستگی چشم.',
  sessionLock: 'قفل خودکار نشست در صورت عدم فعالیت',
  requireDualApproval: 'الزام تایید دومرحله‌ای مدیر برای معاملات کلان (بیش از ۵٬۰۰۰ دالر)',
  enforceIpWhitelist: 'اعمال محدودیت شبکه محلی و آدرس IP مجاز شعبه',
  applySecurityPolicy: 'ذخیره و اعمال پالیسی امنیتی',

  // Command Palette & Notifications
  openExchangeTerminal: 'ترمینال تبادله اسعار',
  startHawala: 'ثبت حواله جدید',
  cashboxBalancing: 'شمارش و تراز فیزیکی صندوق',
  viewMarketBoard: 'مشاهده تابلوی نرخ‌های زنده بازار',
  switchToDark: 'تغییر به حالت تاریک حرفه‌ای',
  switchToLight: 'تغییر به حالت روشن استاندارد',
  notificationSubtitle: 'تاییدات فوری، مغایرت‌های نقدی و هشدارهای امنیتی',
  markAllRead: 'علامت‌گذاری همه به عنوان خوانده‌شده',
  noNotifications: 'هیچ اعلانیه‌ای وجود ندارد.',

  identityDocument: 'سند هویت / تذکره',
  trader: 'تاجر / معامله‌دار',
  agent: 'نماینده / کارگزار',
  statusInvalid: 'ورودی نامعتبر',
  actionFailed: 'عملیات ناموفق بود',
  noResultsFound: 'هیچ ریکاردی یافت نشد',
  source: 'مبدأ / منبع',
  spread: 'تفاوت نرخ (اسپرد)',
  securityLogs: 'گزارش‌های نظارتی و امنیتی',
  highValueWarning: 'هشدار معاملات مبالغ بالا (DAB)',
  marketVolatilityNotice: 'توجه: نرخ‌های بازار نشان‌دهنده مرجع لحظه‌ای سرای شهزاده است',
  saveRate: 'ثبت نرخ عملیاتی',
  recountClear: 'شمارش مجدد و تصفیه',
  journalAdjustment: 'ثبت تعدیل روزنامچه',
  verificationCode: 'کد تایید / رمز',
  auditStatus: 'وضعیت تفتیش',
  usdEquivalent: 'معادل دالری',
  grossProfit: 'مفاد ناخالص',
  spreadRate: 'نرخ تفاوت (مارجین)',
  commissionFee: 'کارمزد / کمیشن',
  expenses: 'مصارف عملیاتی',
  complianceOfficer: 'مسئول انطباق و نظارت',
  saveChanges: 'ذخیره تغییرات',
  generalLedger: 'دفتر کل',
  hawalaSend: 'ارسال حواله',
  hawalaPayout: 'تادیات حواله',
  referenceNumber: 'شماره مرجع / رفرنس',
  page: 'صفحه',
  of: 'از',
  previous: 'قبلی',
  next: 'بعدی',

  profitAndLoss: 'صورت مفاد و ضرر',
  revenue: 'عواید',
  commissionShare: 'سهم کارمزد و کمیشن',
  totalTradeVolume: 'مجموع حجم معاملات',
  netIncome: 'درآمد خالص عملیاتی',
  hawalaCorridors: 'کریدورهای فعال حواله',
  receivables: 'طلبکاری‌ها (دریافتنی)',
  payables: 'بدهکاری‌ها (پرداختنی)',
  handover: 'تحویل و تسلیمی نقد',
  actionReversal: 'فسخ و برگشت معامله',
};

const psDict: TranslationDict = {
  appName: 'خان صرافي',
  appSubtitle: 'د اسعارو د تبادلې او حوالو جامع سیستم',
  searchPlaceholder: 'د پیرودونکي، د معاملي نمبر (TX/HW)، استازي یا څانګې لټون... (Ctrl + K)',
  online: 'فعال او له شبکې سره نښلول شوی',
  offline: 'آفلاین حالت',
  role: 'د کارونکي رول',
  branch: 'فعاله څانګه',
  operator: 'صراف / متصدي',
  notifications: 'خبرتیاوې',
  quickActions: 'چټک عملیات',
  vaultHoldLabel: 'د خزانې شتون',
  developerLabel: 'جوړونکی',
  phoneLabel: 'د اړیکې شمېره',
  openNavMenu: 'د غورنۍ خلاصول',
  openNotifications: 'خبرتیاوې خلاصول',
  switchTheme: 'د تم بدلول',
  reviewBadge: 'کتنه',
  pendingBadge: 'په تمه',

  navOverview: 'عمومي لید',
  navDashboard: 'کاري ډشبورډ',
  navOperations: 'د صرافۍ عملیات',
  navExchange: 'د اسعارو تبادله',
  navRemittance: 'حوالې او لېږل',
  navCashbox: 'نغدي صندوق او خزانه',
  navTransfers: 'د څانګو ترمنځ لېږد',
  navApprovals: 'د مدیرانو تاییدات',
  navTransactionLedger: 'د معاملو عمومي دفتر',
  navEntities: 'د معاملې اړخونه او همکاران',
  navCustomers: 'پیرودونکي او حسابونه',
  navAccounts: 'مالي حسابونه',
  navKyc: 'د هویت تثبیت او اسناد',
  navAgents: 'استازي او همکاران',
  navBalances: 'د استازو بیلانس',
  navSettlements: 'حساب پاکول',
  navBranches: 'د څانګو مدیریت',
  navFinancialControl: 'مالي کنټرول او تفتیش',
  navCurrencies: 'د اسعارو بیې او بازار',
  navRates: 'د بیو ژوندۍ تخته',
  navRateHistory: 'د بیو تاریخچه',
  navExposure: 'د اسعارو خطر',
  navAccounting: 'حسابداري او روزنامچه',
  navLedger: 'عمومي لجر (دفتر)',
  navProfitLoss: 'ګټه او تاوان',
  navExpenses: 'عملیاتي لګښتونه',
  navReconciliation: 'د حسابونو تطبیق',
  navReports: 'مدیریتي راپورونه',
  navGovernance: 'امنیت او څارنه',
  navAudit: 'امنیتي څارنه او پلټنه',
  navAdministration: 'تنظیمات او اډمین',
  navUsers: 'د سیسټم کاروونکي',
  navRoles: 'صلاحیتونه او رولونه',
  navPermissions: 'د لاسرسي کچې',
  navSettings: 'عمومي تنظیمات',
  navSecurity: 'امنیت او ناستې',

  roleCashier: 'صراف / نغدي کارکوونکی',
  roleManager: 'عمومي مدیر',
  roleOwner: 'مالک / شریک',
  roleAccountant: 'حسابدار',
  roleAuditor: 'څارونکی / مفتش',
  roleAdmin: 'د سیسټم اډمین',

  themeMode: 'د تم ډول',
  themeLight: 'معیاري روښانه',
  themeDark: 'پرو ایلیټ تیاره',

  commandCenter: 'د عملیاتو قومانده مرکز',
  liveVaultBadge: 'د خزانې ژوندۍ شمېرنه',
  operatorMode: 'د فعال متصدي حالت',
  cashVarianceDetected: 'نغدي توپیر ثبت شو',
  cashVarianceDesc: 'د نغدو پیسو سملاسي شمېرنه او د مدیر پلټنه اړینه ده.',
  pendingApprovals: 'د تایید په تمه حوالې',
  pendingApprovalsDesc: 'د څانګې له حد څخه پورته ده. دویم تایید ته اړتیا لري.',
  totalVolumeUSD: 'ټول ورځنی حجم (د ډالر معادل)',
  vaultReserves: 'د خزانو ټوله شتمني',
  activeDrawers: 'د څانګې فعال صندقونه',
  auditCashbox: 'د صندوق پلټنه',
  hawalaDesk: 'د حوالې څانګه',
  exchangeTerminalF2: 'د اسعارو ترمینل (F2)',
  recentTransactions: 'وروستۍ نغدي او د حوالې معاملې',
  viewAll: 'ټول کتل',
  drawersLabel: 'صندوقونه',
  allBalanced: 'ټول صندوقونه برابر دي',
  pendingPayout: 'تادیې ته چمتو',

  exchangeTitle: 'د اسعارو تبادلې ترمینل',
  exchangeSubtitle: 'د چټک او باوري نغدي تبادلې او تراز سیسټم',
  buyCurrency: 'پیرودل (له پیرودونکي)',
  sellCurrency: 'پلورل (پیرودونکي ته)',
  buyModeButton: 'پیرودل (د بهرنیو اسعارو ترلاسه کول)',
  sellModeButton: 'پلورل (د بهرنیو اسعارو ورکول)',
  selectCustomer: 'پیرودونکی وټاکئ',
  walkInCustomer: 'عادي پیرودونکی (نغدي)',
  presetAmountLabel: 'چټک مقدار',
  appliedExchangeRate: 'تطبیق شوی نرخ',
  customRateOverride: 'په لاسي ډول د نرخ بدلون',
  resetForm: 'فورمه پاکول',
  customerReceivesNet: 'پېرودونکي ته ورکول کېدونکي (خالص)',
  customerPaysNet: 'له پېرودونکي څخه ترلاسه کېدونکي (خالص)',
  amountToSell: 'د پلور اندازه',
  amountToBuy: 'د پیرود اندازه',
  exchangeRate: 'د معاملې بیه',
  marketRate: 'د بازار بیه',
  fee: 'د معاملې فیس',
  customerReceives: 'پیرودونکی ترلاسه کوي',
  customerGives: 'پیرودونکی تادیه کوي',
  reviewTransaction: 'معامله وڅارئ',
  confirmTransaction: 'معامله تایید او ثبت کړئ',
  newExchange: 'نوې معامله',
  printReceipt: 'رسمي رسید چاپول',
  viewDetails: 'بشپړ مالومات کتل',
  transactionSuccess: 'معامله په بریالیتوب سره ثبت شوه',
  rateTimestamp: 'د بیې د قفل وخت',
  sourceAmount: 'ورکول شوې نغدې پیسې',
  destinationAmount: 'ترلاسه کېدونکې پیسې',
  thermalReceipt: 'حرارتي رسید (۸۰ ملي‌متري)',
  standardReceipt: 'پوره A4 رسید',
  invalidAmount: 'ناسم مقدار',
  invalidAmountDesc: 'مهرباني وکړئ د بهرنیو اسعارو اندازه له صفر څخه زیاته دننه کړئ.',
  txAuthorized: 'معامله تایید او ثبت شوه',
  txAuthorizedDesc: 'سند په بریالیتوب سره په حساب او صندوق کې ثبت شو.',
  txRejected: 'معامله رد شوه',
  txReviewTitle: 'د معاملې ارزونه او مالي قفل',
  txReviewNotice: 'د پیرودونکي معلومات، د اسعارو مقدار، تطبیق شوی نرخ او د خزانې اثرات له وروستي کولو وړاندې وڅارئ.',
  idempotencyKey: 'د معاملې ځانګړی کوډ',
  executingTrader: 'اجرا کوونکی صراف',
  counterparty: 'د معاملې اړخ / پېرودونکی',
  paymentChannel: 'د تادیې لاره',
  cashDesk: 'حضوري نغدي څانګه',

  remittanceTitle: 'د حوالو او لېږد عملیات',
  remittanceSubtitle: 'د ښارونو او هیوادونو ترمنځ د پیسو د لېږد خوندي شبکه',
  newHawala: 'نوې حواله ثبتول',
  payoutHawala: 'د حوالې ورکول',
  sender: 'د لیږونکي معلومات',
  receiver: 'د ترلاسه کونکي معلومات',
  senderPhone: 'د لیږونکي شمېره',
  receiverPhone: 'د ترلاسه کونکي شمېره',
  originBranch: 'اصلي څانګه',
  destinationAgent: 'تادیه کوونکی استازی / څانګه',
  sendAmount: 'د حوالې اصلي پیسې',
  payoutAmount: 'ترلاسه کونکي ته د ورکړې پیسې',
  hawalaCode: 'د حوالې پټ کوډ',
  secretPin: 'د تصدیق پټ شفر',
  verifyAndPayout: 'د حوالې پیسې ورکړئ',
  remittanceStatus: 'د حوالې حالت',
  commission: 'د لېږد کمیشن',
  pendingApproval: 'د تایید په تمه',
  approved: 'تایید شوی او چمتو',
  disbursed: 'ورکړل شوی',
  rejected: 'رد شوی',

  cashboxTitle: 'د صندوق او خزانې تراز',
  cashboxSubtitle: 'د څانګې د نغدو پیسو دوامداره څارنه او فزیکي شمېرنه',
  currentBalance: 'په سیسټم کې ثبت شتون',
  expectedBalance: 'متوقع شتون',
  physicalBalance: 'فزیکي شمېرل شوې پیسې',
  difference: 'نغدي توپیر (کموالی/زیاتوالی)',
  balanced: 'صندوق پوره برابر دی',
  discrepancy: 'په صندوق کې توپیر وموندل شو',
  cashIn: 'نغدي داخله (جمع کول)',
  cashOut: 'نغدي وتنه (ورکول)',
  interBranchTransfer: 'د څانګو ترمنځ لېږد',
  denominationCounter: 'د بانکنوټونو د ټوټو شمېرنه',
  startCount: 'فزیکي نغدي شمېرنه',
  reconcileCashbox: 'د صندوق تراز نهایی کول',
  investigationNotes: 'د توپیر د څېړنې اړین یادښت',

  status: 'حالت',
  date: 'نېټه',
  dateTime: 'نېټه او وخت',
  reference: 'د سند شمېره',
  type: 'د معاملې ډول',
  actions: 'کړنې',
  search: 'لټون',
  filter: 'فلټر',
  clearFilters: 'فلټرونه پاکول',
  exportCsv: 'ایکسل ترلاسه کول (CSV)',
  print: 'سند چاپول',
  save: 'بدلونونه خوندي کول',
  cancel: 'لغوه کول',
  approve: 'تاییدول',
  reject: 'ردول',
  reverse: 'د معاملې د فسخې غوښتنه',
  reverseConfirmation: 'د فسخې قانون: د محاسبې په سیستم کې به معکوس توازن ثبت شي.',
  idempotentProcessing: 'د معاملې د نه تکراریدو تصدیق روان دی...',
  warningNotice: 'مالي پاملرنه: د معاملې تایید په مستقیم ډول د څانګې په نغدو پیسو او عمومي حساب اغیزه کوي.',
  refresh: 'ارقام تازه کول',
  close: 'بندول',
  back: 'شا ته',
  details: 'مالومات کتل',
  notes: 'عملیاتي یادښتونه',
  total: 'ټول',
  currency: 'د پیسو واحد',
  amount: 'مقدار / شمېر',
  rate: 'د تبادلې بیه',
  time: 'وخت',
  user: 'متصدي',
  success: 'کړنه په بریالیتوب سره بشپړه شوه',
  error: 'د سیستم تېروتنه',
  all: 'ټول',
  loading: 'د مالوماتو راکښته کول روان دي...',
  noResults: 'د لټون سره سم اسناد ونه موندل شول.',

  ratesTitle: 'د اسعارو رسمي تخته',
  ratesSubtitle: 'د افغانستان بانک او شهزاده سرای د بازار پر بنسټ د بیو ټاکل',
  liveRates: 'ژوندۍ بیې',
  rateHistory: 'د بیو تاریخچه',
  rateSpread: 'ګټه (د پیر او پلور توپیر)',
  rateMid: 'منځنۍ بیه',
  rateFreshness: 'د بیې تازه والی',
  rateSource: 'د بیې سرچینه',
  rateStatus: 'د بیې حالت',
  statusLive: 'ژوندۍ او فعاله',
  statusStale: 'زوړ (له ۳۰ دقیقو ډېر)',
  statusOffline: 'بند (له ۳ ساعتونو ډېر)',
  sourceCentralBank: 'مرکزي بانک (د افغانستان بانک)',
  sourceMarket: 'د ازاد بازار بیه',
  sourceDealer: 'د صراف لاسي ټاکنه',
  sourceBranch: 'د څانګې تایید شوې',
  editRate: 'بیه نوې کول',
  rateReason: 'د بیې د بدلون لامل',
  effectiveUntil: 'د اعتبار پای نېټه',
  previousRate: 'پخوانۍ بیه',
  newRate: 'نوې بیه',
  rateHistoryEmpty: 'د دې اسعارو لپاره تاریخچه نه شته.',
  marketReference: 'د بازار د بیې سرچینه',
  verifiedFeed: 'د نړیوال باوري بازار بیه',
  operationalRate: 'د صرافۍ عملي بیه',
  syncRates: 'له بازار سره تازه کول',
  syncingRates: 'تازه کیږي...',
  rateFresh: 'تازه او باوري',
  rateStale: 'نوې کولو ته اړتیا لري (>30m)',
  rateUnavailable: 'ناسم',
  autoSpread: 'خپلسره د ګټې اندازه ټاکل',
  spreadMargin: 'د ګټې کچه (سپریډ)',
  referenceDisclaimer: 'بنسټیزې بیې د ExchangeRate-API د ژوندۍ څارنې پر بنسټ دي. صرافي د حضوري راکړې ورکړې لپاره خپلې بیې کاروي.',
  anomalyDetected: 'د بازار د لوی بدلون خبرداری (>15%)',
  spreadVsMarket: 'له بازار سره توپیر',
  pair: 'د اسعارو جوړه',
  marketBenchmark: 'د بازار بنسټیز نرخ',
  operationalBuy: 'د صرافۍ پیرود',
  operationalSell: 'د صرافۍ پلور',
  dealerSpread: 'د صرافۍ ګټه (سپریډ)',

  liveChartHeader: 'د اسعارو د بیې ژوندی ګراف',
  liveChartSubtitle: 'له باوري بازار څخه د حقیقي بدلونونو ثبت',
  liveObservations: 'ثبت شوي حقیقي ارقام',
  monitoringFeed: 'د بازار د ژوندۍ بیې ترلاسه کول روان دي',
  insufficientData: 'د دې وخت لپاره د ژوندۍ بیې ارقام راټولېږي.',
  timeRange1H: '۱ساعت',
  timeRange4H: '۴ساعت',
  timeRange1D: '۱ورځ',
  timeRange1W: '۱اونۍ',
  timeRange1M: '۱میاشت',
  twentyFourHourChange: 'د ۲۴ ساعتونو بدلون',
  lastObservation: 'وروستی ثبت شوی قیمت',
  noObservationsYet: 'د بازار د راتلونکو ارقامو په تمه.',
  viewPairChart: 'د دې اسعارو ګراف کتل',

  reportsTitle: 'مالي او مدیریتي راپورونه',
  reportsSubtitle: 'د شتمنۍ ارزونه، د اسعارو حالت او د نظارت لپاره رسمي راپورونه',
  dailyPosition: 'ورځنی نغدي توازن',
  currencyExposure: 'د اسعارو د خطر کچه',
  profitLoss: 'د ګټې او تاوان بیانیه',
  trialBalance: 'ازمایښتي بیلانس',
  totalHoldings: 'ټوله نغدي شتمني',
  longPosition: 'ډېرښت حالت (Long)',
  shortPosition: 'کمښت حالت (Short)',
  neutralPosition: 'برابر او بې خطره',
  exportReport: 'رسمي راپور ترلاسه کول',

  transactionsTitle: 'د معاملو دفتر او حساب پاکول',
  transactionsSubtitle: 'د ټولو نغدي، تبادلې او حوالو معاملو دوامداره ثبت',
  allTransactions: 'ټولې معاملې',
  reverseTransaction: 'معامله لغوه کول',
  reversalReason: 'د فسخې لامل',
  complianceStatus: 'د نظارت او قانوني اطاعت حالت',

  errRateExpired: 'د اسعارو نرخ پای ته رسیدلی. مهرباني وکړئ نوي نرخونه تازه کړئ.',
  errInsufficientCash: 'په صندوق کې د دې تادیې لپاره نغدې پیسې بسنه نه کوي.',
  errCustomerNotFound: 'پېرودونکی ونه موندل شو.',
  errIdempotency: 'ورته معامله لا دمخه ثبت شوې ده.',

  // Extended UI Keys
  variance: 'توپیر / مغایرت',
  confirm: 'تاییدول',
  customer: 'پیرودونکی',
  transactionLedger: 'د معاملو دفتر',
  marketRates: 'د بازار بیې',
  fullBoard: 'بشپړه تخته',
  statusActive: 'فعال',
  voucherRef: 'د سند شمېره',
  cashier: 'صراف / متصدي',
  give: 'ورکړل شوې پیسې',
  receive: 'ترلاسه شوې پیسې',
  appliedRate: 'تطبیق شوې بیه',
  cashbox: 'صندوق',
  approvals: 'تاییدات',
  settlement: 'حساب پاکول',
  discrepancies: 'توپیرونه',
  auditPending: 'تفتیش ته په تمه',
  receiverName: 'د اخیستونکي نوم',
  fatherName: 'د پلار نوم',
  secretCode: 'پټ کوډ / پین',
  newRemittance: 'نوې حواله',
  senderName: 'د لېږونکي نوم',
  destination: 'مقصد / منزل',
  agents: 'استازي',
  exchange: 'تبادله',
  exchangeDetails: 'د تبادلې جزئیات',
  account: 'مالي حساب',
  navAdmin: 'اداره او مالي امنیت',
  limit: 'د کریډیټ حد',

  // System Security & Header
  sslPinningActive: 'فعاله امنه SSL اړیکه',
  allBranches: 'ټولې څانګې',

  // Status Badges
  statusCompleted: 'بشپړ شوی',
  statusPendingApproval: 'د تایید په تمه',
  statusPendingReview: 'د کتنې په تمه',
  statusPending: 'په تمه',
  statusDraft: 'مسوده',
  statusInvestigating: 'تر پلټنې لاندې',
  statusDiscrepancy: 'توپیر لرونکی',
  statusBalanced: 'تراز / برابر',
  statusVerified: 'تصدیق شوی',
  statusRejected: 'رد شوی',
  statusCancelled: 'لغوه شوی',
  statusReversed: 'بېرته ګرځول شوی',
  statusAuthorized: 'مجاز شوی',
  statusResolved: 'حل شوی',
  statusApprovedAdjustment: 'تایید شوی سمون',

  // Transaction Detail & Ledger
  financialRecord: 'د معاملې مالي سند',
  copyRef: 'د معاملې شمېره کاپي کړئ',
  copied: 'کاپي شو',
  tenderedInflow: 'نغده داخله (پیرودونکي ورکړل)',
  disbursedOutflow: 'نغده وتنه (پیرودونکي واخیستل)',
  teller: 'صراف / تحویلدار',
  operationNotes: 'د معاملې یادښتونه',
  auditComplianceTrail: 'د پلټنې او اطاعت تعقیب',
  ledgerAccountingPosting: 'په ژورنال او عمومي دفتر کې ثبت',
  accountCodeAndTitle: 'د حساب کوډ او سرلیک',
  debit: 'ډیبیټ (پوروړی)',
  credit: 'کریډیټ (پور ورکوونکی)',
  printAuditedSlip: 'د تفتیش رسمي رسید چاپ کړئ',
  reversalReasonRequired: 'د بېرته ګرځولو دلیل اړین دی',
  reversalReasonPlaceholder: 'د بېرته ګرځولو رسمي لامل دلته ولیکئ...',
  executeReversal: 'معامله بېرته وګرځوئ',
  reversalConfirmNotice: 'په عمومي دفتر کې به برعکس سند ثبت شي. دا عمل نه بدلیدونکی دی.',
  searchTxPlaceholder: 'د معاملې شمېره، پیرودونکی، صراف وپلټئ...',
  period: 'موده',
  today: 'نن',
  last7Days: 'وروستۍ ۷ ورځې',
  allTime: 'ټول وخت',
  inflow: 'داخله',
  outflow: 'وتنه',
  noTransactionsFound: 'د ټاکل شویو فلټرونو سره هیڅ معامله ونه موندل شوه.',

  // Exchange Terminal & Modals
  quickPreset: 'چټک مقدارونه',
  noCustomerFound: 'پیرودونکی ونه موندل شو',
  branchLocation: 'د څانګې موقعیت',
  tel: 'د اړیکې شمېره',
  teller1: 'د صرافۍ ۱ شمېره مېز',
  signedReceiptProof: 'دا رسید د اسعارو د تبادلې رسمي او معتبر سند دی.',
  customerSignature: 'د پیرودونکي لاسلیک',
  cashierSeal: 'د صراف ټاپه او لاسلیک',
  verifiedReceipt: 'د سیستم ډیجیټل لاسلیک • له عمومي دفتر سره همغږی',
  confirmPhysicalCashAgreement: 'زه تایید کوم چې نغدې پیسې شمېرل شوي او د پیرودونکي رضایت اخیستل شوی دی.',
  idempotencyGuardActive: 'د تکراري ثبت ضد محافظ فعال دی • قطعي او نه بدلیدونکی ثبت',
  txSuccessNotice: 'معامله په بریالیتوب سره تایید او ثبت شوه',
  candlestickView: 'شمعي چارټ (OHLC)',
  lineView: 'خطي چارټ',
  openPrice: 'پیل',
  highPrice: 'لوړ',
  lowPrice: 'ټیټ',
  closePrice: 'پای',

  // Customers & KYC
  customersSubtitle: 'د KYC د پېژندنې ثبت، تذکره، بیلانس او د پیرودونکو د کریډیټ حدونه',
  searchCustomerPlaceholder: 'د پیرودونکي نوم، کوډ (CUST-...) یا د ټیلیفون شمېره وپلټئ...',
  totalKycRegistered: 'ټول راجسټر شوي پیرودونکي',
  corporateTraders: 'تجارتي / شرکتي پیرودونکي',
  totalBalanceUSD: 'ټول بیلانس (ډالر)',
  noCustomersMatch: 'د دې مشخصاتو سره هیڅ پیرودونکی ونه موندل شو.',
  onboardCustomer: 'نوی پیرودونکی ثبت کړئ',
  tazkiraId: 'د تذکرې یا پاسپورټ شمېره',
  accountType: 'د حساب ډول',
  individual: 'انفرادي / حقیقي',
  corporate: 'تجارتي / شرکتي',

  // Agents & Counterparties
  agentsSubtitle: 'د حوالې د استازو د حساب تصفیه، د اعتبار کچه او توازن',
  netReceivable: 'له استازي څخه د صرافۍ طلب',
  netPayable: 'استازي ته د صرافۍ پور',
  settleBalance: 'حساب تصفیه کړئ',
  settlementMethod: 'د حساب تصفیه کولو طریقه',
  contraClearing: 'متقابله تصفیه او تهاتر',
  bankWire: 'بانکي لېږد یا حواله',

  // Accounting & Reports
  accountingSubtitle: 'دوه ګونی ژورنال، د حسابونو جدول (COA)، آزمایښتي بیلانس او ګټه او تاوان',
  pnl: 'ګټه او تاوان (P&L)',
  chartOfAccounts: 'د حسابونو عمومي جدول',
  operatingPnlYtd: 'د عملیاتي ګټې او تاوان بیانیه (د کال له پیله)',
  revenueStreams: 'د عوایدو سرچینې',
  netOperatingMargin: 'خالصه عملیاتي ګټه',
  totalSystemExposure: 'د سیستم ټول اسعاري خطر (د ډالرو معادل)',
  prudentialCompliance: 'د بانکي احتیاطي مقرراتو رعایت',
  withinDabThresholds: 'د افغانستان بانک د مقرراتو مطابق (له ۲۰٪ کم په یوه شتمنۍ کې)',
  portfolioPercent: 'د پانګې سلنه',
  statusCompliant: 'د مقرراتو مطابق',

  // Reconciliation & Cash Count
  reconciliationSubtitle: 'د ورځې په پای کې د نغدو پیسو شمېر، د خزانې تصدیق او د توپیرونو پلټنه',
  varianceAudit: 'د صندوق تصفیه او د فزیکي توپیر تفتیش',
  recountAndClear: 'بیا شمېر سم ووت (د توپیر پاکول)',
  glWriteoff: 'په عمومي دفتر کې د کمښت/زیاتوالي ثبت',
  resolveDiscrepancy: 'د توپیر حلول',

  // Audit & Administration
  auditSubtitle: 'د کاروونکو د ټولو کړنو، د نرخ بدلونونو او تفتیش نه بدلیدونکی ثبت',
  adminSubtitle: 'د دندو جلاوالی، د کارکوونکو مشخصات او د واک کچې',
  activeOperators: 'د سیستم فعال متصدیان او ځانګړي شوي رولونه',
  segregationMatrix: 'د دندو د جلاوالي او مالي امنیت جدول',
  capability: 'عملیاتي صلاحیت',
  authorized: 'مجاز',

  // Security & Hardening
  securityTitle: 'د سیستم عملیاتي امنیت او د کاري سټیشن خوندي کول',
  securitySubtitle: 'پرمختللی بانکي امنیت: د سیشن بندول او د IP محدودیت',
  interfaceDisplayTheme: 'د ښودلو بڼه (روښانه / تیاره)',
  cleanLightMode: 'معیاري روښانه حالت',
  cleanLightModeDesc: 'د روښانه ورځې لپاره معیاري کاري چاپېریال.',
  proEliteDarkMode: 'مسلکي تیاره حالت (Elite)',
  proEliteDarkModeDesc: 'د سترګو د ساتنې او شپې د کار لپاره مسلکي تیاره بڼه.',
  sessionLock: 'د نه فعالیت په صورت کې د سیشن اتومات تړل',
  requireDualApproval: 'د لویو معاملو لپاره د مدیر دوه پړاویزه تاییدي (له ۵٬۰۰۰ ډالرو پورته)',
  enforceIpWhitelist: 'د څانګې د مجاز IP محدودیت پلي کول',
  applySecurityPolicy: 'د امنیتي پالیسۍ تطبیق',

  // Command Palette & Notifications
  openExchangeTerminal: 'د اسعارو د تبادلې ترمینل',
  startHawala: 'نوې حواله ولېږئ',
  cashboxBalancing: 'د صندوق فزیکي شمېر او برابرول',
  viewMarketBoard: 'د بازار د ژوندیو نرخونو تخته وګورئ',
  switchToDark: 'مسلکي تیاره حالت ته واړوئ',
  switchToLight: 'معیاري روښانه حالت ته واړوئ',
  notificationSubtitle: 'سملاسي تاییدونه، نغدي توپیرونه او امنیتي خبرتیاوې',
  markAllRead: 'ټول لوستل شوي په نښه کړئ',
  noNotifications: 'هیڅ خبرتیا نشته.',

  identityDocument: 'د هویت سند / تذکره',
  trader: 'سوداګر / سوداګریز',
  agent: 'استازی / صراف',
  statusInvalid: 'ناسم معلومات',
  actionFailed: 'عملیات ناکام شو',
  noResultsFound: 'هیڅ ریکارډ ونه موندل شو',
  source: 'سرچینه / مبدا',
  spread: 'د نرخ توپیر (سپریډ)',
  securityLogs: 'د امنیتي څارنې راپورونه',
  highValueWarning: 'د لوړو معاملو د څارنې خبرتیا',
  marketVolatilityNotice: 'یادونه: د بازار نرخونه د سرای شهزاده د نرخونو پر بنسټ دي',
  saveRate: 'عملیاتي نرخ ثبت کړئ',
  recountClear: 'بیا شمېرنه او تصفیه',
  journalAdjustment: 'د روزنامچې سمون ثبت کړئ',
  verificationCode: 'د تایید کوډ',
  auditStatus: 'د پلټنې حالت',
  usdEquivalent: 'د ډالرو معادل',
  grossProfit: 'ناخالصه ګټه',
  spreadRate: 'د تفاوت نرخ',
  commissionFee: 'کمیشن / حق الزحمه',
  expenses: 'عملیاتي لګښتونه',
  complianceOfficer: 'د څارنې او اطاعت مسؤل',
  saveChanges: 'بدلونونه خوندي کړئ',
  generalLedger: 'عمومي دفتر',
  hawalaSend: 'حواله لېږل',
  hawalaPayout: 'د حوالې تادیه',
  referenceNumber: 'د ریفرینس شمېره',
  page: 'پاڼه',
  of: 'له',
  previous: 'مخکینی',
  next: 'بل',

  profitAndLoss: 'د ګټې او تاوان بیانیه',
  revenue: 'عواید',
  commissionShare: 'د کمیشن او حق الزحمي برخه',
  totalTradeVolume: 'د معاملو ټولیز حجم',
  netIncome: 'خالصه عملیاتي ګټه',
  hawalaCorridors: 'د حوالې فعالې لارې (کوریډور)',
  receivables: 'ترلاسه کېدونکي (طلب)',
  payables: 'ورکړل کېدونکي (پور)',
  handover: 'نغدي تسلیمي',
  actionReversal: 'د معاملي فسخه او بېرته ګرځول',
};

export const translations: Record<Language, TranslationDict> = {
  en: enDict,
  'fa-AF': faDict,
  'ps-AF': psDict,
  da: faDict,
  ps: psDict,
};

export function normalizeLanguage(lang: string): 'en' | 'fa-AF' | 'ps-AF' {
  if (lang === 'fa-AF' || lang === 'da') return 'fa-AF';
  if (lang === 'ps-AF' || lang === 'ps') return 'ps-AF';
  return 'en';
}

export function isLanguageRTL(lang: string): boolean {
  const norm = normalizeLanguage(lang);
  return norm === 'fa-AF' || norm === 'ps-AF';
}
