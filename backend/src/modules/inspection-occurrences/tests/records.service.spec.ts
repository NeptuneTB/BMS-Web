import { describe, expect, it, vi } from 'vitest';
import type { AuthUser } from '../../../common/auth/auth-user.ts';
import { defaultPermissions } from '@bms/shared';
import { RecordsService } from '../records.service.ts';

const user = (
  role: AuthUser['role'],
  username = role.toLowerCase(),
): AuthUser => ({
  id: `id-${username}`,
  username,
  role,
  tokenVersion: 0,
  permissions: defaultPermissions(role),
});
const admin = user('ADMIN', 'admin2');
const tech = user('TECHNICIAN', 'tech1');
const viewer = user('VIEWER', 'user1');

function setup(row: { status: string } | null = { status: 'PENDING' }) {
  const repo = {
    findById: vi.fn().mockResolvedValue(
      row && { id: 'r1', date: new Date('2026-01-01T00:00:00Z'), ...row },
    ),
    updateIfStatus: vi.fn().mockResolvedValue(1),
    update: vi.fn().mockResolvedValue({}),
  };
  const audit = { record: vi.fn() };
  const autoConfirm = { sweep: vi.fn() };
  const tx = {
    maintenanceRequest: {
      updateMany: vi.fn().mockResolvedValue({ count: 1 }),
      update: vi.fn().mockResolvedValue({}),
    },
  };
  const prisma = {
    $transaction: vi.fn((fn: (t: typeof tx) => unknown) => fn(tx)),
  };
  const outbox = { add: vi.fn() };
  const svc = new RecordsService(
    repo as never,
    {} as never,
    autoConfirm as never,
    prisma as never,
    outbox as never,
    audit as never,
    {} as never,
  );
  return { svc, repo, audit, tx, outbox };
}

describe('RecordsService — การเปลี่ยนสถานะ / การยืนยัน', () => {
  it('ช่างตั้ง เสร็จสิ้น เองไม่ได้', () => {
    const { svc } = setup();
    expect(() => svc.statusChange('IN_PROGRESS', 'COMPLETED', tech)).toThrow(
      /เฉพาะ Admin/,
    );
  });

  it('ช่างเปลี่ยนสถานะงานที่ เสร็จสิ้น แล้วไม่ได้', () => {
    const { svc } = setup();
    expect(() => svc.statusChange('COMPLETED', 'IN_PROGRESS', tech)).toThrow();
  });

  it('ส่งงาน -> ตั้ง submittedAt และล้างผู้ยืนยัน', () => {
    const { svc } = setup();
    const d = svc.statusChange('IN_PROGRESS', 'PENDING_CONFIRMATION', tech);
    expect(d.status).toBe('PENDING_CONFIRMATION');
    expect(d.submittedAt).toBeInstanceOf(Date);
    expect(d.confirmedBy).toBeNull();
  });

  it('Admin ปิดงาน -> confirmedBy = username', () => {
    const { svc } = setup();
    const d = svc.statusChange('PENDING_CONFIRMATION', 'COMPLETED', admin);
    expect(d.confirmedBy).toBe('admin2');
    expect(d.submittedAt).toBeNull();
  });

  it('Viewer ส่งงานไม่ได้', () => {
    const { svc } = setup();
    expect(() =>
      svc.statusChange('PENDING', 'PENDING_CONFIRMATION', viewer),
    ).toThrow();
  });

  it('confirm ได้เฉพาะงาน รอการยืนยัน และกันชนกับการยืนยันอัตโนมัติ', async () => {
    const a = setup({ status: 'IN_PROGRESS' });
    await expect(a.svc.confirm('r1', admin)).rejects.toThrow(/รอการยืนยัน/);

    const b = setup({ status: 'PENDING_CONFIRMATION' });
    await b.svc.confirm('r1', admin);
    expect(b.tx.maintenanceRequest.updateMany).toHaveBeenCalledWith({
      where: { id: 'r1', status: 'PENDING_CONFIRMATION' },
      data: expect.objectContaining({
        status: 'COMPLETED',
        confirmedBy: 'admin2',
      }),
    });
    expect(b.outbox.add).toHaveBeenCalledWith(
      b.tx,
      'request.round-closed',
      { requestId: 'r1' },
    );
    expect(b.audit.record).toHaveBeenCalledWith(
      expect.objectContaining({ action: 'request.confirm' }),
    );

    const c = setup({ status: 'PENDING_CONFIRMATION' });
    c.tx.maintenanceRequest.updateMany.mockResolvedValue({ count: 0 });
    await expect(c.svc.confirm('r1', admin)).rejects.toThrow(/เปลี่ยนไปแล้ว/);
  });

  it('reject -> กลับเป็น กำลังดำเนินการ', async () => {
    const { svc, tx, outbox } = setup({ status: 'PENDING_CONFIRMATION' });
    await svc.reject('r1', 'แก้รูป', admin);
    expect(tx.maintenanceRequest.updateMany).toHaveBeenCalledWith({
      where: { id: 'r1', status: 'PENDING_CONFIRMATION' },
      data: expect.objectContaining({ status: 'IN_PROGRESS', submittedAt: null }),
    });
    expect(outbox.add).not.toHaveBeenCalled();
  });

  it('ช่างข้ามรอบเองไม่ได้ / เปลี่ยนวันที่เองไม่ได้', async () => {
    const { svc } = setup({ status: 'PENDING' });
    expect(() => svc.statusChange('PENDING', 'SKIPPED', tech)).toThrow(
      /ขอข้ามรอบ/,
    );
    await expect(
      svc.updateRequestSection('r1', { date: '2030-01-01' }, tech),
    ).rejects.toThrow(/ขอเลื่อนรอบ/);
  });

  it('ส่งงาน → outbox request.submitted (แจ้งเตือน Admin)', async () => {
    const { svc, outbox, tx } = setup({ status: 'IN_PROGRESS' });
    await svc.submit('r1', tech);
    expect(outbox.add).toHaveBeenCalledWith(tx, 'request.submitted', {
      requestId: 'r1',
      actor: 'tech1',
    });
  });

  it('submit ได้เฉพาะ รอดำเนินการ / กำลังดำเนินการ', async () => {
    const { svc } = setup({ status: 'COMPLETED' });
    await expect(svc.submit('r1', tech)).rejects.toThrow();
  });

  it('ไม่พบรายการ = 404', async () => {
    const { svc } = setup(null);
    await expect(svc.confirm('x', admin)).rejects.toThrow(/ไม่พบรายการ/);
  });
});

