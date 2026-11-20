import { SetMetadata } from '@nestjs/common';

export const AUDIT_KEY = 'audit';
/** ระบุ action / entity สำหรับ AuditLogInterceptor เช่น @Audit('UPDATE', 'equipment') */
export const Audit = (action: string, entityType: string) => SetMetadata(AUDIT_KEY, { action, entityType });
