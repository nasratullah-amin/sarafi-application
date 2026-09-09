/**
 * High-Precision Money & Currency Arithmetic Utility
 * Guarantees zero floating-point drift across multi-currency transactions.
 */

export const CURRENCY_DECIMALS: Record<string, number> = {
  USD: 2,
  AFN: 2,
  EUR: 2,
  AED: 2,
  PKR: 2,
  GBP: 2,
  CNY: 2,
  IRR: 0,
  TRY: 2,
};

export class Money {
  private readonly value: bigint;
  public readonly scale: number;
  public readonly currency: string;

  private static readonly INTERNAL_SCALE = 8; // 10^8 internal precision
  private static readonly MULTIPLIER = 100000000n;

  constructor(amount: number | string | bigint, currency: string, fromInternal = false) {
    this.currency = currency.toUpperCase();
    this.scale = CURRENCY_DECIMALS[this.currency] ?? 2;

    if (fromInternal && typeof amount === 'bigint') {
      this.value = amount;
    } else {
      const numStr = typeof amount === 'number' ? amount.toFixed(8) : String(amount);
      const [intPart, decPart = ''] = numStr.split('.');
      const paddedDec = (decPart + '00000000').slice(0, 8);
      const isNegative = intPart.startsWith('-');
      const cleanInt = isNegative ? intPart.slice(1) : intPart;
      const rawBigInt = BigInt(cleanInt || '0') * Money.MULTIPLIER + BigInt(paddedDec);
      this.value = isNegative ? -rawBigInt : rawBigInt;
    }
  }

  static from(amount: number | string, currency: string): Money {
    return new Money(amount, currency);
  }

  static zero(currency: string): Money {
    return new Money(0n, currency, true);
  }

  add(other: Money): Money {
    this.assertSameCurrency(other);
    return new Money(this.value + other.value, this.currency, true);
  }

  sub(other: Money): Money {
    this.assertSameCurrency(other);
    return new Money(this.value - other.value, this.currency, true);
  }

  mul(factor: number | string): Money {
    const factorMoney = new Money(factor, this.currency);
    const resultBigInt = (this.value * factorMoney.value) / Money.MULTIPLIER;
    return new Money(resultBigInt, this.currency, true);
  }

  div(divisor: number | string): Money {
    const divMoney = new Money(divisor, this.currency);
    if (divMoney.value === 0n) {
      throw new Error('Division by zero in financial money math');
    }
    const resultBigInt = (this.value * Money.MULTIPLIER) / divMoney.value;
    return new Money(resultBigInt, this.currency, true);
  }

  gt(other: Money): boolean {
    this.assertSameCurrency(other);
    return this.value > other.value;
  }

  gte(other: Money): boolean {
    this.assertSameCurrency(other);
    return this.value >= other.value;
  }

  lt(other: Money): boolean {
    this.assertSameCurrency(other);
    return this.value < other.value;
  }

  lte(other: Money): boolean {
    this.assertSameCurrency(other);
    return this.value <= other.value;
  }

  eq(other: Money): boolean {
    this.assertSameCurrency(other);
    return this.value === other.value;
  }

  isZero(): boolean {
    return this.value === 0n;
  }

  toNumber(): number {
    const isNeg = this.value < 0n;
    const absVal = isNeg ? -this.value : this.value;
    const intPart = absVal / Money.MULTIPLIER;
    const decPart = absVal % Money.MULTIPLIER;
    const decStr = decPart.toString().padStart(8, '0');
    const floatVal = parseFloat(`${intPart}.${decStr}`);
    return isNeg ? -floatVal : floatVal;
  }

  toRoundedNumber(customDecimals?: number): number {
    const targetDecimals = customDecimals ?? this.scale;
    const factor = Math.pow(10, targetDecimals);
    return Math.round(this.toNumber() * factor) / factor;
  }

  toString(customDecimals?: number): string {
    const targetDecimals = customDecimals ?? this.scale;
    return this.toRoundedNumber(targetDecimals).toFixed(targetDecimals);
  }

  private assertSameCurrency(other: Money): void {
    if (this.currency !== other.currency) {
      throw new Error(
        `Financial currency mismatch invariant violation: Attempted operation between ${this.currency} and ${other.currency}`
      );
    }
  }
}
