# `backend/src/worker/processors/inspection-scheduler.processor.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/worker/processors/`](README.md) · ไฟล์จริง: [`backend/src/worker/processors/inspection-scheduler.processor.ts`](../../../../../../backend/src/worker/processors/inspection-scheduler.processor.ts)

## ไฟล์นี้ทำอะไร

งานเบื้องหลัง: สร้างรอบตรวจล่วงหน้าตามแผนบำรุงรักษา (ทำซ้ำได้โดยไม่สร้างซ้อน — idempotent) — ยังไม่ได้ทำ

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
/** สร้าง Inspection Occurrences ล่วงหน้าตามแผน (idempotent) — queue: QUEUES.inspectionScheduler */
```

คอมเมนต์ และชื่อคิวที่รับงาน

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 5**

```ts
export class InspectionSchedulerProcessor {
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
  /** สร้างรอบตรวจของแผนเดียว */
  async generateForPlan(planId: string, horizonDays: number) {
    // TODO
  }
```

generateForPlan — สร้างรอบตรวจของแผนเดียว ล่วงหน้ากี่วัน (ยังไม่ได้ทำ)

**บรรทัด 16–19**

```ts
  /** สร้างรอบตรวจของทุกแผนที่ active */
  async generateAll(horizonDays: number) {
    // TODO
  }
```

generateAll — สร้างรอบตรวจของทุกแผนที่เปิดใช้ (ยังไม่ได้ทำ)

**บรรทัด 21–24**

```ts
  /** เปลี่ยนรอบที่เลยกำหนดเป็น OVERDUE */
  async markOverdue() {
    // TODO
  }
```

markOverdue — เปลี่ยนรอบที่เลยกำหนดเป็น "เลยกำหนด" (ยังไม่ได้ทำ)

**บรรทัด 25**

```ts
}
```

ปิด class
