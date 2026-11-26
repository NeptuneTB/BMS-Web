# `backend/src/modules/reports/report.types.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/reports/`](README.md) · ไฟล์จริง: [`backend/src/modules/reports/report.types.ts`](../../../../../../backend/src/modules/reports/report.types.ts) · 25 บรรทัด

## ไฟล์นี้ทำอะไร

โครงรายงานกลาง (หัวข้อ คอลัมน์ แถว) — สร้างครั้งเดียวแล้วแปลงเป็น PDF หรือ Excel

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/reports/renderers/pdf.renderer.ts`](renderers/pdf.renderer.ts.md)
- [`backend/src/modules/reports/renderers/xlsx.renderer.ts`](renderers/xlsx.renderer.ts.md)
- [`backend/src/modules/reports/reports.controller.ts`](reports.controller.ts.md)
- [`backend/src/modules/reports/reports.service.ts`](reports.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ReportColumn`

ชนิดข้อมูล (type) · export · [บรรทัด 2](../../../../../../backend/src/modules/reports/report.types.ts#L2)

```ts
export interface ReportColumn {
```

โครงรายงานกลาง — ตัวสร้างข้อมูล (reports.service) สร้างครั้งเดียว แล้ว render เป็น PDF หรือ Excel

### `ReportSection`

ชนิดข้อมูล (type) · export · [บรรทัด 7](../../../../../../backend/src/modules/reports/report.types.ts#L7)

```ts
export interface ReportSection {
```

### `Report`

ชนิดข้อมูล (type) · export · [บรรทัด 14](../../../../../../backend/src/modules/reports/report.types.ts#L14)

```ts
export interface Report {
```

### `ReportFormat`

ชนิดข้อมูล (type) · export · [บรรทัด 24](../../../../../../backend/src/modules/reports/report.types.ts#L24)

```ts
export type ReportFormat = 'pdf' | 'xlsx';
```
