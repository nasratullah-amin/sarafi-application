import { db } from '../../database/db';
import { Agent } from '../../../types/finance';
import { NotFoundError, ValidationError } from '../../common/errors';
import { RequestContext } from '../../common/types';
import { ledgerService } from '../ledger/ledgerService';
import { generateReference } from '../../../utils/formatters';

export interface SettlementParams {
  agentId: string;
  amountUSD: number;
  method: 'bank_wire' | 'cash_vault' | 'counter_hawala';
  reference: string;
  notes?: string;
}

export class AgentService {
  async getAgents(): Promise<Agent[]> {
    return [...db.agents];
  }

  async getAgentById(id: string): Promise<Agent> {
    const agent = db.agents.find(a => a.id === id);
    if (!agent) throw new NotFoundError('Agent', id);
    return { ...agent };
  }

  /**
   * Executes transactional clearing settlement between firm and clearing agent.
   */
  async executeSettlement(params: SettlementParams, ctx: RequestContext): Promise<Agent> {
    const { agentId, amountUSD, method, reference, notes } = params;
    if (amountUSD <= 0) {
      throw new ValidationError('Settlement amount must be greater than zero.');
    }

    return db.runTransaction(async () => {
      const agent = db.agents.find(a => a.id === agentId);
      if (!agent) throw new NotFoundError('Agent', agentId);

      const oldPayable = agent.netPayableUSD;
      agent.netPayableUSD = Math.max(0, agent.netPayableUSD - amountUSD);
      agent.lastSettlementDate = new Date().toISOString().split('T')[0];

      // Post double-entry settlement
      const setRef = reference || generateReference('SET');
      const dateStr = new Date().toISOString().split('T')[0];

      await ledgerService.postEntry({
        transactionRef: setRef,
        date: dateStr,
        lines: [
          {
            accountCode: '2010',
            accountName: `Due to Clearing Agents - ${agent.companyName}`,
            debit: amountUSD,
            credit: 0,
            currency: 'USD',
            description: `Settlement execution via ${method} (${setRef})`,
          },
          {
            accountCode: '1010-USD',
            accountName: 'Cash in Vault / Bank - USD',
            debit: 0,
            credit: amountUSD,
            currency: 'USD',
            description: `Funds cleared to agent ${agent.name} (${setRef})`,
          },
        ],
      });

      db.auditLogs.unshift({
        id: `AUD-${Date.now()}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        actorId: ctx.userId,
        actorName: ctx.fullName,
        actorRole: ctx.role,
        action: 'AGENT_SETTLEMENT',
        entityType: 'settlement',
        entityId: agent.id,
        details: `Settled ${amountUSD} USD with ${agent.name} via ${method}. Ref: ${setRef}`,
        beforeState: `Payable: ${oldPayable} USD`,
        afterState: `Payable: ${agent.netPayableUSD} USD`,
        severity: 'info',
        ipAddress: ctx.ipAddress,
      });

      return { ...agent };
    });
  }
}

export const agentService = new AgentService();
