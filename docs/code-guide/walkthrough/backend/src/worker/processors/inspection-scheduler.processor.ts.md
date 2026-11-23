# `backend/src/worker/processors/inspection-scheduler.processor.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/worker/processors/inspection-scheduler.processor.ts`](../../../../../../../backend/src/worker/processors/inspection-scheduler.processor.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

งานเบื้องหลัง: สร้างรอบตรวจล่วงหน้าตามแผนบำรุงรักษา (ทำซ้ำได้โดยไม่สร้างซ้อน — idempotent) — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงป้าย @Injectable

**บรรทัด 13**

```ts
/** สร้าง Inspection Occurrences ล่วงหน้าตามแผน (idempotent) — queue: QUEUES.inspectionScheduler */
```

คอมเมนต์ และชื่อคิวที่รับงาน

**บรรทัด 14**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 15**

```ts
export class InspectionSchedulerProcessor {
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
  /** สร้างรอบตรวจของแผนเดียว */
  async generateForPlan(planId: string, horizonDays: number) {
    // TODO
  }
```

generateForPlan — สร้างรอบตรวจของแผนเดียว ล่วงหน้ากี่วัน (ยังไม่ได้ทำ)

**บรรทัด 26–29**

```ts
  /** สร้างรอบตรวจของทุกแผนที่ active */
  async generateAll(horizonDays: number) {
    // TODO
  }
```

generateAll — สร้างรอบตรวจของทุกแผนที่เปิดใช้ (ยังไม่ได้ทำ)

**บรรทัด 31–34**

```ts
  /** เปลี่ยนรอบที่เลยกำหนดเป็น OVERDUE */
  async markOverdue() {
    // TODO
  }
```

markOverdue — เปลี่ยนรอบที่เลยกำหนดเป็น "เลยกำหนด" (ยังไม่ได้ทำ)

**บรรทัด 35**

```ts
}
```

ปิด class
