# `frontend/src/api/maintenance-plans.api.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/maintenance-plans.api.ts`](../../../../../frontend/src/api/maintenance-plans.api.ts)

## ไฟล์นี้ทำอะไร

ฟังก์ชันเรื่องแผนบำรุงรักษา (อุปกรณ์ไหนตรวจทุกกี่วัน/เดือน) — ยังไม่ได้ทำทุกฟังก์ชัน

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–4**

```ts
/** รายการแผน */
export function listPlans(query?: unknown) {
  // TODO
}
```

listPlans — รายการแผน

**บรรทัด 6–9**

```ts
/** สร้าง */
export function createPlan(data: unknown) {
  // TODO
}
```

createPlan — สร้างแผน

**บรรทัด 11–14**

```ts
/** แก้ไข */
export function updatePlan(id: string, data: unknown) {
  // TODO
}
```

updatePlan — แก้แผน

**บรรทัด 16–19**

```ts
/** เปิดใช้ */
export function activatePlan(id: string) {
  // TODO
}
```

activatePlan — เปิดใช้แผน (เริ่มสร้างรอบตรวจ)

**บรรทัด 21–24**

```ts
/** ระงับ */
export function suspendPlan(id: string) {
  // TODO
}
```

suspendPlan — พักแผน (หยุดสร้างรอบตรวจ)

**บรรทัด 26–29**

```ts
/** ดูรอบล่วงหน้า */
export function previewOccurrences(id: string, until: string) {
  // TODO
}
```

previewOccurrences — ดูล่วงหน้าว่าแผนนี้จะสร้างรอบตรวจวันไหนบ้างถึงวันที่ระบุ
