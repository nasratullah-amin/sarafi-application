export class AppError extends Error {
  public readonly code: string;
  public readonly statusCode: number;
  public readonly details?: any;

  constructor(code: string, message: string, statusCode = 400, details?: any) {
    super(message);
    this.name = this.constructor.name;
    this.code = code;
    this.statusCode = statusCode;
    this.details = details;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class ValidationError extends AppError {
  constructor(message: string, details?: any) {
    super('VALIDATION_ERROR', message, 400, details);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Authentication required.') {
    super('UNAUTHORIZED', message, 401);
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'You do not have permission to perform this action.') {
    super('FORBIDDEN', message, 403);
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string, id?: string) {
    super('NOT_FOUND', `${resource}${id ? ` with id '${id}'` : ''} was not found.`, 404);
  }
}

export class ConflictError extends AppError {
  constructor(message: string) {
    super('CONFLICT', message, 409);
  }
}

export class IdempotencyConflictError extends AppError {
  constructor(message = 'A transaction with this idempotency key is currently being processed.') {
    super('IDEMPOTENCY_CONFLICT', message, 409);
  }
}

export class InsufficientBalanceError extends AppError {
  constructor(entity: string, currency: string, requested: number, available: number) {
    super(
      'INSUFFICIENT_BALANCE',
      `Insufficient funds in ${entity}. Requested: ${requested} ${currency}, Available: ${available} ${currency}.`,
      422,
      { entity, currency, requested, available, deficit: requested - available }
    );
  }
}

export class InvalidStateTransitionError extends AppError {
  constructor(entity: string, current: string, target: string) {
    super(
      'INVALID_STATE_TRANSITION',
      `Illegal transition for ${entity} from status '${current}' to '${target}'.`,
      422,
      { entity, current, target }
    );
  }
}

export class UnbalancedLedgerError extends AppError {
  constructor(debits: number, credits: number, currency: string) {
    super(
      'UNBALANCED_LEDGER_ERROR',
      `Double-entry invariant violation: Total Debits (${debits}) does not equal Total Credits (${credits}) in ${currency}.`,
      500,
      { debits, credits, difference: debits - credits, currency }
    );
  }
}

export class RateExpiredError extends AppError {
  constructor(quoteId: string) {
    super('RATE_EXPIRED', `Rate quote '${quoteId}' has expired or is invalid. Please request a new quote.`, 400);
  }
}
