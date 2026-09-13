import { CurrencyCode } from '../types/finance';

/**
 * Format currency amount with accurate decimal places and thousand separators.
 * Standardizes display for high-density financial software.
 */
export function formatAmount(
  amount: number | string,
  currency?: CurrencyCode,
  options?: {
    showDecimals?: boolean;
    minimumFractionDigits?: number;
    maximumFractionDigits?: number;
  }
): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (isNaN(num)) return '0.00';

  let decimals = 2;
  if (currency === 'AFN' || currency === 'PKR' || currency === 'IRR') {
    decimals = 0; // standard cash exchange often rounds AFN/PKR/IRR cash
  } else if (currency === 'USD' || currency === 'EUR' || currency === 'AED' || currency === 'GBP') {
    decimals = 2;
  }

  if (options?.minimumFractionDigits !== undefined) {
    decimals = options.minimumFractionDigits;
  }

  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: options?.maximumFractionDigits ?? decimals,
  }).format(num);
}

/**
 * Precision rate formatter (e.g. 68.25 for USD/AFN, 0.01466 for AFN/USD, 1.0850 for EUR/USD)
 */
export function formatRate(rate: number, _currency?: CurrencyCode): string {
  if (isNaN(rate) || rate === 0) return '0.0000';
  if (rate >= 100) return rate.toFixed(2);
  if (rate >= 1) return rate.toFixed(4);
  return rate.toFixed(6);
}

/**
 * Returns clean currency symbols
 */
export function getCurrencySymbol(currency: CurrencyCode): string {
  switch (currency) {
    case 'USD': return '$';
    case 'AFN': return '؋';
    case 'EUR': return '€';
    case 'AED': return 'د.إ';
    case 'PKR': return 'Rs';
    case 'GBP': return '£';
    case 'CNY': return '¥';
    case 'IRR': return '﷼';
    case 'TRY': return '₺';
    default: return currency;
  }
}

/**
 * Safe financial arithmetic to avoid JS IEEE-754 precision issues
 */
export function safeMultiply(a: number, b: number, decimals: number = 2): number {
  if (isNaN(a) || isNaN(b)) return 0;
  const p = Math.pow(10, decimals);
  return Math.round((a * b + Number.EPSILON) * p) / p;
}

export function safeDivide(a: number, b: number, decimals: number = 2): number {
  if (isNaN(a) || isNaN(b) || b === 0) return 0;
  const p = Math.pow(10, decimals);
  return Math.round((a / b + Number.EPSILON) * p) / p;
}

export function safeAdd(a: number, b: number, decimals: number = 2): number {
  if (isNaN(a)) a = 0;
  if (isNaN(b)) b = 0;
  const p = Math.pow(10, decimals);
  return Math.round(((a + b) + Number.EPSILON) * p) / p;
}

export function safeSub(a: number, b: number, decimals: number = 2): number {
  if (isNaN(a)) a = 0;
  if (isNaN(b)) b = 0;
  const p = Math.pow(10, decimals);
  return Math.round(((a - b) + Number.EPSILON) * p) / p;
}

/**
 * Generate unique financial reference (e.g., TX-2026-009182, HW-2026-8812)
 */
export function generateReference(prefix: 'TX' | 'HW' | 'CB' | 'RC' | 'GL' | 'SET' = 'TX'): string {
  const year = new Date().getFullYear();
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${year}-${randomNum}`;
}

export function formatDateTime(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(d);
  } catch {
    return dateStr;
  }
}

export function formatUSD(amount: number | string): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (isNaN(num)) return '$0.00';
  return '$' + new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
}

export function formatMoney(amount: number | string, currency: CurrencyCode = 'USD'): string {
  return `${formatAmount(amount, currency)} ${currency}`;
}
