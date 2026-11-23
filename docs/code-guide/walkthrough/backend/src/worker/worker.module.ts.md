# `backend/src/worker/worker.module.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/worker/worker.module.ts`](../../../../../../backend/src/worker/worker.module.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

ทะเบียนของ Worker — บอกว่า Worker มีงานเบื้องหลังอะไรบ้าง และใช้โมดูลไหนร่วมกับ API

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (22 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 23**

```ts
import { Module } from '@nestjs/common';
```

ดึงป้าย @Module

**บรรทัด 24**

```ts
import { DatabaseModule } from '../database/database.module.ts';
```

ดึงโมดูลฐานข้อมูล

**บรรทัด 25**

```ts
import { FileStorageModule } from '../integrations/file-storage/file-storage.module.ts';
```

ดึงโมดูลที่เก็บไฟล์

**บรรทัด 26**

```ts
import { OutboxModule } from '../modules/outbox/outbox.module.ts';
```

ดึงโมดูล Outbox

**บรรทัด 27**

```ts
import { NotificationsModule } from '../modules/notifications/notifications.module.ts';
```

ดึงโมดูลแจ้งเตือน

**บรรทัด 28–31**

```ts
import { InspectionSchedulerProcessor } from './processors/inspection-scheduler.processor.ts';
import { NotificationProcessor } from './processors/notification.processor.ts';
import { ReportProcessor } from './processors/report.processor.ts';
import { FileProcessingProcessor } from './processors/file-processing.processor.ts';
```

ดึงตัวทำงาน 4 ตัว: สร้างรอบตรวจ / แจ้งเตือน / รายงาน / จัดการไฟล์

**บรรทัด 32**

```ts
import { OutboxDispatcherService } from './outbox-dispatcher.service.ts';
```

ดึงตัวส่งงานจาก Outbox

**บรรทัด 33**

```ts
import { SchedulerService } from './scheduler.service.ts';
```

ดึงนาฬิกาปลุก (ตั้งเวลางาน)

**บรรทัด 35**

```ts
/** Worker process: ไม่มี HTTP controller ใช้ domain module ร่วมกับ API */
```

คอมเมนต์: Worker ไม่มี controller (ไม่รับคำขอจากเว็บ)

**บรรทัด 36**

```ts
@Module({
```

เริ่มป้าย @Module

**บรรทัด 37**

```ts
  imports: [DatabaseModule, FileStorageModule, OutboxModule, NotificationsModule],
```

ใช้โมดูลฐานข้อมูล ที่เก็บไฟล์ Outbox และแจ้งเตือน

**บรรทัด 38–45**

```ts
  providers: [
    InspectionSchedulerProcessor,
    NotificationProcessor,
    ReportProcessor,
    FileProcessingProcessor,
    OutboxDispatcherService,
    SchedulerService,
  ],
```

ตัวทำงานทั้งหมดที่ Worker สร้าง

**บรรทัด 46**

```ts
})
```

ปิดป้าย

**บรรทัด 47**

```ts
export class WorkerModule {}
```

ประกาศ class WorkerModule
