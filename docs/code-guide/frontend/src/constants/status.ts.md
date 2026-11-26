# `frontend/src/constants/status.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/constants/`](README.md) · ไฟล์จริง: [`frontend/src/constants/status.ts`](../../../../../frontend/src/constants/status.ts) · 60 บรรทัด

## ไฟล์นี้ทำอะไร

สถานะงาน (ข้อความไทย), สถานะที่เฉพาะ Admin ตั้งได้, สีป้ายสถานะ, ตัวเลือกเวลายืนยันอัตโนมัติ / รอบตรวจ และสถานะ / ความเร่งด่วนของ Work Order

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`packages/shared/src/index.ts`](../../../packages/shared/src/index.ts.md) — `RECORD_STATUS_TH`, `RECURRENCE_UNIT_TH`, `recurrenceLabel`, `WO_PRIORITY_TH`
- [`frontend/src/types/record.ts`](../types/record.ts.md) — `RecordStatus`, `RecurrenceUnit`
- [`frontend/src/types/work-order.ts`](../types/work-order.ts.md) — `WorkOrderPriority`, `WorkOrderStatus`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/MoreMenu.tsx`](../components/detail/MoreMenu.tsx.md)
- [`frontend/src/components/detail/sections/RequestSection.tsx`](../components/detail/sections/RequestSection.tsx.md)
- [`frontend/src/components/ui/StatusBadge.tsx`](../components/ui/StatusBadge.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../pages/my-request/AddRequestForm.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderDetail.tsx`](../pages/work-orders/WorkOrderDetail.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderForm.tsx`](../pages/work-orders/WorkOrderForm.tsx.md)
- [`frontend/src/pages/work-orders/index.tsx`](../pages/work-orders/index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `STATUSES`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 6](../../../../../frontend/src/constants/status.ts#L6)

```ts
export const STATUSES = Object.values(RECORD_STATUS_TH) as RecordStatus[]
```

สถานะงานทั้งหมด

### `ADMIN_ONLY_STATUSES`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 9](../../../../../frontend/src/constants/status.ts#L9)

```ts
export const ADMIN_ONLY_STATUSES: RecordStatus[] = ['เสร็จสิ้น', 'ข้ามรอบ']
```

สถานะที่เฉพาะ Admin / Super Admin ตั้งได้ (ช่างต้องส่งเป็น รอการยืนยัน ก่อน)

### `OPEN_STATUSES`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 12](../../../../../frontend/src/constants/status.ts#L12)

```ts
export const OPEN_STATUSES: RecordStatus[] = ['รอดำเนินการ', 'กำลังดำเนินการ']
```

สถานะที่ยังต้องทำงาน (ขอเลื่อน / ข้ามรอบได้)

### `STATUS_CLASS`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 15](../../../../../frontend/src/constants/status.ts#L15)

```ts
export const STATUS_CLASS: Record<RecordStatus, string> = {
```

class ของป้ายสถานะ

### `AUTO_CONFIRM_UNITS`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 25](../../../../../frontend/src/constants/status.ts#L25)

```ts
export const AUTO_CONFIRM_UNITS = [
```

ตัวเลือกเวลายืนยันอัตโนมัติ (หน่วยที่ผู้ใช้เลือกได้ — เก็บจริงเป็นชั่วโมง)

### `autoConfirmLabel`

ฟังก์ชัน · export · [บรรทัด 31](../../../../../frontend/src/constants/status.ts#L31)

```ts
export function autoConfirmLabel(hours?: number | null)
```

ข้อความแสดงระยะเวลายืนยันอัตโนมัติ เช่น "3 วัน" / "12 ชั่วโมง"

### `RECURRENCE_UNITS`

ฟังก์ชัน · export · [บรรทัด 37](../../../../../frontend/src/constants/status.ts#L37)

```ts
export const RECURRENCE_UNITS = (Object.keys(RECURRENCE_UNIT_TH) as RecurrenceUnit[]).map((key) => ({ key, label: RECURRENCE_UNIT_TH[key] }))
```

หน่วยรอบตรวจ (ลำดับในช่องเลือก)

### `WO_STATUS_CLASS`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 42](../../../../../frontend/src/constants/status.ts#L42)

```ts
export const WO_STATUS_CLASS: Record<WorkOrderStatus, string> = {
```

### `WO_PRIORITIES`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 51](../../../../../frontend/src/constants/status.ts#L51)

```ts
export const WO_PRIORITIES = Object.values(WO_PRIORITY_TH) as WorkOrderPriority[]
```

### `WO_PRIORITY_CLASS`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 52](../../../../../frontend/src/constants/status.ts#L52)

```ts
export const WO_PRIORITY_CLASS: Record<WorkOrderPriority, string> = {
```

### `WO_OPEN_STATUSES`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 59](../../../../../frontend/src/constants/status.ts#L59)

```ts
export const WO_OPEN_STATUSES: WorkOrderStatus[] = ['เปิดงาน', 'มอบหมายแล้ว', 'กำลังดำเนินการ', 'พักงาน', 'รออนุมัติปิดงาน']
```

สถานะที่ยังไม่จบ
