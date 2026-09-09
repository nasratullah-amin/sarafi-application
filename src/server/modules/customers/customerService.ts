import { db } from '../../database/db';
import { Customer } from '../../../types/finance';
import { NotFoundError, ValidationError } from '../../common/errors';
import { RequestContext } from '../../common/types';

export class CustomerService {
  async getCustomers(): Promise<Customer[]> {
    return [...db.customers];
  }

  async getCustomerById(id: string): Promise<Customer> {
    const cust = db.customers.find(c => c.id === id || c.code === id);
    if (!cust) throw new NotFoundError('Customer', id);
    return { ...cust };
  }

  async createCustomer(
    data: Omit<Customer, 'id' | 'code' | 'createdAt' | 'totalTransactionsCount' | 'totalVolumeUSD'>,
    ctx: RequestContext
  ): Promise<Customer> {
    if (!data.name || !data.phone) {
      throw new ValidationError('Customer name and phone number are required.');
    }

    const newCust: Customer = {
      ...data,
      id: `CUST-${Date.now()}`,
      code: `C-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString().split('T')[0],
      totalTransactionsCount: 0,
      totalVolumeUSD: 0,
    };

    db.customers.unshift(newCust);

    db.auditLogs.unshift({
      id: `AUD-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actorId: ctx.userId,
      actorName: ctx.fullName,
      actorRole: ctx.role,
      action: 'CUSTOMER_REGISTERED',
      entityType: 'customer',
      entityId: newCust.code,
      details: `Customer registered: ${newCust.name} (KYC: ${newCust.kycStatus})`,
      severity: 'info',
      ipAddress: ctx.ipAddress,
    });

    return newCust;
  }
}

export const customerService = new CustomerService();
