import { describe, expect, it, vi } from 'vitest';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import { defaultPermissions } from '../../common/permissions/permissions.ts';
import { UsersService } from './users.service.ts';

const actor = (role: AuthUser['role']): AuthUser => ({
  id: 'me',
  username: 'me',
  role,
  tokenVersion: 0,
  permissions: defaultPermissions(role),
});
const row = (over: object = {}) => ({
  id: 'u1',
  username: 'tech9',
  role: 'TECHNICIAN',
  active: true,
  passwordHash: 'h',
  ...over,
});

function setup(target = row(), otherSupers = 1) {
  const repo = {
    findById: vi.fn().mockResolvedValue(target),
    findByUsername: vi.fn().mockResolvedValue(null),
    update: vi
      .fn()
      .mockImplementation((_id, d) => Promise.resolve({ ...target, ...d })),
    delete: vi.fn(),
    countActiveSuperAdmins: vi.fn().mockResolvedValue(otherSupers),
    hasRequests: vi.fn().mockResolvedValue(false),
  };
  return {
    svc: new UsersService(repo as never, { record: vi.fn() } as never),
    repo,
  };
}

describe('UsersService — สิทธิ์จัดการบัญชี', () => {
  it('Admin จัดการบัญชี Admin ไม่ได้', () => {
    const { svc } = setup();
    expect(() => svc.assertCanManage(actor('ADMIN'), 'ADMIN')).toThrow();
    expect(() =>
      svc.assertCanManage(actor('ADMIN'), 'TECHNICIAN'),
    ).not.toThrow();
    expect(() =>
      svc.assertCanManage(actor('SUPER_ADMIN'), 'ADMIN'),
    ).not.toThrow();
    expect(() => svc.assertCanManage(actor('TECHNICIAN'), 'VIEWER')).toThrow();
  });

  it('ระงับ Super Admin คนสุดท้ายไม่ได้', async () => {
    const { svc } = setup(row({ role: 'SUPER_ADMIN' }), 0);
    await expect(
      svc.update('u1', { active: false }, actor('SUPER_ADMIN')),
    ).rejects.toThrow(/Super Admin/);
  });

  it('ระงับบัญชี -> เพิ่ม tokenVersion (ตัด session เดิม)', async () => {
    const { svc, repo } = setup();
    await svc.update('u1', { active: false }, actor('ADMIN'));
    expect(repo.update).toHaveBeenCalledWith(
      'u1',
      expect.objectContaining({
        active: false,
        tokenVersion: { increment: 1 },
      }),
    );
  });

  it('รหัสผ่านสั้นเกินไม่ได้', () => {
    const { svc } = setup();
    expect(() => svc.assertPasswordPolicy('12345')).toThrow(/อย่างน้อย 6/);
    expect(() => svc.assertPasswordPolicy('12345678')).not.toThrow();
  });

  it('ลบบัญชีที่มี Request ไม่ได้ (ให้ระงับแทน)', async () => {
    const { svc, repo } = setup();
    repo.hasRequests.mockResolvedValue(true);
    await expect(svc.remove('u1', actor('ADMIN'))).rejects.toThrow(
      /ระงับบัญชีแทน/,
    );
  });
});
