# `backend/src/modules/work-orders/work-orders.service.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/work-orders/`](README.md) · ไฟล์จริง: [`backend/src/modules/work-orders/work-orders.service.ts`](../../../../../../backend/src/modules/work-orders/work-orders.service.ts) · 475 บรรทัด

## ไฟล์นี้ทำอะไร

กฎของ Work Order: ลำดับสถานะที่เปลี่ยนได้, ใครทำขั้นไหนได้ (ผู้รับมอบหมาย / ผู้เปิด / Admin), ออกเลขที่ WO-ปี-ลำดับ, บันทึกประวัติทุกขั้น และเขียน event ลง outbox

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../../common/auth/auth-user.ts.md) — `can`, `AuthUser`
- [`backend/src/common/enums/work-order-status.enum.ts`](../../common/enums/work-order-status.enum.ts.md) — `OPEN_WORK_ORDER_STATUSES`, `WorkOrderStatus`
- [`backend/src/common/utils/date.util.ts`](../../common/utils/date.util.ts.md) — `isYmd`, `parseYmd`, `todayStr`
- [`backend/src/database/prisma.service.ts`](../../database/prisma.service.ts.md) — `PrismaService`
- `../../generated/prisma/client.ts` — Prisma Client ที่สร้างอัตโนมัติจาก [`backend/prisma/schema.prisma`](../../../prisma/schema.prisma.md) — `Prisma`
- [`backend/src/modules/audit-logs/audit-logs.service.ts`](../audit-logs/audit-logs.service.ts.md) — `AuditLogsService`
- [`backend/src/modules/outbox/outbox.service.ts`](../outbox/outbox.service.ts.md) — `OutboxService`
- [`backend/src/modules/roles-permissions/permissions.service.ts`](../roles-permissions/permissions.service.ts.md) — `PermissionsService`
- [`backend/src/modules/work-orders/dto/work-order.dto.ts`](dto/work-order.dto.ts.md) — `CreateWorkOrderDto`, `UpdateWorkOrderDto`, `WorkOrderFilterDto`, `WORK_ORDER_STATUSES`
- [`backend/src/modules/work-orders/work-order.mapper.ts`](work-order.mapper.ts.md) — `LIST_INCLUDE`, `PERSON`, `toEvent`, `toWorkOrder`, `WorkOrderRow`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/work-orders/work-orders.controller.ts`](work-orders.controller.ts.md)
- [`backend/src/modules/work-orders/work-orders.module.ts`](work-orders.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `WorkOrderAction`

ชนิดข้อมูล (type) · export · [บรรทัด 72](../../../../../../backend/src/modules/work-orders/work-orders.service.ts#L72)

```ts
export type WorkOrderAction = keyof typeof ACTIONS;
```

### `WorkOrdersService`

Service / Provider · export · [บรรทัด 88](../../../../../../backend/src/modules/work-orders/work-orders.service.ts#L88)

```ts
export class WorkOrdersService
```

Work Order (ใบสั่งงานซ่อม): เปิดงาน → มอบหมาย → ทำงาน → ขอปิดงาน → Admin อนุมัติปิด
ทุกการเปลี่ยนแปลงเก็บใน work_order_events (ประวัติการซ่อม) + audit log, แจ้งเตือนผ่าน outbox

#### `WorkOrdersService.findAll`

method · [บรรทัด 97](../../../../../../backend/src/modules/work-orders/work-orders.service.ts#L97)

```ts
async findAll(f: WorkOrderFilterDto, user: AuthUser)
```

#### `WorkOrdersService.findOne`

method · [บรรทัด 131](../../../../../../backend/src/modules/work-orders/work-orders.service.ts#L131)

```ts
async findOne(id: string)
```

รายละเอียด + ประวัติ + ไฟล์แนบ

#### `WorkOrdersService.assignees`

method · [บรรทัด 167](../../../../../../backend/src/modules/work-orders/work-orders.service.ts#L167)

```ts
async assignees()
```

ผู้ที่มอบหมายงานให้ได้ (บัญชีที่ใช้งานอยู่ และบทบาทมีสิทธิ์ทำงานตาม Work Order)

#### `WorkOrdersService.create`

method · [บรรทัด 185](../../../../../../backend/src/modules/work-orders/work-orders.service.ts#L185)

```ts
async create(dto: CreateWorkOrderDto, actor: AuthUser)
```

#### `WorkOrdersService.update`

method · [บรรทัด 262](../../../../../../backend/src/modules/work-orders/work-orders.service.ts#L262)

```ts
async update(id: string, dto: UpdateWorkOrderDto, actor: AuthUser)
```

แก้หัวข้อ / รายละเอียด / ความเร่งด่วน / กำหนดเสร็จ — ผู้มีสิทธิ์จัดการ หรือผู้เปิดงานขณะยังไม่มีคนรับ

#### `WorkOrdersService.assign`

method · [บรรทัด 306](../../../../../../backend/src/modules/work-orders/work-orders.service.ts#L306)

```ts
async assign(id: string, assignedToId: string, actor: AuthUser)
```

มอบหมาย / เปลี่ยนผู้รับผิดชอบ (OPEN → ASSIGNED, สถานะอื่นคงเดิม)

#### `WorkOrdersService.act`

method · [บรรทัด 347](../../../../../../backend/src/modules/work-orders/work-orders.service.ts#L347)

```ts
async act( id: string, action: WorkOrderAction, input: { note?: string; repairNotes?: string }, actor: AuthUser, )
```

เปลี่ยนสถานะตามตาราง ACTIONS

#### `WorkOrdersService.comment`

method · [บรรทัด 431](../../../../../../backend/src/modules/work-orders/work-orders.service.ts#L431)

```ts
async comment(id: string, note: string, actor: AuthUser)
```

บันทึกความคืบหน้า (ไม่เปลี่ยนสถานะ) — ผู้รับมอบหมาย ผู้เปิดงาน หรือผู้มีสิทธิ์จัดการ

#### `WorkOrdersService.assertAssignee`

method · [บรรทัด 452](../../../../../../backend/src/modules/work-orders/work-orders.service.ts#L452)

```ts
private async assertAssignee(userId: string)
```

ผู้รับมอบหมายต้องเป็นบัญชีที่ใช้งานอยู่ และบทบาทมีสิทธิ์ทำงานตาม Work Order

#### `WorkOrdersService.nextCode`

method · [บรรทัด 461](../../../../../../backend/src/modules/work-orders/work-orders.service.ts#L461)

```ts
private async nextCode(tx: Prisma.TransactionClient)
```

เลขที่ถัดไปของปีนี้ (เวลาไทย) เช่น WO-2026-0007

### `WorkOrderDto`

ชนิดข้อมูล (type) · export · [บรรทัด 473](../../../../../../backend/src/modules/work-orders/work-orders.service.ts#L473)

```ts
export type WorkOrderDto = ReturnType<typeof toWorkOrder>;
```
