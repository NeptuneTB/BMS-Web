# `backend/src/worker/worker.module.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `backend/src/worker/`](README.md) · ไฟล์จริง: [`backend/src/worker/worker.module.ts`](../../../../../backend/src/worker/worker.module.ts)

## ไฟล์นี้ทำอะไร

ทะเบียนของ Worker — บอกว่า Worker มีงานเบื้องหลังอะไรบ้าง และใช้โมดูลไหนร่วมกับ API

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/database/database.module.ts`](../database/database.module.ts.md)
- [`backend/src/integrations/file-storage/file-storage.module.ts`](../integrations/file-storage/file-storage.module.ts.md)
- [`backend/src/modules/notifications/notifications.module.ts`](../modules/notifications/notifications.module.ts.md)
- [`backend/src/modules/outbox/outbox.module.ts`](../modules/outbox/outbox.module.ts.md)
- [`backend/src/worker/outbox-dispatcher.service.ts`](outbox-dispatcher.service.ts.md)
- [`backend/src/worker/processors/file-processing.processor.ts`](processors/file-processing.processor.ts.md)
- [`backend/src/worker/processors/inspection-scheduler.processor.ts`](processors/inspection-scheduler.processor.ts.md)
- [`backend/src/worker/processors/notification.processor.ts`](processors/notification.processor.ts.md)
- [`backend/src/worker/processors/report.processor.ts`](processors/report.processor.ts.md)
- [`backend/src/worker/scheduler.service.ts`](scheduler.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/worker.ts`](../worker.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Module } from '@nestjs/common';
```

ดึงป้าย @Module

**บรรทัด 2**

```ts
import { DatabaseModule } from '../database/database.module.ts';
```

ดึงโมดูลฐานข้อมูล

**บรรทัด 3**

```ts
import { FileStorageModule } from '../integrations/file-storage/file-storage.module.ts';
```

ดึงโมดูลที่เก็บไฟล์

**บรรทัด 4**

```ts
import { OutboxModule } from '../modules/outbox/outbox.module.ts';
```

ดึงโมดูล Outbox

**บรรทัด 5**

```ts
import { NotificationsModule } from '../modules/notifications/notifications.module.ts';
```

ดึงโมดูลแจ้งเตือน

**บรรทัด 6–9**

```ts
import { InspectionSchedulerProcessor } from './processors/inspection-scheduler.processor.ts';
import { NotificationProcessor } from './processors/notification.processor.ts';
import { ReportProcessor } from './processors/report.processor.ts';
import { FileProcessingProcessor } from './processors/file-processing.processor.ts';
```

ดึงตัวทำงาน 4 ตัว: สร้างรอบตรวจ / แจ้งเตือน / รายงาน / จัดการไฟล์

**บรรทัด 10**

```ts
import { OutboxDispatcherService } from './outbox-dispatcher.service.ts';
```

ดึงตัวส่งงานจาก Outbox

**บรรทัด 11**

```ts
import { SchedulerService } from './scheduler.service.ts';
```

ดึงนาฬิกาปลุก (ตั้งเวลางาน)

**บรรทัด 13**

```ts
/** Worker process: ไม่มี HTTP controller ใช้ domain module ร่วมกับ API */
```

คอมเมนต์: Worker ไม่มี controller (ไม่รับคำขอจากเว็บ)

**บรรทัด 14**

```ts
@Module({
```

เริ่มป้าย @Module

**บรรทัด 15**

```ts
  imports: [DatabaseModule, FileStorageModule, OutboxModule, NotificationsModule],
```

ใช้โมดูลฐานข้อมูล ที่เก็บไฟล์ Outbox และแจ้งเตือน

**บรรทัด 16–23**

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

**บรรทัด 24**

```ts
})
```

ปิดป้าย

**บรรทัด 25**

```ts
export class WorkerModule {}
```

ประกาศ class WorkerModule
