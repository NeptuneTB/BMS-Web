# `frontend/src/api/work-orders.api.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/api/work-orders.api.ts`](../../../../../../frontend/src/api/work-orders.api.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

ฟังก์ชันเรื่องงานซ่อม (Work Order) — ยังไม่ได้ทำทุกฟังก์ชัน (มีแค่ชื่อกับ TODO) และยังไม่มีหน้าไหนเรียกใช้

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11–14**

```ts
/** รายการ */
export function listWorkOrders(query?: unknown) {
  // TODO
}
```

listWorkOrders — รายการงานซ่อม (กรองได้)

**บรรทัด 16–19**

```ts
/** รายละเอียด */
export function getWorkOrder(id: string) {
  // TODO
}
```

getWorkOrder — รายละเอียดงานซ่อม 1 งาน

**บรรทัด 21–24**

```ts
/** แจ้งซ่อม */
export function createWorkOrder(data: unknown) {
  // TODO
}
```

createWorkOrder — แจ้งซ่อม (สร้างงานใหม่)

**บรรทัด 26–29**

```ts
/** เปลี่ยนสถานะ */
export function changeWorkOrderStatus(id: string, to: string, note?: string) {
  // TODO
}
```

changeWorkOrderStatus — เปลี่ยนสถานะงาน พร้อมหมายเหตุ

**บรรทัด 31–34**

```ts
/** มอบหมาย */
export function assignWorkOrder(id: string, userId: string) {
  // TODO
}
```

assignWorkOrder — มอบหมายงานให้ช่าง

**บรรทัด 36–39**

```ts
/** บันทึกซ่อม */
export function addWorkOrderNote(id: string, note: string) {
  // TODO
}
```

addWorkOrderNote — บันทึกข้อความการซ่อม

**บรรทัด 41–44**

```ts
/** ประวัติซ่อม */
export function getRepairHistory(equipmentId: string) {
  // TODO
}
```

getRepairHistory — ประวัติการซ่อมของอุปกรณ์

**บรรทัด 46–49**

```ts
/** ขอปิดงาน (สถานะเป็น รออนุมัติปิดงาน) */
export function requestCloseWorkOrder(id: string, note?: string) {
  // TODO: POST /work-orders/:id/close-request
}
```

requestCloseWorkOrder — ขอปิดงาน สถานะจะเป็น "รออนุมัติปิดงาน"

**บรรทัด 51–54**

```ts
/** Admin อนุมัติ / ไม่อนุมัติ การปิดงาน */
export function decideCloseWorkOrder(id: string, approve: boolean, note?: string) {
  // TODO: POST /work-orders/:id/close/approve | /reject
}
```

decideCloseWorkOrder — Admin อนุมัติหรือไม่อนุมัติการปิดงาน
