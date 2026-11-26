# `backend/src/worker/scheduler.service.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `backend/src/worker/`](README.md) · ไฟล์จริง: [`backend/src/worker/scheduler.service.ts`](../../../../../backend/src/worker/scheduler.service.ts) · 95 บรรทัด

## ไฟล์นี้ทำอะไร

ตั้งเวลางานประจำผ่าน BullMQ: ยืนยันงานอัตโนมัติทุก 5 นาที และสแกนงานใกล้ถึง / เลยกำหนดทุก 15 นาที (และครั้งแรกตอนเริ่ม)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/constants/queues.ts`](../common/constants/queues.ts.md) — `QUEUES`
- [`backend/src/config/redis.config.ts`](../config/redis.config.ts.md) — `redisConfig`
- [`backend/src/modules/inspection-occurrences/auto-confirm.service.ts`](../modules/inspection-occurrences/auto-confirm.service.ts.md) — `AutoConfirmService`
- [`backend/src/modules/notifications/notification-generator.service.ts`](../modules/notifications/notification-generator.service.ts.md) — `NotificationGeneratorService`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`, `bullmq`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/worker/worker.module.ts`](worker.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `JOBS`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 14](../../../../../backend/src/worker/scheduler.service.ts#L14)

```ts
export const JOBS = {
```

ชื่องานประจำใน queue QUEUES.inspectionScheduler

### `SchedulerService`

Service / Provider · export · [บรรทัด 25](../../../../../backend/src/worker/scheduler.service.ts#L25)

```ts
export class SchedulerService
```

ตั้งเวลางานประจำผ่าน BullMQ Job Scheduler (Redis) — เวลาอ้างอิงจาก server ไม่ใช่ browser
ลงทะเบียนแบบ upsert: รัน Worker หลายตัวพร้อมกันก็มีงานประจำชุดเดียว และแต่ละรอบทำงานแค่ Worker เดียว

#### `SchedulerService.onApplicationBootstrap`

method · [บรรทัด 38](../../../../../backend/src/worker/scheduler.service.ts#L38)

```ts
async onApplicationBootstrap()
```

#### `SchedulerService.onApplicationShutdown`

method · [บรรทัด 56](../../../../../backend/src/worker/scheduler.service.ts#L56)

```ts
async onApplicationShutdown()
```

#### `SchedulerService.registerJobs`

method · [บรรทัด 62](../../../../../backend/src/worker/scheduler.service.ts#L62)

```ts
async registerJobs()
```

ลงทะเบียนงานประจำทั้งหมด

#### `SchedulerService.handle`

method · [บรรทัด 82](../../../../../backend/src/worker/scheduler.service.ts#L82)

```ts
async handle(job: Job)
```

แยกงานตามชื่อ

#### `SchedulerService.autoConfirmPendingRecords`

method · [บรรทัด 90](../../../../../backend/src/worker/scheduler.service.ts#L90)

```ts
async autoConfirmPendingRecords()
```

ยืนยันอัตโนมัติงานที่ รอการยืนยัน ครบเวลาที่ตั้งไว้ตอนสร้าง Request
