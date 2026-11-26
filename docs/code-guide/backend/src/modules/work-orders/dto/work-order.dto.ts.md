# `backend/src/modules/work-orders/dto/work-order.dto.ts`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/work-orders/dto/`](README.md) · ไฟล์จริง: [`backend/src/modules/work-orders/dto/work-order.dto.ts`](../../../../../../../backend/src/modules/work-orders/dto/work-order.dto.ts) · 87 บรรทัด

## ไฟล์นี้ทำอะไร

แบบฟอร์มของ Work Order: เปิดงาน แก้ไข มอบหมาย หมายเหตุ ปิดงาน (ผลการซ่อม) และตัวกรองรายการ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/enums/work-order-status.enum.ts`](../../../common/enums/work-order-status.enum.ts.md) — `WorkOrderPriority`, `WorkOrderStatus`
- [`packages/shared/src/index.ts`](../../../../../packages/shared/src/index.ts.md) — `YMD_RE`

**ใช้ไลบรารีภายนอก:** `class-transformer`, `class-validator`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/work-orders/work-orders.controller.ts`](../work-orders.controller.ts.md)
- [`backend/src/modules/work-orders/work-orders.service.ts`](../work-orders.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `trim`

ฟังก์ชัน · [บรรทัด 18](../../../../../../../backend/src/modules/work-orders/dto/work-order.dto.ts#L18)

```ts
const trim = ({ value }: { value: unknown }) =>
```

### `CreateWorkOrderDto`

Class · export · [บรรทัด 23](../../../../../../../backend/src/modules/work-orders/dto/work-order.dto.ts#L23)

```ts
export class CreateWorkOrderDto
```

เปิด Work Order

### `UpdateWorkOrderDto`

Class · export · [บรรทัด 42](../../../../../../../backend/src/modules/work-orders/dto/work-order.dto.ts#L42)

```ts
export class UpdateWorkOrderDto
```

แก้ไขรายละเอียด

### `AssignWorkOrderDto`

Class · export · [บรรทัด 59](../../../../../../../backend/src/modules/work-orders/dto/work-order.dto.ts#L59)

```ts
export class AssignWorkOrderDto
```

### `WorkOrderNoteDto`

Class · export · [บรรทัด 64](../../../../../../../backend/src/modules/work-orders/dto/work-order.dto.ts#L64)

```ts
export class WorkOrderNoteDto
```

หมายเหตุประกอบการเปลี่ยนสถานะ

### `CloseWorkOrderDto`

Class · export · [บรรทัด 69](../../../../../../../backend/src/modules/work-orders/dto/work-order.dto.ts#L69)

```ts
export class CloseWorkOrderDto
```

ขอปิดงาน / ปิดงาน: ผลการซ่อม

### `WorkOrderFilterDto`

Class · export · [บรรทัด 78](../../../../../../../backend/src/modules/work-orders/dto/work-order.dto.ts#L78)

```ts
export class WorkOrderFilterDto
```

ตัวกรองรายการ

### `WORK_ORDER_STATUSES`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 86](../../../../../../../backend/src/modules/work-orders/dto/work-order.dto.ts#L86)

```ts
export const WORK_ORDER_STATUSES = Object.values(WorkOrderStatus);
```
