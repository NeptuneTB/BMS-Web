# `frontend/src/types/work-order.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/types/`](README.md) · ไฟล์จริง: [`frontend/src/types/work-order.ts`](../../../../../frontend/src/types/work-order.ts) · 60 บรรทัด

## ไฟล์นี้ทำอะไร

ชนิดข้อมูล Work Order: สถานะ ความเร่งด่วน ประวัติ ผู้ที่มอบหมายได้

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`packages/shared/src/index.ts`](../../../packages/shared/src/index.ts.md) — `WorkOrderPriorityTh`, `WorkOrderStatusTh`
- [`frontend/src/types/attachment.ts`](attachment.ts.md) — `Attachment`
- [`frontend/src/types/device.ts`](device.ts.md) — `Device`
- [`frontend/src/types/record.ts`](record.ts.md) — `RecordStatus`
- [`frontend/src/types/user.ts`](user.ts.md) — `Role`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/api/status-codes.ts`](../api/status-codes.ts.md)
- [`frontend/src/api/work-orders.api.ts`](../api/work-orders.api.ts.md)
- [`frontend/src/constants/status.ts`](../constants/status.ts.md)
- [`frontend/src/pages/work-orders/WorkOrderDetail.tsx`](../pages/work-orders/WorkOrderDetail.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderForm.tsx`](../pages/work-orders/WorkOrderForm.tsx.md)
- [`frontend/src/pages/work-orders/index.tsx`](../pages/work-orders/index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `WorkOrderStatus`

ชนิดข้อมูล (type) · export · [บรรทัด 8](../../../../../frontend/src/types/work-order.ts#L8)

```ts
export type WorkOrderStatus = WorkOrderStatusTh
```

สถานะ / ความเร่งด่วนเป็นข้อความไทย — รหัสคู่กันดู WO_STATUS_TH / WO_PRIORITY_TH ใน @bms/shared

### `WorkOrderPriority`

ชนิดข้อมูล (type) · export · [บรรทัด 9](../../../../../frontend/src/types/work-order.ts#L9)

```ts
export type WorkOrderPriority = WorkOrderPriorityTh
```

### `PersonRef`

ชนิดข้อมูล (type) · export · [บรรทัด 11](../../../../../frontend/src/types/work-order.ts#L11)

```ts
export interface PersonRef {
```

### `WorkOrder`

ชนิดข้อมูล (type) · export · [บรรทัด 18](../../../../../frontend/src/types/work-order.ts#L18)

```ts
export interface WorkOrder {
```

Work Order (ใบสั่งงานซ่อม)

### `WorkOrderEvent`

ชนิดข้อมูล (type) · export · [บรรทัด 39](../../../../../frontend/src/types/work-order.ts#L39)

```ts
export interface WorkOrderEvent {
```

ประวัติของ Work Order

### `WorkOrderDetail`

ชนิดข้อมูล (type) · export · [บรรทัด 49](../../../../../frontend/src/types/work-order.ts#L49)

```ts
export interface WorkOrderDetail extends WorkOrder {
```

### `Assignee`

ชนิดข้อมูล (type) · export · [บรรทัด 57](../../../../../frontend/src/types/work-order.ts#L57)

```ts
export interface Assignee extends PersonRef {
```

ผู้ที่มอบหมายงานให้ได้
