# `backend/src/common/enums/work-order-status.enum.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/enums/`](README.md) · ไฟล์จริง: [`backend/src/common/enums/work-order-status.enum.ts`](../../../../../../backend/src/common/enums/work-order-status.enum.ts) · 30 บรรทัด

## ไฟล์นี้ทำอะไร

สถานะ Work Order (เปิด → มอบหมาย → กำลังทำ → รออนุมัติปิด → ปิด / ยกเลิก), กลุ่มสถานะที่ยังไม่จบ และระดับความเร่งด่วน

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/dashboard/dashboard.service.ts`](../../modules/dashboard/dashboard.service.ts.md)
- [`backend/src/modules/work-orders/dto/work-order.dto.ts`](../../modules/work-orders/dto/work-order.dto.ts.md)
- [`backend/src/modules/work-orders/work-orders.service.ts`](../../modules/work-orders/work-orders.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `WorkOrderStatus`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 2](../../../../../../backend/src/common/enums/work-order-status.enum.ts#L2)

```ts
export const WorkOrderStatus = {
```

สถานะ Work Order (ดู README หัวข้อ Work Order)

### `WorkOrderStatus`

ชนิดข้อมูล (type) · export · [บรรทัด 11](../../../../../../backend/src/common/enums/work-order-status.enum.ts#L11)

```ts
export type WorkOrderStatus = (typeof WorkOrderStatus)[keyof typeof WorkOrderStatus];
```

### `OPEN_WORK_ORDER_STATUSES`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 14](../../../../../../backend/src/common/enums/work-order-status.enum.ts#L14)

```ts
export const OPEN_WORK_ORDER_STATUSES: WorkOrderStatus[] = [
```

สถานะที่ยังไม่จบ

### `WorkOrderPriority`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 23](../../../../../../backend/src/common/enums/work-order-status.enum.ts#L23)

```ts
export const WorkOrderPriority = {
```

ความเร่งด่วน

### `WorkOrderPriority`

ชนิดข้อมูล (type) · export · [บรรทัด 29](../../../../../../backend/src/common/enums/work-order-status.enum.ts#L29)

```ts
export type WorkOrderPriority = (typeof WorkOrderPriority)[keyof typeof WorkOrderPriority];
```
