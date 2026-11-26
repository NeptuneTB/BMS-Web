# `backend/src/worker/outbox-dispatcher.service.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `backend/src/worker/`](README.md) · ไฟล์จริง: [`backend/src/worker/outbox-dispatcher.service.ts`](../../../../../backend/src/worker/outbox-dispatcher.service.ts) · 154 บรรทัด

## ไฟล์นี้ทำอะไร

ทุก 2 วินาที: ดึง event ที่ยังไม่ส่งจาก outbox เข้าคิว BullMQ แล้วประมวลผลแต่ละชนิด (สร้างแจ้งเตือน / สร้างรอบตรวจถัดไป) — ทำซ้ำได้โดยไม่เกิดข้อมูลซ้ำ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/constants/queues.ts`](../common/constants/queues.ts.md) — `QUEUES`
- [`backend/src/config/redis.config.ts`](../config/redis.config.ts.md) — `redisConfig`
- [`backend/src/modules/inspection-occurrences/recurrence.service.ts`](../modules/inspection-occurrences/recurrence.service.ts.md) — `RecurrenceService`
- [`backend/src/modules/notifications/notification-generator.service.ts`](../modules/notifications/notification-generator.service.ts.md) — `NotificationGeneratorService`
- [`backend/src/modules/outbox/outbox.events.ts`](../modules/outbox/outbox.events.ts.md) — `OutboxEventType`, `OutboxPayloads`
- [`backend/src/modules/outbox/outbox.service.ts`](../modules/outbox/outbox.service.ts.md) — `OutboxService`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`, `bullmq`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/worker/worker.module.ts`](worker.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `OutboxDispatcherService`

Service / Provider · export · [บรรทัด 29](../../../../../backend/src/worker/outbox-dispatcher.service.ts#L29)

```ts
export class OutboxDispatcherService
```

Outbox dispatcher + processor (architecture 8.4)
1. อ่าน outbox_events ที่ยังไม่ส่ง (FOR UPDATE SKIP LOCKED) → ส่งเข้า BullMQ (jobId = outbox-<id> กันส่งซ้ำ)
2. processor ทำงานตามชนิด event — ทุก handler ทำซ้ำได้โดยไม่เกิดผลซ้ำ (idempotent)
3. ส่งเข้าคิวไม่สำเร็จ → คืนเป็น PENDING แล้วลองใหม่ / processor ล้มจนครบจำนวนครั้ง → FAILED (ดูได้ในตาราง)

#### `OutboxDispatcherService.onApplicationBootstrap`

method · [บรรทัด 46](../../../../../backend/src/worker/outbox-dispatcher.service.ts#L46)

```ts
onApplicationBootstrap()
```

#### `OutboxDispatcherService.onApplicationShutdown`

method · [บรรทัด 65](../../../../../backend/src/worker/outbox-dispatcher.service.ts#L65)

```ts
async onApplicationShutdown()
```

#### `OutboxDispatcherService.tick`

method · [บรรทัด 80](../../../../../backend/src/worker/outbox-dispatcher.service.ts#L80)

```ts
async tick()
```

รอบการทำงาน 1 ครั้ง — คืนจำนวนที่ส่งเข้าคิว

#### `OutboxDispatcherService.process`

method · [บรรทัด 112](../../../../../backend/src/worker/outbox-dispatcher.service.ts#L112)

```ts
async process(job: Job<OutboxJob>)
```

ทำงานตามชนิด event
