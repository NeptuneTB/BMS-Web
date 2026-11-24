# `backend/src/common/validators/status-transition.validator.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/validators/`](README.md) · ไฟล์จริง: [`backend/src/common/validators/status-transition.validator.ts`](../../../../../../backend/src/common/validators/status-transition.validator.ts)

## ไฟล์นี้ทำอะไร

ตัวตรวจการเปลี่ยนสถานะให้ถูกลำดับ (เช่น ห้ามปิดงานโดยไม่ผ่านการอนุมัติ) — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** ตรวจการเปลี่ยนสถานะ Inspection Occurrence ตาม state machine */
```

คอมเมนต์

**บรรทัด 2–4**

```ts
export function assertOccurrenceTransition(from: string, to: string) {
  // TODO
}
```

assertOccurrenceTransition — ตรวจการเปลี่ยนสถานะรอบตรวจ จากสถานะเดิมไปสถานะใหม่ (ยังไม่ได้ทำ)

**บรรทัด 6**

```ts
/** ตรวจการเปลี่ยนสถานะ Work Order ตาม state machine */
```

คอมเมนต์

**บรรทัด 7–9**

```ts
export function assertWorkOrderTransition(from: string, to: string) {
  // TODO
}
```

assertWorkOrderTransition — ตรวจการเปลี่ยนสถานะงานซ่อม (ยังไม่ได้ทำ)
