import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { RequestContext } from './common/types';
import { AppError, ValidationError } from './common/errors';
import { enforcePermission, enforceBranchScope } from './common/auth';
import { rateService } from './modules/rates/rateService';
import { exchangeService } from './modules/exchange/exchangeService';
import { remittanceService } from './modules/remittance/remittanceService';
import { cashboxService } from './modules/cashboxes/cashboxService';
import { agentService } from './modules/agents/agentService';
import { customerService } from './modules/customers/customerService';
import { reconciliationService } from './modules/reconciliation/reconciliationService';
import { ledgerService } from './modules/ledger/ledgerService';
import { reportService } from './modules/reports/reportService';
import { auditService } from './modules/audit/auditService';
import { db } from './database/db';
import { UserRole } from '../types/finance';

export const apiRouter = Router();

// --- CONTEXT EXTRACTOR MIDDLEWARE ---
export function extractRequestContext(req: Request): RequestContext {
  const role = (req.headers['x-user-role'] as UserRole) || 'cashier';
  const branchId = (req.headers['x-branch-id'] as string) || 'BR-01';
  const branchName = (req.headers['x-branch-name'] as string) || 'Khan Sarafi Central';
  const userId = (req.headers['x-user-id'] as string) || 'USR-01';
  const fullName = (req.headers['x-user-name'] as string) || 'Ahmad Khan';
  const username = (req.headers['x-username'] as string) || 'akhan';
  const orgId = (req.headers['x-org-id'] as string) || 'ORG-01';
  const requestId = (req.headers['x-request-id'] as string) || `req-${Date.now()}-${Math.floor(Math.random() * 10000)}`;

  return {
    requestId,
    userId,
    username,
    fullName,
    role,
    branchId,
    branchName,
    organizationId: orgId,
    ipAddress: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
    userAgent: req.headers['user-agent'] || 'Unknown Agent',
  };
}

// Helper to send standard API success envelopes
function sendSuccess(res: Response, data: any, ctx: RequestContext, status = 200, extraMeta?: any) {
  return res.status(status).json({
    data,
    meta: {
      timestamp: new Date().toISOString(),
      requestId: ctx.requestId,
      ...extraMeta,
    },
  });
}

// Helper for schema validation
function validateSchema<T>(schema: z.ZodSchema<T>, data: any): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    const details = result.error.issues.map(i => ({
      path: i.path.join('.'),
      message: i.message,
    }));
    throw new ValidationError('Request validation failed.', details);
  }
  return result.data;
}

// ==========================================
// 1. HEALTH & READINESS
// ==========================================
apiRouter.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'sarafi-pro-backend', timestamp: new Date().toISOString() });
});

apiRouter.get('/health/live', (req, res) => {
  res.json({ status: 'alive' });
});

apiRouter.get('/health/ready', (req, res) => {
  res.json({
    status: 'ready',
    database: 'healthy',
    currenciesLoaded: db.currencies.length,
    activeCashboxes: db.cashboxes.length,
  });
});

// ==========================================
// 2. CURRENCIES & RATES
// ==========================================
apiRouter.get('/rates', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    const rates = await rateService.getCurrencies();
    sendSuccess(res, rates, ctx);
  } catch (err) {
    next(err);
  }
});

apiRouter.get('/rates/market-reference', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    const quotes = await rateService.getMarketReferenceQuotes(false);
    sendSuccess(res, quotes, ctx);
  } catch (err) {
    next(err);
  }
});

apiRouter.get('/rates/observations', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    const pair = (req.query.pair as string) || 'USD/AFN';
    const range = (req.query.range as string) || '1D';
    const observations = await rateService.getRateObservations(pair, range);
    sendSuccess(res, observations, ctx);
  } catch (err) {
    next(err);
  }
});

apiRouter.get('/rates/all-observations', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    const range = (req.query.range as string) || '1D';
    const all = await rateService.getAllRateObservations(range);
    sendSuccess(res, all, ctx);
  } catch (err) {
    next(err);
  }
});

apiRouter.get('/rates/provider-metadata', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    const meta = rateService.getProviderMetadata();
    sendSuccess(res, meta, ctx);
  } catch (err) {
    next(err);
  }
});

apiRouter.post('/rates/sync-market', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    enforcePermission(ctx, 'rates.manage');
    const syncResult = await rateService.syncMarketRates(ctx);
    sendSuccess(res, syncResult, ctx);
  } catch (err) {
    next(err);
  }
});

const ApplySpreadRuleSchema = z.object({
  buyMarginPercent: z.number().min(0).max(15),
  sellMarginPercent: z.number().min(0).max(15),
  reason: z.string().optional(),
});

