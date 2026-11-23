# `backend/src/common/validators/status-transition.validator.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/validators/status-transition.validator.ts`](../../../../../../../backend/src/common/validators/status-transition.validator.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ตัวตรวจการเปลี่ยนสถานะให้ถูกลำดับ (เช่น ห้ามปิดงานโดยไม่ผ่านการอนุมัติ) — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
/** ตรวจการเปลี่ยนสถานะ Inspection Occurrence ตาม state machine */
```

คอมเมนต์

**บรรทัด 11–13**

```ts
export function assertOccurrenceTransition(from: string, to: string) {
  // TODO
}
```

assertOccurrenceTransition — ตรวจการเปลี่ยนสถานะรอบตรวจ จากสถานะเดิมไปสถานะใหม่ (ยังไม่ได้ทำ)

**บรรทัด 15**

```ts
/** ตรวจการเปลี่ยนสถานะ Work Order ตาม state machine */
```

คอมเมนต์

**บรรทัด 16–18**

```ts
export function assertWorkOrderTransition(from: string, to: string) {
  // TODO
}
```

assertWorkOrderTransition — ตรวจการเปลี่ยนสถานะงานซ่อม (ยังไม่ได้ทำ)
