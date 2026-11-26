import { describe, expect, it } from 'vitest';
import { addInterval, parseYmd, ymd } from './date.util.ts';

describe('addInterval (รอบตรวจ — นับจากวันแรกของชุด)', () => {
  const d = (s: string) => parseYmd(s);
  it('วัน / สัปดาห์', () => {
    expect(ymd(addInterval(d('2026-11-25'), 'DAY', 10))).toBe('2026-12-05');
    expect(ymd(addInterval(d('2026-12-28'), 'WEEK', 1))).toBe('2027-01-04');
  });
  it('เดือน: วันที่ไม่มีในเดือนปลายทาง → วันสุดท้ายของเดือน และไม่ไหล', () => {
    const start = d('2026-01-31');
    expect(ymd(addInterval(start, 'MONTH', 1))).toBe('2026-02-28');
    expect(ymd(addInterval(start, 'MONTH', 2))).toBe('2026-03-31');
    expect(ymd(addInterval(d('2027-11-30'), 'MONTH', 3))).toBe('2028-02-29');
  });
  it('ปี: 29 ก.พ. → 28 ก.พ. ในปีที่ไม่ใช่อธิกสุรทิน', () => {
    expect(ymd(addInterval(d('2028-02-29'), 'YEAR', 1))).toBe('2029-02-28');
    expect(ymd(addInterval(d('2028-02-29'), 'YEAR', 4))).toBe('2032-02-29');
  });
});
