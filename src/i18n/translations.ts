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