apiRouter.post('/rates/:code/spread-rule', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    enforcePermission(ctx, 'rates.manage');
    const { buyMarginPercent, sellMarginPercent, reason } = validateSchema(ApplySpreadRuleSchema, req.body);
    const updated = await rateService.applySpreadRule(
      req.params.code as any,
      buyMarginPercent,
      sellMarginPercent,
      ctx,
      reason
    );
    sendSuccess(res, updated, ctx);
  } catch (err) {
    next(err);
  }
});

apiRouter.get('/rates/history', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    const code = req.query.code as any;
    const history = await rateService.getRateHistory(code);
    sendSuccess(res, history, ctx);
  } catch (err) {
    next(err);
  }
});

apiRouter.get('/rates/candles', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    const pair = (req.query.pair as string) || 'USD/AFN';
    const timeframe = (req.query.timeframe as any) || '1H';
    const candles = rateService.getCandles(pair, timeframe);
    sendSuccess(res, candles, ctx);
  } catch (err) {
    next(err);
  }
});

const UpdateRateSchema = z.object({
  buyRate: z.number().positive(),
  sellRate: z.number().positive(),
  source: z.enum(['MARKET_BENCHMARK', 'CENTRAL_BANK', 'MANUAL_DEALER', 'BRANCH_APPROVED']).optional(),
  reason: z.string().optional(),
  effectiveUntil: z.string().optional(),
});

apiRouter.put('/rates/:code', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    enforcePermission(ctx, 'rates.manage');
    const { buyRate, sellRate, source, reason, effectiveUntil } = validateSchema(UpdateRateSchema, req.body);
    const updated = await rateService.updateRate(req.params.code as any, buyRate, sellRate, ctx, {
      source,
      reason,
      effectiveUntil,
    });
    sendSuccess(res, updated, ctx);
  } catch (err) {
    next(err);
  }
});

const QuoteRequestSchema = z.object({
  sourceCurrency: z.string().min(3).max(4),
  destinationCurrency: z.string().min(3).max(4),
  sourceAmount: z.number().positive(),
});

apiRouter.post('/exchange/quote', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    enforcePermission(ctx, 'exchange.quote');
    const input = validateSchema(QuoteRequestSchema, req.body);
    const quote = await rateService.createQuote(
      input.sourceCurrency as any,
      input.destinationCurrency as any,
      input.sourceAmount
    );
    sendSuccess(res, quote, ctx);
  } catch (err) {
    next(err);
  }
});

// ==========================================
// 3. EXCHANGE TRANSACTIONS
// ==========================================
apiRouter.get('/transactions', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    const txs = await exchangeService.getTransactions();
    sendSuccess(res, txs, ctx);
  } catch (err) {
    next(err);
  }
});

apiRouter.get('/transactions/:id', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    const tx = await exchangeService.getTransactionById(req.params.id);
    sendSuccess(res, tx, ctx);
  } catch (err) {
    next(err);
  }
});

const ExecuteExchangeSchema = z.object({
  quoteId: z.string().optional(),
  sourceCurrency: z.string().min(3).max(4),
  destinationCurrency: z.string().min(3).max(4),
  sourceAmount: z.number().positive(),
  destinationAmount: z.number().positive().optional(),
  rate: z.number().positive().optional(),
  fee: z.number().min(0).optional(),
  feeCurrency: z.string().optional(),
  customerId: z.string().optional(),
  customerName: z.string().min(2),
  paymentMethod: z.enum(['cash', 'account', 'hawala', 'bank_wire']),
  cashboxId: z.string().optional(),
  notes: z.string().optional(),
  idempotencyKey: z.string().min(5),
});

apiRouter.post('/exchange/execute', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    enforcePermission(ctx, 'exchange.create');
    const idempotencyKey = (req.headers['idempotency-key'] as string) || req.body.idempotencyKey;
    const input = validateSchema(ExecuteExchangeSchema, { ...req.body, idempotencyKey });

    const tx = await exchangeService.executeExchange(input as any, ctx);
    sendSuccess(res, tx, ctx, 201);
  } catch (err) {
    next(err);
  }
});

const ReverseTransactionSchema = z.object({
  reason: z.string().min(5),
});

apiRouter.post('/transactions/:id/reverse', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    enforcePermission(ctx, 'exchange.reverse.approve');
    const { reason } = validateSchema(ReverseTransactionSchema, req.body);
    const tx = await exchangeService.reverseTransaction(req.params.id, reason, ctx);
    sendSuccess(res, tx, ctx);
  } catch (err) {
    next(err);
  }
});

// ==========================================
// 4. REMITTANCE / HAWALA
// ==========================================
apiRouter.get('/remittances', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    const rems = await remittanceService.getRemittances();
    sendSuccess(res, rems, ctx);
  } catch (err) {
    next(err);
  }
});

