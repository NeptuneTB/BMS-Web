import { fmtDate, fmtDateTime, toBE } from './report.labels.ts';

describe('report.labels — ปี พ.ศ.', () => {
  it('toBE บวก 543', () => {
    expect(toBE(2026)).toBe(2569);
  });

  it('fmtDate แสดง DD-MM-YYYY โดยปีเป็น พ.ศ.', () => {
    expect(fmtDate(new Date('2026-12-04T00:00:00.000Z'))).toBe('04-12-2569');
    expect(fmtDate(null)).toBe('');
  });

  it('fmtDateTime ใช้เวลาไทย (UTC+7) และปี พ.ศ.', () => {
    expect(fmtDateTime(new Date('2026-12-04T02:14:00.000Z'))).toBe(
      '04-12-2569 09:14',
    );
    // ข้ามวันตามเวลาไทย
    expect(fmtDateTime(new Date('2026-12-31T20:00:00.000Z'))).toBe(
      '01-01-2570 03:00',
    );
    expect(fmtDateTime(undefined)).toBe('');
  });
});
