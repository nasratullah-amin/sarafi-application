import { UserRole } from '../../types/finance';
import { RequestContext } from './types';
import { ForbiddenError, UnauthorizedError } from './errors';

export type Permission =
  | 'exchange.quote'
  | 'exchange.create'
  | 'exchange.approve'
  | 'exchange.reverse.request'
  | 'exchange.reverse.approve'
  | 'remittance.create'
  | 'remittance.approve'
  | 'remittance.payout'
  | 'remittance.cancel'
  | 'cashbox.view.own'
  | 'cashbox.view.branch'
  | 'cashbox.count'
  | 'rates.view'
  | 'rates.manage'
  | 'reconciliation.resolve'
  | 'settlements.execute'
  | 'ledger.view'
  | 'reports.view'
  | 'audit.view'
  | 'users.manage'
  | 'security.manage';

const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  cashier: [
    'exchange.quote',
    'exchange.create',
    'exchange.reverse.request',
    'remittance.create',
    'remittance.payout',
    'cashbox.view.own',
    'cashbox.count',
    'rates.view',
  ],
  manager: [
    'exchange.quote',
    'exchange.create',
    'exchange.approve',
    'exchange.reverse.request',
    'exchange.reverse.approve',
    'remittance.create',
    'remittance.approve',
    'remittance.payout',
    'remittance.cancel',
    'cashbox.view.own',
    'cashbox.view.branch',
    'cashbox.count',
    'rates.view',
    'rates.manage',
    'reconciliation.resolve',
    'settlements.execute',
    'ledger.view',
    'reports.view',
    'audit.view',
  ],
  owner: [
    'exchange.quote',
    'exchange.create',
    'exchange.approve',
    'exchange.reverse.request',
    'exchange.reverse.approve',
    'remittance.create',
    'remittance.approve',
    'remittance.payout',
    'remittance.cancel',
    'cashbox.view.own',
    'cashbox.view.branch',
    'cashbox.count',
    'rates.view',
    'rates.manage',
    'reconciliation.resolve',
    'settlements.execute',
    'ledger.view',
    'reports.view',
    'audit.view',
    'users.manage',
    'security.manage',
  ],
  accountant: [
    'exchange.quote',
    'cashbox.view.own',
    'cashbox.view.branch',
    'rates.view',
    'reconciliation.resolve',
    'settlements.execute',
    'ledger.view',
    'reports.view',
  ],
  auditor: [
    'exchange.quote',
    'cashbox.view.own',
    'cashbox.view.branch',
    'rates.view',
    'ledger.view',
    'reports.view',
    'audit.view',
  ],
  admin: [
    'exchange.quote',
    'cashbox.view.own',
    'cashbox.view.branch',
    'rates.view',
    'audit.view',
    'users.manage',
    'security.manage',
  ],
};

export function hasPermission(role: UserRole, permission: Permission): boolean {
  const permissions = ROLE_PERMISSIONS[role] || [];
  return permissions.includes(permission);
}

export function enforcePermission(ctx: RequestContext, permission: Permission): void {
  if (!hasPermission(ctx.role, permission)) {
    throw new ForbiddenError(
      `Role '${ctx.role}' does not possess required permission '${permission}' for this operation.`
    );
  }
}

export function enforceBranchScope(ctx: RequestContext, targetBranchId?: string): void {
  if (!targetBranchId) return;

  // Multi-branch supervisory roles: owner, accountant, auditor, admin
  const isSupervisory = ['owner', 'accountant', 'auditor', 'admin'].includes(ctx.role);
  if (isSupervisory) return;

  // Cashier and Manager must match assigned branch
  if (ctx.branchId !== targetBranchId) {
    throw new ForbiddenError(
      `Access denied: Operation targets branch '${targetBranchId}', but user is restricted to branch '${ctx.branchId}'.`
    );
  }
}
