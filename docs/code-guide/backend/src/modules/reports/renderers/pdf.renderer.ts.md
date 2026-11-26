# `backend/src/modules/reports/renderers/pdf.renderer.ts`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/reports/renderers/`](README.md) · ไฟล์จริง: [`backend/src/modules/reports/renderers/pdf.renderer.ts`](../../../../../../../backend/src/modules/reports/renderers/pdf.renderer.ts) · 136 บรรทัด

## ไฟล์นี้ทำอะไร

แปลงรายงานเป็น PDF (A4 แนวนอน, ฟอนต์ไทย Sarabun): หัวรายงาน สรุป ตารางแต่ละหัวข้อ (หัวตารางซ้ำทุกหน้า) และเลขหน้า

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/modules/reports/report.labels.ts`](../report.labels.ts.md) — `fmtDateTime`
- [`backend/src/modules/reports/report.types.ts`](../report.types.ts.md) — `Report`, `ReportSection`

**ใช้ไลบรารีภายนอก:** `node:url`, `pdfkit`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/reports/reports.service.ts`](../reports.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `renderPdf`

ฟังก์ชัน · export · [บรรทัด 16](../../../../../../../backend/src/modules/reports/renderers/pdf.renderer.ts#L16)

```ts
export function renderPdf(report: Report): Promise<Buffer>
```

รายงาน -> PDF (A4 แนวนอน): หัวรายงาน + สรุป + ตารางแต่ละหัวข้อ (หัวตารางซ้ำทุกหน้า)

### `table`

ฟังก์ชัน · [บรรทัด 75](../../../../../../../backend/src/modules/reports/renderers/pdf.renderer.ts#L75)

```ts
function table(doc: PDFKit.PDFDocument, sec: ReportSection, width: number)
```

ตาราง 1 หัวข้อ (ขึ้นหน้าใหม่เมื่อไม่พอ และพิมพ์หัวตารางซ้ำ)

#### `table › bottom`

ฟังก์ชันย่อย · [บรรทัด 78](../../../../../../../backend/src/modules/reports/renderers/pdf.renderer.ts#L78)

```ts
const bottom = () => doc.page.height - MARGIN - 14;
```

#### `table › rowHeight`

ฟังก์ชันย่อย · [บรรทัด 80](../../../../../../../backend/src/modules/reports/renderers/pdf.renderer.ts#L80)

```ts
const rowHeight = (cells: string[], font: string) => {
```

#### `table › drawRow`

ฟังก์ชันย่อย · [บรรทัด 91](../../../../../../../backend/src/modules/reports/renderers/pdf.renderer.ts#L91)

```ts
const drawRow = (cells: string[], y: number, h: number, header: boolean) => {
```
