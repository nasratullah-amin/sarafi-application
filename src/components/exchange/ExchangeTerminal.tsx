import React, { useState, useEffect, useMemo } from 'react';
import {
  ArrowLeftRight,
  User,
  TrendingUp,
  RotateCcw,
  Search,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { api, ExchangeRequest } from '../../services/api/apiClient';
import { CurrencyCode, CurrencyInfo, Customer, Transaction } from '../../types/finance';
import { formatAmount, formatRate, safeMultiply } from '../../utils/formatters';
import { Button } from '../common/Button';
import { TransactionReviewModal } from './TransactionReviewModal';
import { ReceiptModal } from './ReceiptModal';

export const ExchangeTerminal: React.FC = () => {
  const { currentBranch, currentUser, t, addToast, triggerRefresh, isRTL } = useApp();

  // Currencies & Customers data
  const [currencies, setCurrencies] = useState<CurrencyInfo[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);

  // Trade form state
  // Operation mode: 'BUY' (Cashier buys foreign currency from customer for AFN) or 'SELL' (Cashier sells foreign currency to customer for AFN)
  const [tradeMode, setTradeMode] = useState<'BUY' | 'SELL'>('BUY');
  const [foreignCurrency, setForeignCurrency] = useState<CurrencyCode>('USD');
  const [baseCurrency, setBaseCurrency] = useState<CurrencyCode>('AFN');

  const [foreignAmount, setForeignAmount] = useState<string>('1000');
  const [customRate, setCustomRate] = useState<string>('');
  const [fee, setFee] = useState<string>('0');

  // Customer selection
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [customerSearch, setCustomerSearch] = useState('');
  const [isCustomerDropdownOpen, setIsCustomerDropdownOpen] = useState(false);

  // Modals & Process state
  const [reviewRequest, setReviewRequest] = useState<ExchangeRequest | null>(null);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedTx, setCompletedTx] = useState<Transaction | null>(null);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);

  // Load currencies and customers
  useEffect(() => {
    api.getCurrencies().then(setCurrencies);
    api.getCustomers().then(setCustomers);
  }, []);

  const activeCurrencyInfo = useMemo(() => {
    return currencies.find(c => c.code === foreignCurrency) || currencies[0];
  }, [currencies, foreignCurrency]);

  // Market benchmark rate
  const benchmarkRate = useMemo(() => {
    if (!activeCurrencyInfo) return 1;
    return tradeMode === 'BUY' ? activeCurrencyInfo.buyRate : activeCurrencyInfo.sellRate;
  }, [activeCurrencyInfo, tradeMode]);

  // Current applied rate
  const effectiveRate = useMemo(() => {
    const parsedCustom = parseFloat(customRate);
    if (!isNaN(parsedCustom) && parsedCustom > 0) return parsedCustom;
    return benchmarkRate;
  }, [customRate, benchmarkRate]);

  // Computed totals
  const numForeign = parseFloat(foreignAmount) || 0;
  const numFee = parseFloat(fee) || 0;
  const baseAmountCalculated = useMemo(() => {
    return safeMultiply(numForeign, effectiveRate);
  }, [numForeign, effectiveRate]);

  // Handle preset clicks
  const handlePresetAmount = (amt: number) => {
    setForeignAmount(amt.toString());
  };

  // Quick reset
  const handleReset = () => {
    setForeignAmount('1000');
    setCustomRate('');
    setFee('0');
    setSelectedCustomer(null);
  };

  // Prepare Review
  const handleOpenReview = () => {
    if (numForeign <= 0) {
      addToast({
        type: 'error',
        title: t.error,
        message: `${t.amount}: ${t.statusInvalid}`,
      });
      return;
    }

    const idempotencyKey = `idem-fx-${Date.now()}-${Math.floor(Math.random() * 100000)}`;

    const req: ExchangeRequest = {
      customerId: selectedCustomer?.id,
      customerName: selectedCustomer ? selectedCustomer.name : t.walkInCustomer,
      sourceCurrency: tradeMode === 'BUY' ? foreignCurrency : baseCurrency,
      destinationCurrency: tradeMode === 'BUY' ? baseCurrency : foreignCurrency,
      sourceAmount: tradeMode === 'BUY' ? numForeign : baseAmountCalculated,
      destinationAmount: tradeMode === 'BUY' ? baseAmountCalculated : numForeign,
      rate: effectiveRate,
      fee: numFee,
      feeCurrency: baseCurrency,
      branchId: currentBranch.id,
      branchName: currentBranch.name,
      operatorId: currentUser.id,
      operatorName: currentUser.fullName,
      paymentMethod: 'cash',
      idempotencyKey,
      notes: `Executed at rate ${effectiveRate}. Benchmark was ${benchmarkRate}.`,
    };

    setReviewRequest(req);
    setIsReviewOpen(true);
  };

  // Authorize & Commit
  const handleCommitTransaction = async () => {
    if (!reviewRequest) return;
    setIsProcessing(true);

    try {
      const tx = await api.createExchangeTransaction(reviewRequest);
      setCompletedTx(tx);
      setIsReviewOpen(false);
      setIsReceiptOpen(true);
      triggerRefresh();

      addToast({
        type: 'success',
        title: t.statusCompleted,
        message: `${t.reference} ${tx.reference} - ${t.statusCompleted}`,
      });
      handleReset();
    } catch (err: any) {
      addToast({
        type: 'error',
        title: t.error,
        message: err.message || t.actionFailed,
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const filteredCustomers = customers.filter(
    c =>
      c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
      c.phone.includes(customerSearch) ||
      c.code.toLowerCase().includes(customerSearch.toLowerCase())
  );

  return (
    <div className="space-y-5">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-black text-slate-950 tracking-tight flex items-center gap-2">
            <ArrowLeftRight className="w-5 h-5 text-emerald-600" />
            <span>{t.exchangeTitle}</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">{t.exchangeSubtitle}</p>
        </div>

        {/* Action Toggles */}
        <div className="flex items-center gap-2">
          <div className="flex bg-slate-200 dark:bg-slate-900/90 dark:border dark:border-slate-800 p-1 rounded-xl text-xs font-bold shadow-inner">
            <button
              onClick={() => setTradeMode('BUY')}
              className={`px-4 py-2 rounded-lg transition-all duration-150 cursor-pointer flex items-center gap-1.5 font-bold tracking-wide select-none ${
                tradeMode === 'BUY'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/40 ring-1 ring-emerald-400/50 trade-mode-btn-active-buy'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/50 dark:hover:bg-slate-800/60'
              }`}
            >
              <span className={`w-2 h-2 rounded-full transition-colors ${tradeMode === 'BUY' ? 'bg-emerald-200 animate-pulse' : 'bg-slate-400 dark:bg-slate-600'}`} />
              <span>{t.buyModeButton}</span>
            </button>
            <button
              onClick={() => setTradeMode('SELL')}
              className={`px-4 py-2 rounded-lg transition-all duration-150 cursor-pointer flex items-center gap-1.5 font-bold tracking-wide select-none ${
                tradeMode === 'SELL'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-900/40 ring-1 ring-blue-400/50 trade-mode-btn-active-sell'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/50 dark:hover:bg-slate-800/60'
              }`}
            >
              <span className={`w-2 h-2 rounded-full transition-colors ${tradeMode === 'SELL' ? 'bg-blue-200 animate-pulse' : 'bg-slate-400 dark:bg-slate-600'}`} />
              <span>{t.sellModeButton}</span>
            </button>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
            title={t.resetForm}
          >
            {t.resetForm}
          </Button>
        </div>
      </div>

      {/* Main Terminal Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: Fast Input Form (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {/* Customer Selection Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-slate-500" />
                <span>{t.customer}</span>
              </label>
              {selectedCustomer && (
                <button
                  onClick={() => setSelectedCustomer(null)}
                  className="text-xs text-slate-400 hover:text-slate-600 underline cursor-pointer"
                >
                  {t.walkInCustomer}
                </button>
              )}
            </div>

            <div className="relative">
              {selectedCustomer ? (
                <div className="flex items-center justify-between p-3 rounded-lg border border-emerald-200 bg-emerald-50/50">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
                      {selectedCustomer.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-bold text-sm text-slate-900">{selectedCustomer.name}</div>
                      <div className="text-xs text-slate-500 font-mono">
                        {selectedCustomer.code} • {selectedCustomer.phone} • Balance: ${formatAmount(selectedCustomer.accountBalanceUSD, 'USD')}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300">
                    KYC {selectedCustomer.kycStatus}
                  </span>
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 text-slate-400 absolute ltr:left-3 rtl:right-3 top-2.5" />
                      <input
                        type="text"
                        placeholder={`${t.searchPlaceholder}...`}
                        value={customerSearch}
                        onChange={e => {
                          setCustomerSearch(e.target.value);
                          setIsCustomerDropdownOpen(true);
                        }}
                        onFocus={() => setIsCustomerDropdownOpen(true)}
                        className="w-full ltr:pl-9 ltr:pr-3 rtl:pr-9 rtl:pl-3 py-2 text-xs border border-slate-300 rounded-lg outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900 bg-white"
                      />
                    </div>
                    <span className="text-xs font-semibold text-slate-400 px-2 py-1 bg-slate-100 rounded-md shrink-0">
                      {t.walkInCustomer}
                    </span>
                  </div>

                  {/* Search Results Dropdown */}
                  {isCustomerDropdownOpen && customerSearch && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-lg z-20 max-h-48 overflow-y-auto divide-y divide-slate-100">
                      {filteredCustomers.length === 0 ? (
                        <div className="p-3 text-xs text-slate-400 text-center">{t.noResultsFound}</div>
                      ) : (
                        filteredCustomers.map(cust => (
                          <div
                            key={cust.id}
                            onClick={() => {
                              setSelectedCustomer(cust);
                              setIsCustomerDropdownOpen(false);
                              setCustomerSearch('');
                            }}
                            className="p-2.5 hover:bg-slate-50 cursor-pointer flex items-center justify-between text-xs"
                          >
                            <div>
                              <span className="font-bold text-slate-900">{cust.name}</span>
                              <span className="text-slate-400 ml-2 font-mono">{cust.code}</span>
                            </div>
                            <span className="text-slate-500 font-mono">{cust.phone}</span>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Trade Execution Inputs */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-5">
            {/* Currency Selector Tabs */}
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wide block mb-2">
                {t.currency}
              </label>
              <div className="grid grid-cols-3 xs:grid-cols-4 sm:grid-cols-7 gap-1.5">
                {currencies
                  .filter(c => c.code !== 'AFN')
                  .map(curr => (
                    <button
                      key={curr.code}
                      onClick={() => setForeignCurrency(curr.code)}
                      className={`min-h-[44px] py-1.5 px-1.5 rounded-lg border text-center font-mono font-bold text-xs transition-all cursor-pointer ${
                        foreignCurrency === curr.code
                          ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className="text-xs font-bold leading-tight">{curr.code}</div>
                      <div className="text-[11px] font-normal leading-tight opacity-90">{curr.flag}</div>
                    </button>
                  ))}
              </div>
            </div>

            {/* Foreign Amount & Presets */}
            <div className="space-y-2">
              <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                  {tradeMode === 'BUY' ? t.customerGives : t.customerReceives} ({foreignCurrency})
                </label>
                <div className="flex gap-1 overflow-x-auto pb-0.5">
                  {[100, 500, 1000, 5000, 10000].map(amt => (
                    <button
                      key={amt}
                      onClick={() => handlePresetAmount(amt)}
                      className="px-2 py-1 text-[10px] font-mono font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded transition-colors shrink-0 cursor-pointer"
                    >
                      +{amt.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative">
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={foreignAmount}
                  onChange={e => setForeignAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full text-xl sm:text-3xl font-black font-mono px-3.5 sm:px-4 py-2.5 sm:py-3 border-2 border-slate-300 rounded-xl outline-none focus:border-slate-900 transition-colors bg-slate-50/50 text-slate-950"
                />
                <span className="absolute ltr:right-3.5 sm:ltr:right-4 rtl:left-3.5 sm:rtl:left-4 top-3 sm:top-3.5 text-xs sm:text-sm font-bold font-mono text-slate-400 pointer-events-none">
                  {foreignCurrency}
                </span>
              </div>
            </div>

            {/* Rates & Spread Configuration with Verified Benchmark Display */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 sm:p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <div>
                <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wide block mb-1">
                  {t.exchangeRate} ({foreignCurrency}/AFN)
                </label>
                <div className="text-base font-black font-mono text-slate-900 flex items-center gap-2">
                  <span>{formatRate(benchmarkRate)}</span>
                  <span className="text-[10px] font-normal text-slate-500 font-sans">
                    ({tradeMode === 'BUY' ? t.buyCurrency : t.sellCurrency})
                  </span>
                </div>
                <div className="text-[10px] text-slate-500 font-mono mt-1">
                  <span>{t.marketReference}: </span>
                  <strong className="text-slate-700">{formatRate(activeCurrencyInfo?.referenceMarketRate || benchmarkRate)}</strong>
                  <span className="ml-1 text-slate-400">({activeCurrencyInfo?.referenceSource || 'Global Feed'})</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wide">
                    {t.customRateOverride}
                  </label>
                  {customRate && (
                    <button
                      onClick={() => setCustomRate('')}
                      className="text-[10px] text-blue-600 hover:underline cursor-pointer"
                    >
                      {t.resetForm}
                    </button>
                  )}
                </div>
                <input
                  type="number"
                  step="any"
                  placeholder={formatRate(benchmarkRate)}
                  value={customRate}
                  onChange={e => setCustomRate(e.target.value)}
                  className="w-full px-3 py-1.5 text-sm font-bold font-mono border border-slate-300 rounded-lg outline-none focus:border-slate-900 bg-white text-slate-900"
                />
              </div>
            </div>

            {/* Instant Calculation Output (High Visibility) */}
            <div className="p-5 rounded-xl border-2 border-slate-900 bg-slate-950 text-white space-y-4 shadow-md">
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>{t.exchangeDetails}</span>
                <span className="text-emerald-400">SSL PINNED</span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {tradeMode === 'BUY' ? t.customerGives : t.customerReceives}
                  </div>
                  <div className="text-xl font-bold font-mono text-white mt-0.5">
                    {formatAmount(numForeign, foreignCurrency)} {foreignCurrency}
                  </div>
                </div>

                <div className="text-2xl text-slate-500 font-mono hidden sm:block rtl:rotate-180">➔</div>

                <div className="sm:text-right rtl:sm:text-left">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                    {tradeMode === 'BUY' ? t.customerReceives : t.customerGives}
                  </div>
                  <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-400 mt-0.5">
                    {formatAmount(baseAmountCalculated, 'AFN')} AFN
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
                <div>{t.appliedExchangeRate}: 1 {foreignCurrency} = {formatRate(effectiveRate)} AFN</div>
                {numFee > 0 && <div>{t.fee}: {numFee} AFN</div>}
              </div>

              {/* Commitment Action Button */}
              <button
                onClick={handleOpenReview}
                className="w-full py-3.5 px-6 rounded-lg bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 font-black text-sm uppercase tracking-wider transition-all shadow-lg cursor-pointer flex items-center justify-center gap-2"
              >
                <span>{t.reviewTransaction}</span>
                <span className="text-xs bg-slate-950/20 px-2 py-0.5 rounded font-mono">Enter ↵</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Live Market Rate Board & Cashbox Position (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          {/* Rate Board Panel */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wide flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                <span>{t.marketRates} (AFN)</span>
              </h3>
              <span className="text-[10px] font-mono text-emerald-600 font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {t.statusActive}
              </span>
            </div>

            <div className="divide-y divide-slate-100 text-xs font-mono">
              {currencies
                .filter(c => c.code !== 'AFN')
                .map(curr => {
                  const isSelected = curr.code === foreignCurrency;
                  return (
                    <div
                      key={curr.code}
                      onClick={() => setForeignCurrency(curr.code)}
                      className={`py-2.5 px-2 flex items-center justify-between rounded-lg cursor-pointer transition-colors ${
                        isSelected ? 'bg-slate-100 font-bold' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm">{curr.flag}</span>
                        <div>
                          <div className="text-slate-900 font-bold">{curr.code}</div>
                          <div className="text-[10px] text-slate-400">{curr.name}</div>
                        </div>
                      </div>

                      <div className="text-right rtl:text-left">
                        <div className="flex items-center gap-3">
                          <div>
                            <span className="text-[9px] text-slate-400 block">{t.buyCurrency}</span>
                            <span className="text-emerald-700 font-bold">{formatRate(curr.buyRate)}</span>
                          </div>
                          <div>
                            <span className="text-[9px] text-slate-400 block">{t.sellCurrency}</span>
                            <span className="text-blue-700 font-bold">{formatRate(curr.sellRate)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* Cashbox Status Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wide">
                {t.activeDrawers}
              </h3>
              <span className="text-[10px] font-mono text-slate-500">{t.cashier} #1</span>
            </div>

            <div className="space-y-2 text-xs font-mono">
              <div className="flex justify-between items-center p-2 rounded-lg bg-slate-50">
                <span className="text-slate-500">USD {t.vaultReserves}:</span>
                <span className="font-bold text-slate-900">$125,200</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-slate-50">
                <span className="text-slate-500">AFN {t.vaultReserves}:</span>
                <span className="font-bold text-slate-900">8,450,000 ؋</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-slate-50">
                <span className="text-slate-500">EUR {t.vaultReserves}:</span>
                <span className="font-bold text-slate-900">€42,800</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Review Dialog */}
      {reviewRequest && (
        <TransactionReviewModal
          isOpen={isReviewOpen}
          onClose={() => setIsReviewOpen(false)}
          request={reviewRequest}
          onConfirm={handleCommitTransaction}
          isProcessing={isProcessing}
        />
      )}

      {/* Official Voucher Receipt Modal */}
      {completedTx && (
        <ReceiptModal
          isOpen={isReceiptOpen}
          onClose={() => setIsReceiptOpen(false)}
          transaction={completedTx}
          onNewTransaction={() => {
            setIsReceiptOpen(false);
            handleReset();
          }}
        />
      )}
    </div>
  );
};
