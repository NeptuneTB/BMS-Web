# `backend/src/modules/notifications/notification-generator.service.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/notifications/`](README.md) · ไฟล์จริง: [`backend/src/modules/notifications/notification-generator.service.ts`](../../../../../../backend/src/modules/notifications/notification-generator.service.ts) · 259 บรรทัด

## ไฟล์นี้ทำอะไร

สร้างแจ้งเตือนในกระดิ่งตามกฎ (ทำงานใน Worker): จาก event (เช่น งานรอยืนยัน, Work Order ใหม่) และจากการสแกนตามเวลา (ใกล้ถึงกำหนด / เลยกำหนด) — กันแจ้งซ้ำด้วย dedupe key

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`packages/shared/src/index.ts`](../../../../packages/shared/src/index.ts.md) — `devLabel`, `fmtDate`
- [`backend/src/common/enums/notification-type.enum.ts`](../../common/enums/notification-type.enum.ts.md) — `NotificationType`
- [`backend/src/common/enums/record-status.enum.ts`](../../common/enums/record-status.enum.ts.md) — `OPEN_RECORD_STATUSES`
- [`backend/src/common/enums/role.enum.ts`](../../common/enums/role.enum.ts.md) — `Role`
- [`backend/src/common/utils/date.util.ts`](../../common/utils/date.util.ts.md) — `parseYmd`, `todayStr`, `ymd`
- [`backend/src/database/prisma.service.ts`](../../database/prisma.service.ts.md) — `PrismaService`
- `../../generated/prisma/client.ts` — Prisma Client ที่สร้างอัตโนมัติจาก [`backend/prisma/schema.prisma`](../../../prisma/schema.prisma.md) — `Prisma`
- [`backend/src/modules/outbox/outbox.events.ts`](../outbox/outbox.events.ts.md) — `OutboxPayloads`
- [`backend/src/modules/notifications/notification-rules.service.ts`](notification-rules.service.ts.md) — `NotificationRulesService`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/notifications/notifications.module.ts`](notifications.module.ts.md)
- [`backend/src/modules/notifications/notifications.service.ts`](notifications.service.ts.md)
- [`backend/src/worker/outbox-dispatcher.service.ts`](../../worker/outbox-dispatcher.service.ts.md)
- [`backend/src/worker/scheduler.service.ts`](../../worker/scheduler.service.ts.md)
- [`backend/src/worker/worker.module.ts`](../../worker/worker.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `thDate`

ฟังก์ชัน · [บรรทัด 15](../../../../../../backend/src/modules/notifications/notification-generator.service.ts#L15)

```ts
const thDate = (d: Date) => fmtDate(ymd(d));
```

วันที่แบบเดียวกับหน้าเว็บ: DD-MM-YYYY

### `NotificationGeneratorService`

Service / Provider · export · [บรรทัด 27](../../../../../../backend/src/modules/notifications/notification-generator.service.ts#L27)

```ts
export class NotificationGeneratorService
```

สร้างแจ้งเตือนในกระดิ่งตามกฎ (notification_rules) — ทำงานใน Worker
- จาก event (outbox): ส่งงาน / คำขอเลื่อน-ข้ามรอบ / Work Order — dedupe ด้วย id ของ event (ทำซ้ำได้ไม่เกิดซ้ำ)
- จากการตรวจตามเวลา (scanDue): ใกล้ถึงกำหนด / เลยกำหนด — dedupe ด้วย รายการ + วันที่ + ช่วงวัน

#### `NotificationGeneratorService.onRequestSubmitted`

method · [บรรทัด 36](../../../../../../backend/src/modules/notifications/notification-generator.service.ts#L36)

```ts
async onRequestSubmitted( eventId: string, p: OutboxPayloads['request.submitted'], )
```

#### `NotificationGeneratorService.onScheduleChange`

method · [บรรทัด 53](../../../../../../backend/src/modules/notifications/notification-generator.service.ts#L53)

```ts
async onScheduleChange( eventId: string, changeId: string, phase: 'requested' | 'reviewed', )
```

#### `NotificationGeneratorService.onWorkOrder`

method · [บรรทัด 86](../../../../../../backend/src/modules/notifications/notification-generator.service.ts#L86)

```ts
async onWorkOrder( eventId: string, workOrderId: string, kind: 'assigned' | 'close-requested' | 'reviewed', result?: OutboxPayloads['work-order.reviewed']['result'], )
```

#### `NotificationGeneratorService.scanDue`

method · [บรรทัด 128](../../../../../../backend/src/modules/notifications/notification-generator.service.ts#L128)

```ts
async scanDue(now = new Date())
```

ใกล้ถึงกำหนด / เลยกำหนด + ล้างแจ้งเตือนที่ไม่ตรงกับสถานะปัจจุบัน — คืนจำนวนที่สร้าง

#### `NotificationGeneratorService.cleanup`

method · [บรรทัด 185](../../../../../../backend/src/modules/notifications/notification-generator.service.ts#L185)

```ts
async cleanup()
```

ลบแจ้งเตือนที่ล้าสมัย: งานปิดแล้ว / เลื่อนวันแล้ว / ไม่ได้รอการยืนยันแล้ว / อ่านแล้วนานเกิน 90 วัน

#### `NotificationGeneratorService.toRoles`

method · [บรรทัด 205](../../../../../../backend/src/modules/notifications/notification-generator.service.ts#L205)

```ts
private async toRoles( type: NotificationType, n: NewNotification, roles?: Role[], )
```

ส่งถึงทุกบัญชีที่ใช้งานอยู่ในบทบาทที่กฎกำหนด

#### `NotificationGeneratorService.toUsers`

method · [บรรทัด 226](../../../../../../backend/src/modules/notifications/notification-generator.service.ts#L226)

```ts
private async toUsers(type: NotificationType, ids: string[], n: NewNotification)
```

ส่งถึงบัญชีที่ระบุ (ผู้ยื่นคำขอ / ผู้รับมอบหมาย)
