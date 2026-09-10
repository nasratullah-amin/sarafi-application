export type Language = 'en' | 'da' | 'ps';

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

  // Nav
  navDashboard: string;
  navOperations: string;
  navExchange: string;
  navRemittance: string;
  navCashbox: string;
  navTransfers: string;
  navApprovals: string;
  navCustomers: string;
  navAccounts: string;
  navKyc: string;
  navAgents: string;
  navBalances: string;
  navSettlements: string;
  navBranches: string;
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
  navAudit: string;
  navAdministration: string;
  navUsers: string;
  navRoles: string;
  navPermissions: string;
  navSettings: string;
  navSecurity: string;

  // Theme
  themeMode: string;
  themeLight: string;
  themeDark: string;

  // Exchange Terminal
  exchangeTitle: string;
  exchangeSubtitle: string;
  buyCurrency: string;
  sellCurrency: string;
  selectCustomer: string;
  walkInCustomer: string;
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

  // Remittance
  remittanceTitle: string;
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

  // Cashbox
  cashboxTitle: string;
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
}

export const translations: Record<Language, TranslationDict> = {
  en: {
    appName: 'Khan Sarafi',
    appSubtitle: 'Foreign Exchange & Remittance Enterprise Platform',
    searchPlaceholder: 'Search customer, reference (TX/HW), agent, branch... (Ctrl + K)',
    online: 'Live Operational Feed',
    offline: 'Offline Mode',
    role: 'Current Role',
    branch: 'Active Branch',
    operator: 'Operator',
    notifications: 'Notifications',
    quickActions: 'Quick Actions',

    navDashboard: 'Dashboard',
    navOperations: 'Operations',
    navExchange: 'Exchange Terminal',
    navRemittance: 'Remittance / Hawala',
    navCashbox: 'Cashbox & Vaults',
    navTransfers: 'Transfers',
    navApprovals: 'Approvals Queue',
    navCustomers: 'Customers & CRM',
    navAccounts: 'Accounts',
    navKyc: 'KYC & Compliance',
    navAgents: 'Agents & Corresp.',
    navBalances: 'Agent Balances',
    navSettlements: 'Settlements',
    navBranches: 'Branches',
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
    navAudit: 'Audit Trail',
    navAdministration: 'Administration',
    navUsers: 'User Management',
    navRoles: 'Roles & RBAC',
    navPermissions: 'Permissions',
    navSettings: 'System Settings',
    navSecurity: 'Security & Sessions',

    themeMode: 'Theme Mode',
    themeLight: 'Clean Light',
    themeDark: 'Pro Elite Dark',

    exchangeTitle: 'FX Exchange Terminal',
    exchangeSubtitle: 'High-throughput cashier currency trade execution engine',
    buyCurrency: 'BUY (From Customer)',
    sellCurrency: 'SELL (To Customer)',
    selectCustomer: 'Select Customer',
    walkInCustomer: 'Walk-In Customer (Cash OTC)',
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

    remittanceTitle: 'Hawala & Remittance Operations',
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

    cashboxTitle: 'Cashbox & Vault Balancing',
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
    date: 'Date & Time',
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
  },

  da: {
    appName: 'صرافی خان',
    appSubtitle: 'سیستم جامع مدیریت معاملات اسعار و حواله‌جات',
    searchPlaceholder: 'جستجوی مشتری، شماره معامله (TX/HW)، نماینده یا شعبه... (Ctrl + K)',
    online: 'سیستم فعال و وصل به شبکه',
    offline: 'حالت آفلاین',
    role: 'نقش فعلی',
    branch: 'شعبه فعال',
    operator: 'صراف / متصدی',
    notifications: 'اطلاعیه‌ها',
    quickActions: 'عملیات سریع',

    navDashboard: 'داشبورد کاری',
    navOperations: 'عملیات صرافی',
    navExchange: 'ترمینال تبادله اسعار',
    navRemittance: 'حواله‌جات و هوله‌ها',
    navCashbox: 'صندوق نقدی و خزینه',
    navTransfers: 'انتقالات بین شعبات',
    navApprovals: 'تأییدات مدیریتی',
    navCustomers: 'مشتریان و حسابات',
    navAccounts: 'حساب‌های مالی',
    navKyc: 'احراز هویت و اسناد',
    navAgents: 'همکاران و نمایندگان',
    navBalances: 'بیلانس نمایندگان',
    navSettlements: 'تسویه‌حساب‌ها',
    navBranches: 'مدیریت شعبات',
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
    navAudit: 'ردپای امنیتی و نظارت',
    navAdministration: 'تنظیمات و ادمین',
    navUsers: 'کاربران سیستم',
    navRoles: 'صلاحیت‌ها و نقش‌ها',
    navPermissions: 'سطوح دسترسی',
    navSettings: 'تنظیمات عمومی',
    navSecurity: 'امنیت و نشست‌ها',

    themeMode: 'حالت تم',
    themeLight: 'روشن معیاری',
    themeDark: 'تاریک پرو الیت',

    exchangeTitle: 'ترمینال تبادله ارز',
    exchangeSubtitle: 'محیط سریع اجرای معاملات ارزی صرافی با قابلیت تراز لحظه‌ای',
    buyCurrency: 'خرید (از مشتری)',
    sellCurrency: 'فروش (به مشتری)',
    selectCustomer: 'انتخاب مشتری',
    walkInCustomer: 'مشتری بدون حساب (نقدی)',
    amountToSell: 'مقدار فروش',
    amountToBuy: 'مقدار خرید',
    exchangeRate: 'نرخ معامله',
    marketRate: 'نرخ مصوب بازار',
    fee: 'کمیسیون / کارمزد',
    customerReceives: 'دریافتی مشتری',
    customerGives: 'پرداختی مشتری',
    reviewTransaction: 'بازبینی معامله',
    confirmTransaction: 'تأیید نهایی و ثبت سند مالی',
    newExchange: 'معامله جدید',
    printReceipt: 'چاپ رسید معامله',
    viewDetails: 'مشاهده جزئیات سند',
    transactionSuccess: 'معامله با موفقیت در لجر ثبت شد',
    rateTimestamp: 'زمان قطعی‌سازی نرخ',
    sourceAmount: 'مبلغ ورودی',
    destinationAmount: 'مبلغ خروجی',
    thermalReceipt: 'رسید حرارتی (کوچک)',
    standardReceipt: 'رسید استاندارد A4',

    remittanceTitle: 'سیستم حواله‌جات',
    sender: 'مشخصات فرستنده',
    receiver: 'مشخصات گیرنده',
    senderPhone: 'شماره فرستنده',
    receiverPhone: 'شماره گیرنده',
    originBranch: 'شعبه مبدا',
    destinationAgent: 'نماینده / شعبه مقصد',
    sendAmount: 'مبلغ ارسالی',
    payoutAmount: 'مبلغ قابل پرداخت',
    hawalaCode: 'کد رهگیری حواله',
    secretPin: 'پین کد محرمانه',
    verifyAndPayout: 'تأیید و پرداخت حواله',
    remittanceStatus: 'وضعیت حواله',
    commission: 'کمیسیون حواله',

    cashboxTitle: 'مدیریت صندوق و خزانه',
    currentBalance: 'موجودی دفتری',
    expectedBalance: 'موجودی مورد انتظار',
    physicalBalance: 'شمارش فیزیکی پول',
    difference: 'مغایرت (کسری / اضافه)',
    balanced: 'صندوق دقیق و تراز است',
    discrepancy: 'مغایرت در موجودی صندوق',
    cashIn: 'ورود وجه (جمع)',
    cashOut: 'خروج وجه (خرج)',
    interBranchTransfer: 'انتقال وجه بین صندوق‌ها',
    denominationCounter: 'شمارش بر اساس قطعات پول',
    startCount: 'آغاز شمارش فیزیکی',
    reconcileCashbox: 'تأیید و بستن صندوق',
    investigationNotes: 'یادداشت بررسی و علت مغایرت',

    status: 'وضعیت',
    date: 'تاریخ و زمان',
    reference: 'نمبر سند',
    type: 'نوعیت',
    actions: 'عملیات',
    search: 'جستجو',
    filter: 'فیلتر',
    clearFilters: 'پاک‌کردن فیلترها',
    exportCsv: 'خروجی اکسل / CSV',
    print: 'چاپ سند',
    save: 'ثبت تغییرات',
    cancel: 'انصراف',
    approve: 'تأیید',
    reject: 'رد درخواست',
    reverse: 'درخواست ابطال معامله',
    reverseConfirmation: 'هشدار امنیتی: ابطال این معامله اسناد معکوس در دفتر کل ایجاد خواهد کرد.',
    idempotentProcessing: 'در حال بررسی قفل امنیتی معامله در سرور...',
    warningNotice: 'اخطار مالی: تأیید این معامله تعهد قطعی ایجاد نموده و بلافاصله بر صندوق تأثیر می‌گذارد.',
  },

  ps: {
    appName: 'خان صرافي',
    appSubtitle: 'د اسعارو تبادلې او حوالو مسلکي عملیاتي سیسټم',
    searchPlaceholder: 'د پېرودونکي، حوالې نمبر (TX/HW) یا استازي لټون... (Ctrl + K)',
    online: 'ژوندی عملیاتي سیسټم',
    offline: 'آفلاین حالت',
    role: 'اوسنۍ دنده',
    branch: 'فعاله څانګه',
    operator: 'صراف / متصدي',
    notifications: 'خبرتیاوې',
    quickActions: 'چټک عملیات',

    navDashboard: 'کاري ډشبورډ',
    navOperations: 'صرافي عملیات',
    navExchange: 'د اسعارو تبادله',
    navRemittance: 'حوالې او راکړه ورکړه',
    navCashbox: 'د نغدو پیسو صندوق',
    navTransfers: 'د څانګو ترمنځ لېږد',
    navApprovals: 'د تاییدۍ کتار',
    navCustomers: 'پېرودونکي او حسابونه',
    navAccounts: 'مالي حسابونه',
    navKyc: 'پېژندنه او اسناد',
    navAgents: 'استازي او همکاران',
    navBalances: 'د استازو بیلانس',
    navSettlements: 'تصفیې حسابونه',
    navBranches: 'څانګې',
    navCurrencies: 'د اسعارو نرخونه',
    navRates: 'ژوندي نرخونه',
    navRateHistory: 'د نرخونو تاریخچه',
    navExposure: 'د اسعارو خطر',
    navAccounting: 'محاسبه او روزنامچه',
    navLedger: 'عمومي لجر (دفتر)',
    navProfitLoss: 'ګټه او وټه',
    navExpenses: 'عملیاتي لګښتونه',
    navReconciliation: 'د حسابونو برابرول',
    navReports: 'راپورونه او احصائیه',
    navAudit: 'نظارت او پلټنه',
    navAdministration: 'مدیریت او اډمین',
    navUsers: 'کاروونکي',
    navRoles: 'واکونه او دندې',
    navPermissions: 'لاسرسی',
    navSettings: 'د سیسټم ترتیبات',
    navSecurity: 'امنیت او ناستې',

    themeMode: 'د تم حالت',
    themeLight: 'روښانه معیاري',
    themeDark: 'تیاره پرو ایلیټ',

    exchangeTitle: 'د بهرنیو اسعارو د تبادلې ترمینل',
    exchangeSubtitle: 'د چټک او باوري راکړې ورکړې عملیاتي ماشین',
    buyCurrency: 'پېرودل (له پېرودونکي)',
    sellCurrency: 'پلورل (پېرودونکي ته)',
    selectCustomer: 'پېرودونکی وټاکئ',
    walkInCustomer: 'عادي نغدي مراجعه کوونکی',
    amountToSell: 'د پلور اندازه',
    amountToBuy: 'د پېرود اندازه',
    exchangeRate: 'د معاملې نرخ',
    marketRate: 'د بازار رسمي نرخ',
    fee: 'کارمزد / کمېشن',
    customerReceives: 'پېرودونکی ترلاسه کوي',
    customerGives: 'پېرودونکی ورکوي',
    reviewTransaction: 'معامله وڅارئ',
    confirmTransaction: 'معامله تایید او ثبته کړئ',
    newExchange: 'نوې تبادله پیل کړئ',
    printReceipt: 'رسید چاپ کړئ',
    viewDetails: 'بشپړ مالومات وګورئ',
    transactionSuccess: 'معامله په بریالیتوب ثبت شوه',
    rateTimestamp: 'د نرخ ثبت وخت',
    sourceAmount: 'ورکړل شوې پیسې',
    destinationAmount: 'اخستل شوې پیسې',
    thermalReceipt: 'واړه حرارتي رسید',
    standardReceipt: 'معیاري A4 سند',

    remittanceTitle: 'د حوالو او پیسو لېږد',
    sender: 'لېږونکی',
    receiver: 'ترلاسه کوونکی',
    senderPhone: 'د لېږونکي شمېره',
    receiverPhone: 'د ترلاسه کوونکي شمېره',
    originBranch: 'اصلي څانګه',
    destinationAgent: 'د منزل استازی / څانګه',
    sendAmount: 'لېږل شوې پیسې',
    payoutAmount: 'د تادیې پیسې',
    hawalaCode: 'د حوالې پټ کوډ',
    secretPin: 'محرم پین کوډ',
    verifyAndPayout: 'حواله تادیه کړئ',
    remittanceStatus: 'د حوالې حالت',
    commission: 'د حوالې کمېشن',

    cashboxTitle: 'د صندوق او خزانې تراز',
    currentBalance: 'ثبت شوې نغدې پیسې',
    expectedBalance: 'اټکلي موجودي',
    physicalBalance: 'شمېرل شوې فزیکي پیسې',
    difference: 'توپیر (کمښت / ډېروالی)',
    balanced: 'صندوق برابر دی',
    discrepancy: 'په صندوق کې توپیر شته',
    cashIn: 'د پیسو ننوتل',
    cashOut: 'د پیسو وتل',
    interBranchTransfer: 'د صندوقونو ترمنځ لېږد',
    denominationCounter: 'د بانکنوټونو په اساس شمېرنه',
    startCount: 'د پیسو فزیکي شمېرنه',
    reconcileCashbox: 'صندوق تایید او وتړئ',
    investigationNotes: 'د توپیر د علت یادښتونه',

    status: 'حالت',
    date: 'نېټه او وخت',
    reference: 'د سند شمېره',
    type: 'ډول',
    actions: 'کړنې',
    search: 'لټون',
    filter: 'فلټر',
    clearFilters: 'فلټرونه پاک کړئ',
    exportCsv: 'ایکسل / CSV راایستل',
    print: 'چاپول',
    save: 'ثبتول',
    cancel: 'لغوه کول',
    approve: 'تایید',
    reject: 'ردول',
    reverse: 'د معاملې بېرته ګرځول',
    reverseConfirmation: 'امنیتي خبرداری: دا کار به په عمومي لجر کې متقابل اسناد رامنځته کړي.',
    idempotentProcessing: 'په سرور کې د امنیتي قلف ارزونه روانه ده...',
    warningNotice: 'مالي پاملرنه: د دې معاملې تایید په سمدستي توګه د څانګې نغدې پیسې بدلوي.',
  },
};