describe('RecordsService.validateInspection', () => {
  const { svc } = setup();
  it('รับรูปแบบที่ถูกต้อง', () => {
    expect(
      svc.validateInspection({
        tr: { status: 'ปกติ' },
        tr_type: { checked: ['Oil Type'], otherText: '' },
        mccb: { installed: true },
      }),
    ).toBeTruthy();
  });
  it('ปฏิเสธรูปแบบที่ไม่ถูกต้อง', () => {
    expect(() => svc.validateInspection([])).toThrow();
    expect(() => svc.validateInspection({ tr: 'x' })).toThrow();
    expect(() => svc.validateInspection({ tr: { evil: 1 } })).toThrow();
    expect(() => svc.validateInspection({ 'a b': {} })).toThrow();
    expect(() =>
      svc.validateInspection({ tr: { text: 'x'.repeat(200_000) } }),
    ).toThrow(/ใหญ่เกินไป/);
  });
});

describe('RecordsService.findAll — แบ่งหน้า', () => {
  const build = () => {
    const { svc, repo } = setup();
    Object.assign(repo, {
      findFull: vi.fn().mockResolvedValue([]),
      count: vi.fn().mockResolvedValue(123),
    });
    return { svc, repo: repo as unknown as { findFull: ReturnType<typeof vi.fn>; count: ReturnType<typeof vi.fn> } };
  };

  it('ไม่ระบุ page/limit → หน้า 1 ครั้งละ 50 รายการ และคืนยอดรวม', async () => {
    const { svc, repo } = build();
    const r = await svc.findAll({});
    expect(repo.findFull).toHaveBeenCalledWith({}, { skip: 0, take: 50 });
    expect(r).toMatchObject({ items: [], total: 123, page: 1, limit: 50 });
  });

  it('page 3 limit 20 → ข้าม 40 แถว', async () => {
    const { svc, repo } = build();
    await svc.findAll({ deviceId: 'ups-1', page: 3, limit: 20 });
    expect(repo.findFull).toHaveBeenCalledWith(
      { deviceId: 'ups-1' },
      { skip: 40, take: 20 },
    );
    expect(repo.count).toHaveBeenCalledWith({ deviceId: 'ups-1' });
  });
});
