/** Audit Log */
export interface AuditLogsEntity {
  id: string;
  actorId: string;
  action: string;
  entityType: string;
  entityId: string;
  changes?: unknown;
  ip?: string;
  userAgent?: string;
  requestId?: string;
  createdAt: Date;
}