apiRouter.get('/remittances/:code', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    const rem = await remittanceService.getRemittanceByCode(req.params.code);
    sendSuccess(res, rem, ctx);
  } catch (err) {
    next(err);
  }
});

const CreateRemittanceSchema = z.object({
  senderName: z.string().min(2),
  senderPhone: z.string().min(5),
  senderIdNumber: z.string().optional(),
  receiverName: z.string().min(2),
  receiverPhone: z.string().min(5),
  receiverTazkiraOrId: z.string().optional(),
  originBranch: z.string().optional(),
  destinationBranchOrAgent: z.string().min(2),
  destinationCity: z.string().optional(),
  agentId: z.string().optional(),
  sendAmount: z.number().positive(),
  sendCurrency: z.string().min(3).max(4),
  payoutAmount: z.number().positive(),
  payoutCurrency: z.string().min(3).max(4),
  exchangeRate: z.number().positive(),
  commissionFee: z.number().min(0).optional(),
  agentCommission: z.number().min(0).optional(),
  fee: z.number().min(0).optional(),
  feeCurrency: z.string().optional(),
  secretPin: z.string().optional(),
  idempotencyKey: z.string().optional(),
});

apiRouter.post('/remittances', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    enforcePermission(ctx, 'remittance.create');
    const idempotencyKey = (req.headers['idempotency-key'] as string) || req.body.idempotencyKey;
    const input = validateSchema(CreateRemittanceSchema, { ...req.body, idempotencyKey });

    const rem = await remittanceService.createRemittance(input as any, ctx);
    sendSuccess(res, rem, ctx, 201);
  } catch (err) {
    next(err);
  }
});

const PayoutRemittanceSchema = z.object({
  secretPin: z.string().min(1),
  receiverTazkiraOrId: z.string().optional(),
  cashboxId: z.string().optional(),
});

apiRouter.post('/remittances/:code/payout', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    enforcePermission(ctx, 'remittance.payout');
    const { secretPin } = validateSchema(PayoutRemittanceSchema, req.body);
    const rem = await remittanceService.payoutRemittance(req.params.code, secretPin, ctx);
    sendSuccess(res, rem, ctx);
  } catch (err) {
    next(err);
  }
});

apiRouter.post('/remittances/:code/approve', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    enforcePermission(ctx, 'remittance.approve');
    const rem = await remittanceService.approveRemittance(req.params.code, ctx);
    sendSuccess(res, rem, ctx);
  } catch (err) {
    next(err);
  }
});

apiRouter.post('/remittances/:code/reject', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    enforcePermission(ctx, 'remittance.cancel');
    const reason = req.body.reason || 'Compliance threshold violation';
    const rem = await remittanceService.rejectRemittance(req.params.code, reason, ctx);
    sendSuccess(res, rem, ctx);
  } catch (err) {
    next(err);
  }
});

// ==========================================
// 5. CASHBOXES & VAULTS
// ==========================================
apiRouter.get('/cashboxes', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    const boxes = await cashboxService.getCashboxes();
    sendSuccess(res, boxes, ctx);
  } catch (err) {
    next(err);
  }
});

apiRouter.get('/cashboxes/:id', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    const box = await cashboxService.getCashboxById(req.params.id);
    sendSuccess(res, box, ctx);
  } catch (err) {
    next(err);
  }
});

const RecordCountSchema = z.object({
  physicalBalance: z.number().min(0),
  investigationNotes: z.string().optional(),
  denominations: z.array(z.any()).optional(),
});

apiRouter.post('/cashboxes/:id/count', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    enforcePermission(ctx, 'cashbox.count');
    const input = validateSchema(RecordCountSchema, req.body);
    const box = await cashboxService.recordCount(
      {
        cashboxId: req.params.id,
        physicalBalance: input.physicalBalance,
        investigationNotes: input.investigationNotes,
      },
      ctx
    );
    sendSuccess(res, box, ctx);
  } catch (err) {
    next(err);
  }
});

// ==========================================
// 6. RECONCILIATIONS
// ==========================================
apiRouter.get('/reconciliations', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    const recs = await reconciliationService.getReconciliations();
    sendSuccess(res, recs, ctx);
  } catch (err) {
    next(err);
  }
});

const ResolveReconciliationSchema = z.object({
  notes: z.string().min(5),
});

apiRouter.post('/reconciliations/:id/resolve', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    enforcePermission(ctx, 'reconciliation.resolve');
    const { notes } = validateSchema(ResolveReconciliationSchema, req.body);
    const rec = await reconciliationService.resolve(req.params.id, notes, ctx);
    sendSuccess(res, rec, ctx);
  } catch (err) {
    next(err);
  }
});

// ==========================================
// 7. AGENTS & SETTLEMENTS
// ==========================================
apiRouter.get('/agents', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    const agents = await agentService.getAgents();
    sendSuccess(res, agents, ctx);
  } catch (err) {
    next(err);
  }
});

