import ExcelJS from 'exceljs';
import { fmtDateTime } from '../report.labels.ts';
import type { Report } from '../report.types.ts';

/** ชื่อ sheet: ไม่เกิน 31 ตัวอักษร และห้าม : \ / ? * [ ] */
const sheetName = (s: string) => s.replace(/[:\\/?*[\]]/g, ' ').slice(0, 31);

/** รายงาน -> ไฟล์ .xlsx: sheet "สรุป" + หนึ่ง sheet ต่อหัวข้อ (หัวตาราง ตรึงไว้ + ตัวกรอง) */
export async function renderXlsx(report: Report): Promise<Buffer> {
  const wb = new ExcelJS.Workbook();
  wb.creator = 'BMS';
  wb.created = report.generatedAt;

  const summary = wb.addWorksheet('สรุป');
  summary.columns = [{ width: 32 }, { width: 50 }];
  summary.addRow([report.title]).font = { bold: true, size: 14 };
  summary.addRow([]);
  for (const [k, v] of report.meta) summary.addRow([k, v]);
  summary.addRow(['ออกรายงานเมื่อ', fmtDateTime(report.generatedAt)]);
  summary.addRow(['ออกรายงานโดย', report.generatedBy]);
  if (report.summary.length) {
    summary.addRow([]);
    summary.addRow(['สรุป']).font = { bold: true };
    for (const [k, v] of report.summary) summary.addRow([k, v]);
  }

  for (const sec of report.sections) {
    const ws = wb.addWorksheet(sheetName(sec.title), {
      views: [{ state: 'frozen', ySplit: 1 }],
    });
    ws.columns = sec.columns.map((c) => ({ header: c.header, width: c.width }));
    const head = ws.getRow(1);
    head.font = { bold: true, color: { argb: 'FFFFFFFF' } };
    head.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFA71489' } };
    for (const r of sec.rows) ws.addRow(r);
    ws.eachRow((row, i) => {
      if (i > 1) row.alignment = { vertical: 'top', wrapText: true };
    });
    if (sec.rows.length)
      ws.autoFilter = {
        from: { row: 1, column: 1 },
        to: { row: 1, column: sec.columns.length },
      };
    else ws.addRow([sec.empty ?? 'ไม่มีข้อมูล']);
  }
  return Buffer.from(await wb.xlsx.writeBuffer());
}
