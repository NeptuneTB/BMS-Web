# `backend/src/modules/work-orders/work-orders.controller.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/work-orders/`](README.md) · ไฟล์จริง: [`backend/src/modules/work-orders/work-orders.controller.ts`](../../../../../../backend/src/modules/work-orders/work-orders.controller.ts) · 167 บรรทัด

## ไฟล์นี้ทำอะไร

API Work Order: รายการ ผู้ที่มอบหมายได้ รายละเอียด เปิดงาน แก้ไข มอบหมาย เริ่มงาน ขอปิด อนุมัติ / ส่งกลับ ปิด ยกเลิก เปิดใหม่

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../../common/auth/auth-user.ts.md) — `AuthUser`
- [`backend/src/common/decorators/current-user.decorator.ts`](../../common/decorators/current-user.decorator.ts.md) — `CurrentUser`
- [`backend/src/common/decorators/permissions.decorator.ts`](../../common/decorators/permissions.decorator.ts.md) — `RequirePermissions`
- [`backend/src/modules/work-orders/dto/work-order.dto.ts`](dto/work-order.dto.ts.md) — `AssignWorkOrderDto`, `CloseWorkOrderDto`, `CreateWorkOrderDto`, `UpdateWorkOrderDto`, `WorkOrderFilterDto`, `WorkOrderNoteDto`
- [`backend/src/modules/work-orders/work-orders.service.ts`](work-orders.service.ts.md) — `WorkOrdersService`

