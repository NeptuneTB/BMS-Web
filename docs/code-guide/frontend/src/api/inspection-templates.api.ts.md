# `frontend/src/api/inspection-templates.api.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/inspection-templates.api.ts`](../../../../../frontend/src/api/inspection-templates.api.ts)

## ไฟล์นี้ทำอะไร

ฟังก์ชันเรื่องแม่แบบ Checklist — ยังไม่ได้ทำทุกฟังก์ชัน

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–4**

```ts
/** รายการ */
export function listTemplates() {
  // TODO
}
```

listTemplates — รายการแม่แบบ

**บรรทัด 6–9**

```ts
/** รายละเอียด */
export function getTemplate(id: string) {
  // TODO
}
```

getTemplate — รายละเอียดแม่แบบ

**บรรทัด 11–14**

```ts
/** สร้าง */
export function createTemplate(data: unknown) {
  // TODO
}
```

createTemplate — สร้างแม่แบบ

**บรรทัด 16–19**

```ts
/** เพิ่มหัวข้อ */
export function addTemplateItem(id: string, data: unknown) {
  // TODO
}
```

addTemplateItem — เพิ่มหัวข้อตรวจในแม่แบบ

**บรรทัด 21–24**

```ts
/** ออกเวอร์ชัน */
export function publishTemplate(id: string) {
  // TODO
}
```

publishTemplate — ออกเวอร์ชันใหม่ของแม่แบบ (ผลตรวจเก่ายังอ้างเวอร์ชันเดิมได้)
