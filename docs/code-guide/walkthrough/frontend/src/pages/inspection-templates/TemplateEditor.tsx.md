# `frontend/src/pages/inspection-templates/TemplateEditor.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/inspection-templates/TemplateEditor.tsx`](../../../../../../../frontend/src/pages/inspection-templates/TemplateEditor.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หน้าแก้หัวข้อใน Checklist — ยังเป็นโครงว่าง (คำตอบทุกหัวข้อจะเป็น ผ่าน/ไม่ผ่าน ตามที่ตกลง)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10–12**

```tsx
type TemplateEditorProps = {
  templateId: string
}
```

รับค่า templateId

**บรรทัด 14**

```tsx
/** แก้หัวข้อ checklist (ลาก-เรียง / ชนิดคำตอบ) */
```

คอมเมนต์

**บรรทัด 15**

```tsx
export default function TemplateEditor(_props: TemplateEditorProps) {
```

ประกาศชิ้นส่วน

**บรรทัด 16–19**

```tsx
  /** เพิ่มหัวข้อ */
  function addItem() {
    // TODO
  }
```

addItem — เพิ่มหัวข้อ: ยังไม่ได้ทำ

**บรรทัด 21–24**

```tsx
  /** ลบหัวข้อ */
  function removeItem(itemId: string) {
    // TODO
  }
```

removeItem — ลบหัวข้อ: ยังไม่ได้ทำ

**บรรทัด 26–29**

```tsx
  /** เรียงลำดับ */
  function reorder(from: number, to: number) {
    // TODO
  }
```

reorder — เรียงลำดับหัวข้อ: ยังไม่ได้ทำ

**บรรทัด 31**

```tsx
  void [addItem, removeItem, reorder]
```

แตะชื่อฟังก์ชันกันเครื่องมือตรวจโค้ดเตือน

**บรรทัด 32**

```tsx
  return null
```

ยังไม่แสดงอะไร

**บรรทัด 33**

```tsx
}
```

ปิดชิ้นส่วน
