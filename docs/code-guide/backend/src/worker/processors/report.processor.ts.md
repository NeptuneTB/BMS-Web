# `backend/src/worker/processors/report.processor.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/worker/processors/`](README.md) · ไฟล์จริง: [`backend/src/worker/processors/report.processor.ts`](../../../../../../backend/src/worker/processors/report.processor.ts)

## ไฟล์นี้ทำอะไร

งานเบื้องหลัง: สร้างไฟล์รายงาน (งานที่ใช้เวลานาน จึงทำเบื้องหลัง) — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/worker/worker.module.ts`](../worker.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงป้าย @Injectable

**บรรทัด 3**

```ts
/** สร้างไฟล์รายงาน PDF / Excel — queue: QUEUES.reports */
```

คอมเมนต์ และชื่อคิวที่รับงาน

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 5**

```ts
export class ReportProcessor {
```

ประกาศ class

**บรรทัด 6–9**

```ts
  /** รับ job */
  async process(job: unknown) {
    // TODO
  }
```

process — รับงานจากคิว (ยังไม่ได้ทำ)

**บรรทัด 11–14**

```ts
  /** สร้าง PDF */
  async renderPdf(reportType: string, query: unknown) {
    // TODO
  }
```

renderPdf — สร้างไฟล์ PDF (ยังไม่ได้ทำ)

**บรรทัด 16–19**

```ts
  /** สร้าง Excel */
  async renderExcel(reportType: string, query: unknown) {
    // TODO
  }
```

renderExcel — สร้างไฟล์ Excel (ยังไม่ได้ทำ)

**บรรทัด 20**

```ts
}
```

ปิด class
