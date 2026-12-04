import { renderPdf } from './pdf.renderer.ts';
import type { Report } from '../report.types.ts';

const report: Report = {
  title: 'รายงานสรุปงานประจำเดือน ธันวาคม 2569',
  meta: [['ช่วงเวลา', '01-12-2569 ถึง 31-12-2569']],
  summary: [['ข้ามรอบ', '1']],
  sections: [
    {
      title: 'Work Order ที่เปิดในเดือน',
      columns: [
        { header: 'ลำดับ', width: 1 },
        { header: 'หัวข้อ', width: 3 },
      ],
      rows: [['1', 'น้ำรั่ว ต่ำ คำขอ ตำแหน่ง ทำงาน']],
    },
  ],
  fileName: 'x',
  generatedAt: new Date('2026-12-04T02:14:00.000Z'),
  generatedBy: 'admin1',
};

describe('renderPdf', () => {
  it('สร้าง PDF ได้เมื่อมีสระ "ำ" ในข้อความ', async () => {
    const buf = await renderPdf(report);
    expect(buf.subarray(0, 5).toString()).toBe('%PDF-');
    expect(buf.length).toBeGreaterThan(1000);
  });

  it('ไม่แก้ข้อมูลรายงานต้นฉบับ (normalize คัดลอกใหม่)', async () => {
    await renderPdf(report);
    expect(report.title).toContain('ประจำเดือน');
    expect(report.sections[0].rows[0][1]).toContain('ำ');
  });
});
