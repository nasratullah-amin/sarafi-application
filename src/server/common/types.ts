import { UserRole, CurrencyCode } from '../../types/finance';

export interface RequestContext {
  requestId: string;
  userId: string;
  username: string;
  fullName: string;
  role: UserRole;
  branchId: string;
  branchName: string;
  organizationId: string;
  ipAddress: string;
  userAgent: string;
}

export interface ApiResponse<T = any> {
  data: T;
  meta: {
    timestamp: string;
    requestId: string;
    pagination?: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
    [key: string]: any;
  };
}

export interface ApiErrorResponse {
  error: {
    code: string;
    message: string;
    details?: any;
  };
  requestId: string;
}

export interface RateQuote {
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
}
