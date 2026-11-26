# `backend/src/modules/work-orders/work-order.mapper.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/work-orders/`](README.md) · ไฟล์จริง: [`backend/src/modules/work-orders/work-order.mapper.ts`](../../../../../../backend/src/modules/work-orders/work-order.mapper.ts) · 69 บรรทัด

## ไฟล์นี้ทำอะไร

แปลงแถว Work Order และประวัติในฐานข้อมูลเป็นรูปแบบที่หน้าเว็บใช้

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/utils/date.util.ts`](../../common/utils/date.util.ts.md) — `ymd`
- `../../generated/prisma/client.ts` — Prisma Client ที่สร้างอัตโนมัติจาก [`backend/prisma/schema.prisma`](../../../prisma/schema.prisma.md) — `Equipment`, `User`, `WorkOrder`, `WorkOrderEvent`
- [`backend/src/modules/equipment/equipment.repository.ts`](../equipment/equipment.repository.ts.md) — `toDevice`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/work-orders/work-orders.service.ts`](work-orders.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `WorkOrderRow`

ชนิดข้อมูล (type) · export · [บรรทัด 11](../../../../../../backend/src/modules/work-orders/work-order.mapper.ts#L11)

```ts
export type WorkOrderRow = WorkOrder & {
```

### `PERSON`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 17](../../../../../../backend/src/modules/work-orders/work-order.mapper.ts#L17)

```ts
export const PERSON = {
```

### `LIST_INCLUDE`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 20](../../../../../../backend/src/modules/work-orders/work-order.mapper.ts#L20)

```ts
export const LIST_INCLUDE = {
```

### `person`

ฟังก์ชัน · [บรรทัด 26](../../../../../../backend/src/modules/work-orders/work-order.mapper.ts#L26)

```ts
const person = (p: Person | null) =>
```

### `toWorkOrder`

ฟังก์ชัน · export · [บรรทัด 36](../../../../../../backend/src/modules/work-orders/work-order.mapper.ts#L36)

```ts
export function toWorkOrder(w: WorkOrderRow)
```

แถว -> รูปแบบหน้าเว็บ (สถานะ / ความเร่งด่วน เป็นรหัส หน้าเว็บแปลงเป็นไทย)

### `toEvent`

ฟังก์ชัน · export · [บรรทัด 58](../../../../../../backend/src/modules/work-orders/work-order.mapper.ts#L58)

```ts
export function toEvent(e: WorkOrderEvent)
```