const SettlementSchema = z.object({
  amountUSD: z.number().positive(),
  method: z.enum(['bank_wire', 'cash_vault', 'counter_hawala']),
  reference: z.string().min(3),
  notes: z.string().optional(),
});

apiRouter.post('/agents/:id/settlements', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    enforcePermission(ctx, 'settlements.execute');
    const input = validateSchema(SettlementSchema, req.body);
    const agent = await agentService.executeSettlement(
      {
        agentId: req.params.id,
        amountUSD: input.amountUSD,
        method: input.method,
        reference: input.reference,
        notes: input.notes,
      },
      ctx
    );
    sendSuccess(res, agent, ctx);
  } catch (err) {
    next(err);
  }
});

// ==========================================
// 8. CUSTOMERS
// ==========================================
apiRouter.get('/customers', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    const custs = await customerService.getCustomers();
    sendSuccess(res, custs, ctx);
  } catch (err) {
    next(err);
  }
});

const CreateCustomerSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(5),
  email: z.string().email().optional(),
  idNumber: z.string().min(3),
  idType: z.enum(['Tazkira', 'Passport', 'National ID', 'Trade License']).optional(),
  kycStatus: z.enum(['verified', 'pending', 'rejected', 'expired']),
  type: z.enum(['individual', 'trader', 'corporate', 'agent']).optional(),
  riskScore: z.enum(['low', 'medium', 'high']).optional(),
  riskRating: z.enum(['low', 'medium', 'high']).optional(),
  accountBalanceUSD: z.number().default(0),
  accountBalanceAFN: z.number().default(0),
  notes: z.string().optional(),
});

apiRouter.post('/customers', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    const input = validateSchema(CreateCustomerSchema, req.body);
    const cust = await customerService.createCustomer(input as any, ctx);
    sendSuccess(res, cust, ctx, 201);
  } catch (err) {
    next(err);
  }
});

// ==========================================
// 9. GENERAL LEDGER & ACCOUNTING
// ==========================================
apiRouter.get('/ledger/entries', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    enforcePermission(ctx, 'ledger.view');
    const entries = await ledgerService.getEntries();
    sendSuccess(res, entries, ctx);
  } catch (err) {
    next(err);
  }
});

apiRouter.get('/ledger/trial-balance', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    enforcePermission(ctx, 'ledger.view');
    const tb = await ledgerService.getTrialBalance();
    sendSuccess(res, tb, ctx);
  } catch (err) {
    next(err);
  }
});

// ==========================================
// 10. REPORTS & BUSINESS INTELLIGENCE
// ==========================================
apiRouter.get('/reports/daily-position', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    enforcePermission(ctx, 'reports.view');
    const branchId = req.query.branchId as string | undefined;
    const report = await reportService.getDailyPosition(branchId);
    sendSuccess(res, report, ctx);
  } catch (err) {
    next(err);
  }
});

apiRouter.get('/reports/currency-exposure', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    enforcePermission(ctx, 'reports.view');
    const report = await reportService.getCurrencyExposure();
    sendSuccess(res, report, ctx);
  } catch (err) {
    next(err);
  }
});

apiRouter.get('/reports/profit-and-loss', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    enforcePermission(ctx, 'reports.view');
    const report = await reportService.getProfitAndLoss();
    sendSuccess(res, report, ctx);
  } catch (err) {
    next(err);
  }
});

// ==========================================
// 11. AUDIT & NOTIFICATIONS
// ==========================================
apiRouter.get('/audit/logs', async (req, res, next) => {
  try {
    const ctx = extractRequestContext(req);
    enforcePermission(ctx, 'audit.view');
    const logs = await auditService.getLogs({
      entityType: req.query.entityType as string,
      entityId: req.query.entityId as string,
      severity: req.query.severity as string,
    });
    sendSuccess(res, logs, ctx);
  } catch (err) {
    next(err);
  }
});

apiRouter.get('/notifications', (req, res) => {
  const ctx = extractRequestContext(req);
  sendSuccess(res, db.notifications, ctx);
});

apiRouter.post('/notifications/:id/read', (req, res) => {
  const ctx = extractRequestContext(req);
  const notif = db.notifications.find(n => n.id === req.params.id);
  if (notif) notif.read = true;
  sendSuccess(res, { success: true }, ctx);
});

// ==========================================
// CENTRAL ERROR HANDLER MIDDLEWARE
// ==========================================
export function centralErrorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  const requestId = (req.headers['x-request-id'] as string) || `err-${Date.now()}`;

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
        details: err.details,
      },
      requestId,
    });
  }

  // Unexpected runtime error - sanitize output
  console.error('[Financial Core Server Error]:', err);
  return res.status(500).json({
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected financial system error occurred.',
    },
    requestId,
  });
}
