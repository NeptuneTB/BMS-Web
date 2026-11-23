# `backend/src/worker/scheduler.service.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/worker/scheduler.service.ts`](../../../../../../backend/src/worker/scheduler.service.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

นาฬิกาปลุกของ Worker — ตั้งเวลางานประจำ (ใช้เวลาของเซิร์ฟเวอร์ ไม่ใช่เวลาบนเครื่องผู้ใช้) — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงป้าย @Injectable

**บรรทัด 13**

```ts
/** ตั้งเวลางานประจำ (cron) — เวลาอ้างอิงจาก server ไม่ใช่ browser */
```

คอมเมนต์

**บรรทัด 14**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 15**

```ts
export class SchedulerService {
```

ประกาศ class SchedulerService

**บรรทัด 16–19**

```ts
  /** ลงทะเบียนงานประจำทั้งหมด */
  registerJobs() {
    // TODO
  }
```

registerJobs — ลงทะเบียนงานประจำทั้งหมด (ยังไม่ได้ทำ)

**บรรทัด 21–24**

```ts
  /** สร้างรอบตรวจล่วงหน้าทุกวัน */
  async dailyGenerateOccurrences() {
    // TODO
  }
```

dailyGenerateOccurrences — ทุกวัน: สร้างรอบตรวจล่วงหน้าตามแผน (ยังไม่ได้ทำ)

**บรรทัด 26–29**

```ts
  /** ตรวจงานใกล้ครบกำหนด / เกินกำหนด */
  async hourlyCheckDue() {
    // TODO
  }
```

hourlyCheckDue — ทุกชั่วโมง: หางานใกล้ถึงกำหนด/เลยกำหนด เพื่อแจ้งเตือนในกระดิ่ง (ยังไม่ได้ทำ)

**บรรทัด 31–34**

```ts
  /** งานทำความสะอาดรายคืน */
  async nightlyCleanup() {
    // TODO
  }
```

nightlyCleanup — ทุกคืน: งานทำความสะอาด เช่น ลบไฟล์ที่ไม่มีเจ้าของ (ยังไม่ได้ทำ)

**บรรทัด 35**

```ts
}
```

ปิด class
