# `backend/src/worker/scheduler.service.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `backend/src/worker/`](README.md) · ไฟล์จริง: [`backend/src/worker/scheduler.service.ts`](../../../../../backend/src/worker/scheduler.service.ts)

## ไฟล์นี้ทำอะไร

นาฬิกาปลุกของ Worker — ตั้งเวลางานประจำ (ใช้เวลาของเซิร์ฟเวอร์ ไม่ใช่เวลาบนเครื่องผู้ใช้) — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/worker/worker.module.ts`](worker.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงป้าย @Injectable

**บรรทัด 3**

```ts
/** ตั้งเวลางานประจำ (cron) — เวลาอ้างอิงจาก server ไม่ใช่ browser */
```

คอมเมนต์

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 5**

```ts
export class SchedulerService {
```

ประกาศ class SchedulerService

**บรรทัด 6–9**

```ts
  /** ลงทะเบียนงานประจำทั้งหมด */
  registerJobs() {
    // TODO
  }
```

registerJobs — ลงทะเบียนงานประจำทั้งหมด (ยังไม่ได้ทำ)

**บรรทัด 11–14**

```ts
  /** สร้างรอบตรวจล่วงหน้าทุกวัน */
  async dailyGenerateOccurrences() {
    // TODO
  }
```

dailyGenerateOccurrences — ทุกวัน: สร้างรอบตรวจล่วงหน้าตามแผน (ยังไม่ได้ทำ)

**บรรทัด 16**

```ts
  /** ทุก 15 นาที: ยืนยันอัตโนมัติงานที่ รอการยืนยัน ครบเวลาที่ตั้งไว้ตอนสร้าง Request (records.service.autoConfirmDue) */
```

คอมเมนต์: ทุก 15 นาที ยืนยันอัตโนมัติงานที่ รอการยืนยัน ครบเวลาที่ตั้งไว้ตอนสร้าง Request (เรียก records.service.autoConfirmDue)

**บรรทัด 17–19**

```ts
  async autoConfirmPendingRecords() {
    // TODO
  }
```

ฟังก์ชัน autoConfirmPendingRecords — ยังไม่ได้ทำ (TODO)

**บรรทัด 21–24**

```ts
  /** ตรวจงานใกล้ครบกำหนด / เกินกำหนด */
  async hourlyCheckDue() {
    // TODO
  }
```

hourlyCheckDue — ทุกชั่วโมง: หางานใกล้ถึงกำหนด/เลยกำหนด เพื่อแจ้งเตือนในกระดิ่ง (ยังไม่ได้ทำ)

**บรรทัด 26–29**

```ts
  /** งานทำความสะอาดรายคืน */
  async nightlyCleanup() {
    // TODO
  }
```

nightlyCleanup — ทุกคืน: งานทำความสะอาด เช่น ลบไฟล์ที่ไม่มีเจ้าของ (ยังไม่ได้ทำ)

**บรรทัด 30**

```ts
}
```

ปิด class
