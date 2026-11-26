import { describe, expect, it, vi } from 'vitest';
import { AuditLogsService } from '../audit-logs.service.ts';

describe('AuditLogsService', () => {
  it('บันทึกลงตาราง audit_logs', async () => {
    const create = vi.fn().mockResolvedValue({});
    await new AuditLogsService({ auditLog: { create } } as never).record({
      actor: 'admin1',
      action: 'user.create',
      entityType: 'user',
      entityId: 'u1',
    });
    expect(create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        actor: 'admin1',
        action: 'user.create',
        entityId: 'u1',
        ip: null,
      }),
    });
  });

  it('บันทึกพลาดไม่ทำให้งานหลักล้ม', async () => {
    const create = vi.fn().mockRejectedValue(new Error('db down'));
    await expect(
      new AuditLogsService({ auditLog: { create } } as never).record({
        actor: null,
        action: 'x',
        entityType: 'y',
      }),
    ).resolves.toBeUndefined();
  });
});
