# `backend/src/worker/processors/report.processor.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/worker/processors/report.processor.ts`](../../../../../../../backend/src/worker/processors/report.processor.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

งานเบื้องหลัง: สร้างไฟล์รายงาน (งานที่ใช้เวลานาน จึงทำเบื้องหลัง) — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงป้าย @Injectable

**บรรทัด 13**

```ts
/** สร้างไฟล์รายงาน PDF / Excel — queue: QUEUES.reports */
```

คอมเมนต์ และชื่อคิวที่รับงาน

**บรรทัด 14**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 15**

```ts
export class ReportProcessor {
```

ประกาศ class

**บรรทัด 16–19**

```ts
  /** รับ job */
  async process(job: unknown) {
    // TODO
  }
```

process — รับงานจากคิว (ยังไม่ได้ทำ)

**บรรทัด 21–24**

```ts
  /** สร้าง PDF */
  async renderPdf(reportType: string, query: unknown) {
    // TODO
  }
```

renderPdf — สร้างไฟล์ PDF (ยังไม่ได้ทำ)

**บรรทัด 26–29**

```ts
  /** สร้าง Excel */
  async renderExcel(reportType: string, query: unknown) {
    // TODO
  }
```

renderExcel — สร้างไฟล์ Excel (ยังไม่ได้ทำ)

**บรรทัด 30**

```ts
}
```

ปิด class
