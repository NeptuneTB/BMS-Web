# `frontend/src/api/inspection-templates.api.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/api/inspection-templates.api.ts`](../../../../../../frontend/src/api/inspection-templates.api.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

ฟังก์ชันเรื่องแม่แบบ Checklist — ยังไม่ได้ทำทุกฟังก์ชัน

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10–13**

```ts
/** รายการ */
export function listTemplates() {
  // TODO
}
```

listTemplates — รายการแม่แบบ

**บรรทัด 15–18**

```ts
/** รายละเอียด */
export function getTemplate(id: string) {
  // TODO
}
```

getTemplate — รายละเอียดแม่แบบ

**บรรทัด 20–23**

```ts
/** สร้าง */
export function createTemplate(data: unknown) {
  // TODO
}
```

createTemplate — สร้างแม่แบบ

**บรรทัด 25–28**

```ts
/** เพิ่มหัวข้อ */
export function addTemplateItem(id: string, data: unknown) {
  // TODO
}
```

addTemplateItem — เพิ่มหัวข้อตรวจในแม่แบบ

**บรรทัด 30–33**

```ts
/** ออกเวอร์ชัน */
export function publishTemplate(id: string) {
  // TODO
}
```

publishTemplate — ออกเวอร์ชันใหม่ของแม่แบบ (ผลตรวจเก่ายังอ้างเวอร์ชันเดิมได้)
