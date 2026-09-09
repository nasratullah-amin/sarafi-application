import { db } from '../../database/db';
import { AuditLog } from '../../../types/finance';

export class AuditService {
  async getLogs(filter?: {
    entityType?: string;
    entityId?: string;
    actorId?: string;
    severity?: string;
    limit?: number;
  }): Promise<AuditLog[]> {
    let logs = [...db.auditLogs];

    if (filter?.entityType) {
      logs = logs.filter(l => l.entityType === filter.entityType);
    }
    if (filter?.entityId) {
      logs = logs.filter(l => l.entityId === filter.entityId);
    }
    if (filter?.actorId) {
      logs = logs.filter(l => l.actorId === filter.actorId);
    }
    if (filter?.severity) {
      logs = logs.filter(l => l.severity === filter.severity);
    }

    const limit = filter?.limit || 100;
    return logs.slice(0, limit);
  }
}

export const auditService = new AuditService();
