# `frontend/src/pages/inspection-templates/TemplateEditor.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/inspection-templates/`](README.md) · ไฟล์จริง: [`frontend/src/pages/inspection-templates/TemplateEditor.tsx`](../../../../../../frontend/src/pages/inspection-templates/TemplateEditor.tsx)

## ไฟล์นี้ทำอะไร

หน้าแก้หัวข้อใน Checklist — ยังเป็นโครงว่าง (คำตอบทุกหัวข้อจะเป็น ผ่าน/ไม่ผ่าน ตามที่ตกลง)

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–3**

```tsx
type TemplateEditorProps = {
  templateId: string
}
```

รับค่า templateId

**บรรทัด 5**

```tsx
/** แก้หัวข้อ checklist (ลาก-เรียง / ชนิดคำตอบ) */
```

คอมเมนต์

**บรรทัด 6**

```tsx
export default function TemplateEditor(_props: TemplateEditorProps) {
```

ประกาศชิ้นส่วน

**บรรทัด 7–10**

```tsx
  /** เพิ่มหัวข้อ */
  function addItem() {
    // TODO
  }
```

addItem — เพิ่มหัวข้อ: ยังไม่ได้ทำ

**บรรทัด 12–15**

```tsx
  /** ลบหัวข้อ */
  function removeItem(itemId: string) {
    // TODO
  }
```

removeItem — ลบหัวข้อ: ยังไม่ได้ทำ

**บรรทัด 17–20**

```tsx
  /** เรียงลำดับ */
  function reorder(from: number, to: number) {
    // TODO
  }
```

reorder — เรียงลำดับหัวข้อ: ยังไม่ได้ทำ

**บรรทัด 22**

```tsx
  void [addItem, removeItem, reorder]
```

แตะชื่อฟังก์ชันกันเครื่องมือตรวจโค้ดเตือน

**บรรทัด 23**

```tsx
  return null
```

ยังไม่แสดงอะไร

**บรรทัด 24**

```tsx
}
```

ปิดชิ้นส่วน
