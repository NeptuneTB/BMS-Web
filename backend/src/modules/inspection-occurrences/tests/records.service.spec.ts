import { describe, expect, it, vi } from 'vitest';
import type { AuthUser } from '../../../common/auth/auth-user.ts';
import { RecordsService } from '../records.service.ts';

const user = (
  role: AuthUser['role'],
  username = role.toLowerCase(),
): AuthUser => ({ id: `id-${username}`, username, role, tokenVersion: 0 });
const admin = user('ADMIN', 'admin2');
const tech = user('TECHNICIAN', 'tech1');
const viewer = user('VIEWER', 'user1');

function setup(row: { status: string } | null = { status: 'PENDING' }) {
  const repo = {
    findById: vi.fn().mockResolvedValue(row && { id: 'r1', ...row }),
    updateIfStatus: vi.fn().mockResolvedValue(1),
    update: vi.fn().mockResolvedValue({}),
  };
  const audit = { record: vi.fn() };
  const autoConfirm = { sweep: vi.fn() };
  const svc = new RecordsService(
    repo as never,
    {} as never,
    autoConfirm as never,
    audit as never,
    {} as never,
  );
  return { svc, repo, audit };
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
    expect(b.repo.updateIfStatus).toHaveBeenCalledWith(
      'r1',
      'PENDING_CONFIRMATION',
      expect.objectContaining({ status: 'COMPLETED', confirmedBy: 'admin2' }),
    );
    expect(b.audit.record).toHaveBeenCalledWith(
      expect.objectContaining({ action: 'request.confirm' }),
    );

    const c = setup({ status: 'PENDING_CONFIRMATION' });
    c.repo.updateIfStatus.mockResolvedValue(0); // ระบบยืนยันอัตโนมัติไปก่อนแล้ว
    await expect(c.svc.confirm('r1', admin)).rejects.toThrow(/เปลี่ยนไปแล้ว/);
  });

  it('reject -> กลับเป็น กำลังดำเนินการ', async () => {
    const { svc, repo } = setup({ status: 'PENDING_CONFIRMATION' });
    await svc.reject('r1', 'แก้รูป', admin);
    expect(repo.updateIfStatus).toHaveBeenCalledWith(
      'r1',
      'PENDING_CONFIRMATION',
      expect.objectContaining({ status: 'IN_PROGRESS', submittedAt: null }),
    );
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