**ใช้ไลบรารีภายนอก:** `@nestjs/swagger`, `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/work-orders/work-orders.module.ts`](work-orders.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `WorkOrdersController`

Controller (รับคำขอ API) · export · [บรรทัด 27](../../../../../../backend/src/modules/work-orders/work-orders.controller.ts#L27)

```ts
export class WorkOrdersController
```

Work Order — ดูได้ทุกบทบาท, เปลี่ยนแปลงตามสิทธิ์ workOrders.*

#### `WorkOrdersController.findAll`

method · [บรรทัด 33](../../../../../../backend/src/modules/work-orders/work-orders.controller.ts#L33)

**API:** `GET /api/v1/work-orders`

```ts
findAll(@Query() f: WorkOrderFilterDto, @CurrentUser() user: AuthUser)
```

รายการ (?status=OPEN,ASSIGNED&equipmentId=&requestId=&assignedTo=me&q=)

#### `WorkOrdersController.assignees`

method · [บรรทัด 39](../../../../../../backend/src/modules/work-orders/work-orders.controller.ts#L39)

**API:** `GET /api/v1/work-orders/assignees` — ต้องมีสิทธิ์ `workOrders.manage`

```ts
assignees()
```

ผู้ที่มอบหมายงานให้ได้

#### `WorkOrdersController.findOne`

method · [บรรทัด 45](../../../../../../backend/src/modules/work-orders/work-orders.controller.ts#L45)

**API:** `GET /api/v1/work-orders/:id`

```ts
findOne(@Param('id', ParseUUIDPipe) id: string)
```

#### `WorkOrdersController.create`

method · [บรรทัด 51](../../../../../../backend/src/modules/work-orders/work-orders.controller.ts#L51)

**API:** `POST /api/v1/work-orders` — ต้องมีสิทธิ์ `workOrders.create`

```ts
create(@Body() dto: CreateWorkOrderDto, @CurrentUser() user: AuthUser)
```

เปิด Work Order — คืน { id, code }

#### `WorkOrdersController.update`

method · [บรรทัด 57](../../../../../../backend/src/modules/work-orders/work-orders.controller.ts#L57)

**API:** `PATCH /api/v1/work-orders/:id` — ต้องมีสิทธิ์ `workOrders.create`, `workOrders.manage`

```ts
update( @Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateWorkOrderDto, @CurrentUser() user: AuthUser, )
```

#### `WorkOrdersController.assign`

method · [บรรทัด 68](../../../../../../backend/src/modules/work-orders/work-orders.controller.ts#L68)

**API:** `POST /api/v1/work-orders/:id/assign` — ต้องมีสิทธิ์ `workOrders.manage`

```ts
assign( @Param('id', ParseUUIDPipe) id: string, @Body() dto: AssignWorkOrderDto, @CurrentUser() user: AuthUser, )
```

#### `WorkOrdersController.start`

method · [บรรทัด 80](../../../../../../backend/src/modules/work-orders/work-orders.controller.ts#L80)

**API:** `POST /api/v1/work-orders/:id/start` — ต้องมีสิทธิ์ `workOrders.work`, `workOrders.manage`

```ts
start(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: AuthUser)
```

เริ่มงาน (งานที่ยังไม่มีคนรับ = รับงานเอง)

#### `WorkOrdersController.hold`

method · [บรรทัด 87](../../../../../../backend/src/modules/work-orders/work-orders.controller.ts#L87)

**API:** `POST /api/v1/work-orders/:id/hold` — ต้องมีสิทธิ์ `workOrders.work`, `workOrders.manage`

```ts
hold( @Param('id', ParseUUIDPipe) id: string, @Body() dto: WorkOrderNoteDto, @CurrentUser() user: AuthUser, )
```

#### `WorkOrdersController.requestClose`

method · [บรรทัด 99](../../../../../../backend/src/modules/work-orders/work-orders.controller.ts#L99)

**API:** `POST /api/v1/work-orders/:id/request-close` — ต้องมีสิทธิ์ `workOrders.work`, `workOrders.manage`

```ts
requestClose( @Param('id', ParseUUIDPipe) id: string, @Body() dto: CloseWorkOrderDto, @CurrentUser() user: AuthUser, )
```

ขอปิดงาน (ผลการซ่อม) → รอ Admin อนุมัติ

#### `WorkOrdersController.approveClose`

method · [บรรทัด 110](../../../../../../backend/src/modules/work-orders/work-orders.controller.ts#L110)

**API:** `POST /api/v1/work-orders/:id/approve-close` — ต้องมีสิทธิ์ `workOrders.manage`

```ts
approveClose( @Param('id', ParseUUIDPipe) id: string, @Body() dto: WorkOrderNoteDto, @CurrentUser() user: AuthUser, )
```

#### `WorkOrdersController.rejectClose`

method · [บรรทัด 121](../../../../../../backend/src/modules/work-orders/work-orders.controller.ts#L121)

**API:** `POST /api/v1/work-orders/:id/reject-close` — ต้องมีสิทธิ์ `workOrders.manage`

```ts
rejectClose( @Param('id', ParseUUIDPipe) id: string, @Body() dto: WorkOrderNoteDto, @CurrentUser() user: AuthUser, )
```

#### `WorkOrdersController.close`

method · [บรรทัด 133](../../../../../../backend/src/modules/work-orders/work-orders.controller.ts#L133)

**API:** `POST /api/v1/work-orders/:id/close` — ต้องมีสิทธิ์ `workOrders.manage`

```ts
close( @Param('id', ParseUUIDPipe) id: string, @Body() dto: CloseWorkOrderDto, @CurrentUser() user: AuthUser, )
```

Admin ปิดงานเองทันที (ต้องมีผลการซ่อม)

#### `WorkOrdersController.cancel`

method · [บรรทัด 144](../../../../../../backend/src/modules/work-orders/work-orders.controller.ts#L144)

**API:** `POST /api/v1/work-orders/:id/cancel` — ต้องมีสิทธิ์ `workOrders.manage`

```ts
cancel( @Param('id', ParseUUIDPipe) id: string, @Body() dto: WorkOrderNoteDto, @CurrentUser() user: AuthUser, )
```

#### `WorkOrdersController.comment`

method · [บรรทัด 156](../../../../../../backend/src/modules/work-orders/work-orders.controller.ts#L156)

**API:** `POST /api/v1/work-orders/:id/comments` — ต้องมีสิทธิ์ `workOrders.work`, `workOrders.create`, `workOrders.manage`

```ts
comment( @Param('id', ParseUUIDPipe) id: string, @Body() dto: WorkOrderNoteDto, @CurrentUser() user: AuthUser, )
```

บันทึกความคืบหน้า
