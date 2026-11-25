import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';
import { fmtDateTime } from '../report.labels.ts';
import type { Report, ReportSection } from '../report.types.ts';

/** ฟอนต์ไทย Sarabun (OFL — backend/assets/fonts) */
const FONT_DIR = new URL('../../../../assets/fonts/', import.meta.url);
const FONT = fileURLToPath(new URL('Sarabun-Regular.ttf', FONT_DIR));
const FONT_BOLD = fileURLToPath(new URL('Sarabun-Bold.ttf', FONT_DIR));

const MARGIN = 36;
const PAD = 4;
const SIZE = 9;
const PRIMARY = '#a71489';

/** รายงาน -> PDF (A4 แนวนอน): หัวรายงาน + สรุป + ตารางแต่ละหัวข้อ (หัวตารางซ้ำทุกหน้า) */
export function renderPdf(report: Report): Promise<Buffer> {
  const doc = new PDFDocument({
    size: 'A4',
    layout: 'landscape',
    margin: MARGIN,
    bufferPages: true,
    info: { Title: report.title, Creator: 'BMS' },
  });
  doc.registerFont('th', FONT);
  doc.registerFont('th-bold', FONT_BOLD);
  const chunks: Buffer[] = [];
  doc.on('data', (c: Buffer) => chunks.push(c));
  const done = new Promise<Buffer>((resolve, reject) => {
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);
  });

  const width = doc.page.width - MARGIN * 2;

  // ---- หัวรายงาน ----
  doc.font('th-bold').fontSize(16).fillColor(PRIMARY).text(report.title);
  doc.moveDown(0.3);
  doc.font('th').fontSize(10).fillColor('#000');
  for (const [k, v] of report.meta) doc.text(`${k}: ${v}`);
  doc
    .fillColor('#555')
    .text(
      `ออกรายงานเมื่อ ${fmtDateTime(report.generatedAt)} โดย ${report.generatedBy}`,
    );
  if (report.summary.length) {
    doc.moveDown(0.5).fillColor('#000').font('th-bold').text('สรุป');
    doc.font('th');
    const line = report.summary.map(([k, v]) => `${k} ${v}`).join('   ·   ');
    doc.text(line, { width });
  }

  for (const sec of report.sections) table(doc, sec, width);

  // ---- เลขหน้า ----
  const range = doc.bufferedPageRange();
  for (let i = 0; i < range.count; i++) {
    doc.switchToPage(range.start + i);
    // เขียนในขอบล่าง: ปิดขอบชั่วคราว ไม่ให้ pdfkit ขึ้นหน้าใหม่
    const bottomMargin = doc.page.margins.bottom;
    doc.page.margins.bottom = 0;
    doc
      .font('th')
      .fontSize(8)
      .fillColor('#777')
      .text(
        `${report.title} — หน้า ${i + 1}/${range.count}`,
        MARGIN,
        doc.page.height - MARGIN + 10,
        { width, align: 'right', lineBreak: false },
      );
    doc.page.margins.bottom = bottomMargin;
  }
  doc.end();
  return done;
}

/** ตาราง 1 หัวข้อ (ขึ้นหน้าใหม่เมื่อไม่พอ และพิมพ์หัวตารางซ้ำ) */
function table(doc: PDFKit.PDFDocument, sec: ReportSection, width: number) {
  const total = sec.columns.reduce((a, c) => a + c.width, 0);
  const widths = sec.columns.map((c) => (c.width / total) * width);
  const bottom = () => doc.page.height - MARGIN - 14;

  const rowHeight = (cells: string[], font: string) => {
    doc.font(font).fontSize(SIZE);
    return (
      Math.max(
        ...cells.map((c, i) =>
          doc.heightOfString(c || ' ', { width: widths[i] - PAD * 2 }),
        ),
      ) +
      PAD * 2
    );
  };
  const drawRow = (cells: string[], y: number, h: number, header: boolean) => {
    let x = MARGIN;
    if (header) doc.rect(MARGIN, y, width, h).fill(PRIMARY);
    doc.font(header ? 'th-bold' : 'th').fontSize(SIZE).fillColor(header ? '#fff' : '#000');
    cells.forEach((c, i) => {
      doc.text(c || '', x + PAD, y + PAD, { width: widths[i] - PAD * 2 });
      x += widths[i];
    });
    doc
      .moveTo(MARGIN, y + h)
      .lineTo(MARGIN + width, y + h)
      .lineWidth(0.5)
      .strokeColor('#ccc')
      .stroke();
  };

  const headers = sec.columns.map((c) => c.header);
  const headH = rowHeight(headers, 'th-bold');
  doc.moveDown(1);
  if (doc.y + 20 + headH * 2 > bottom()) doc.addPage();
  doc.font('th-bold').fontSize(12).fillColor(PRIMARY).text(sec.title, MARGIN, doc.y);
  doc.moveDown(0.3);
  let y = doc.y;
  drawRow(headers, y, headH, true);
  y += headH;

  if (!sec.rows.length) {
    doc.font('th').fontSize(SIZE).fillColor('#777').text(sec.empty ?? 'ไม่มีข้อมูล', MARGIN + PAD, y + PAD);
    doc.y = y + 20;
    return;
  }
  for (const r of sec.rows) {
    const h = rowHeight(r, 'th');
    if (y + h > bottom()) {
      doc.addPage();
      y = MARGIN;
      drawRow(headers, y, headH, true);
      y += headH;
    }
    drawRow(r, y, h, false);
    y += h;
  }
  doc.x = MARGIN;
  doc.y = y + 4;
}
