# `frontend/src/api/work-orders.api.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/work-orders.api.ts`](../../../../../frontend/src/api/work-orders.api.ts)

## ไฟล์นี้ทำอะไร

ฟังก์ชันเรื่องงานซ่อม (Work Order) — ยังไม่ได้ทำทุกฟังก์ชัน (มีแค่ชื่อกับ TODO) และยังไม่มีหน้าไหนเรียกใช้

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–4**

```ts
/** รายการ */
export function listWorkOrders(query?: unknown) {
  // TODO
}
```

listWorkOrders — รายการงานซ่อม (กรองได้)

**บรรทัด 6–9**

```ts
/** รายละเอียด */
export function getWorkOrder(id: string) {
  // TODO
}
```

getWorkOrder — รายละเอียดงานซ่อม 1 งาน

**บรรทัด 11–14**

```ts
/** แจ้งซ่อม */
export function createWorkOrder(data: unknown) {
  // TODO
}
```

createWorkOrder — แจ้งซ่อม (สร้างงานใหม่)

**บรรทัด 16–19**

```ts
/** เปลี่ยนสถานะ */
export function changeWorkOrderStatus(id: string, to: string, note?: string) {
  // TODO
}
```

changeWorkOrderStatus — เปลี่ยนสถานะงาน พร้อมหมายเหตุ

**บรรทัด 21–24**

```ts
/** มอบหมาย */
export function assignWorkOrder(id: string, userId: string) {
  // TODO
}
```

assignWorkOrder — มอบหมายงานให้ช่าง

**บรรทัด 26–29**

```ts
/** บันทึกซ่อม */
export function addWorkOrderNote(id: string, note: string) {
  // TODO
}
```

addWorkOrderNote — บันทึกข้อความการซ่อม

**บรรทัด 31–34**

```ts
/** ประวัติซ่อม */
export function getRepairHistory(equipmentId: string) {
  // TODO
}
```

getRepairHistory — ประวัติการซ่อมของอุปกรณ์

**บรรทัด 36–39**

```ts
/** ขอปิดงาน (สถานะเป็น รออนุมัติปิดงาน) */
export function requestCloseWorkOrder(id: string, note?: string) {
  // TODO: POST /work-orders/:id/close-request
}
```

requestCloseWorkOrder — ขอปิดงาน สถานะจะเป็น "รออนุมัติปิดงาน"

**บรรทัด 41–44**

```ts
/** Admin อนุมัติ / ไม่อนุมัติ การปิดงาน */
export function decideCloseWorkOrder(id: string, approve: boolean, note?: string) {
  // TODO: POST /work-orders/:id/close/approve | /reject
}
```

decideCloseWorkOrder — Admin อนุมัติหรือไม่อนุมัติการปิดงาน
