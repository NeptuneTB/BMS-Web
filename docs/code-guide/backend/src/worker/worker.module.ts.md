# `backend/src/worker/worker.module.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `backend/src/worker/`](README.md) · ไฟล์จริง: [`backend/src/worker/worker.module.ts`](../../../../../backend/src/worker/worker.module.ts) · 29 บรรทัด

## ไฟล์นี้ทำอะไร

ทะเบียนโมดูลของ Worker: ฐานข้อมูล, outbox, แจ้งเตือน, รอบตรวจ และงานตั้งเวลา (ไม่มี controller)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/database/database.module.ts`](../database/database.module.ts.md) — `DatabaseModule`
- [`backend/src/modules/audit-logs/audit-logs.module.ts`](../modules/audit-logs/audit-logs.module.ts.md) — `AuditLogsModule`
- [`backend/src/modules/inspection-occurrences/auto-confirm.service.ts`](../modules/inspection-occurrences/auto-confirm.service.ts.md) — `AutoConfirmService`
- [`backend/src/modules/inspection-occurrences/recurrence.service.ts`](../modules/inspection-occurrences/recurrence.service.ts.md) — `RecurrenceService`
- [`backend/src/modules/notifications/notification-generator.service.ts`](../modules/notifications/notification-generator.service.ts.md) — `NotificationGeneratorService`
- [`backend/src/modules/notifications/notification-rules.service.ts`](../modules/notifications/notification-rules.service.ts.md) — `NotificationRulesService`
- [`backend/src/modules/outbox/outbox.module.ts`](../modules/outbox/outbox.module.ts.md) — `OutboxModule`
- [`backend/src/worker/outbox-dispatcher.service.ts`](outbox-dispatcher.service.ts.md) — `OutboxDispatcherService`
- [`backend/src/worker/scheduler.service.ts`](scheduler.service.ts.md) — `SchedulerService`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/worker.ts`](../worker.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `WorkerModule`

Module (ทะเบียนโมดูล) · export · [บรรทัด 17](../../../../../backend/src/worker/worker.module.ts#L17)

```ts
export class WorkerModule {}
```

Worker process: ไม่มี HTTP controller ใช้ฐานข้อมูลร่วมกับ API
- งานประจำ (scheduler.service.ts): ยืนยันอัตโนมัติทุก 5 นาที, แจ้งเตือนใกล้ถึง/เลยกำหนดทุก 15 นาที
- outbox (outbox-dispatcher.service.ts): แจ้งเตือนจาก event + สร้างรอบตรวจถัดไป
