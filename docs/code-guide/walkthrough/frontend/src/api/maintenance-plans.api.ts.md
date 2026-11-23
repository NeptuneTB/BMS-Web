# `frontend/src/api/maintenance-plans.api.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/api/maintenance-plans.api.ts`](../../../../../../frontend/src/api/maintenance-plans.api.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

ฟังก์ชันเรื่องแผนบำรุงรักษา (อุปกรณ์ไหนตรวจทุกกี่วัน/เดือน) — ยังไม่ได้ทำทุกฟังก์ชัน

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10–13**

```ts
/** รายการแผน */
export function listPlans(query?: unknown) {
  // TODO
}
```

listPlans — รายการแผน

**บรรทัด 15–18**

```ts
/** สร้าง */
export function createPlan(data: unknown) {
  // TODO
}
```

createPlan — สร้างแผน

**บรรทัด 20–23**

```ts
/** แก้ไข */
export function updatePlan(id: string, data: unknown) {
  // TODO
}
```

updatePlan — แก้แผน

**บรรทัด 25–28**

```ts
/** เปิดใช้ */
export function activatePlan(id: string) {
  // TODO
}
```

activatePlan — เปิดใช้แผน (เริ่มสร้างรอบตรวจ)

**บรรทัด 30–33**

```ts
/** ระงับ */
export function suspendPlan(id: string) {
  // TODO
}
```

suspendPlan — พักแผน (หยุดสร้างรอบตรวจ)

**บรรทัด 35–38**

```ts
/** ดูรอบล่วงหน้า */
export function previewOccurrences(id: string, until: string) {
  // TODO
}
```

previewOccurrences — ดูล่วงหน้าว่าแผนนี้จะสร้างรอบตรวจวันไหนบ้างถึงวันที่ระบุ
