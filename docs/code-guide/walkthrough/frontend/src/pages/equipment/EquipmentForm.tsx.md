# `frontend/src/pages/equipment/EquipmentForm.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/equipment/EquipmentForm.tsx`](../../../../../../../frontend/src/pages/equipment/EquipmentForm.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ฟอร์มเพิ่ม/แก้อุปกรณ์ — ยังเป็นโครงว่าง

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10–13**

```tsx
type EquipmentFormProps = {
  equipmentId?: string
  onDone: () => void
}
```

รับค่า equipmentId (ไม่มี = เพิ่มใหม่) และ onDone

**บรรทัด 15**

```tsx
/** ฟอร์มอุปกรณ์ */
```

คอมเมนต์

**บรรทัด 16**

```tsx
export default function EquipmentForm(_props: EquipmentFormProps) {
```

ประกาศชิ้นส่วน

**บรรทัด 17–20**

```tsx
  /** บันทึก */
  function handleSubmit() {
    // TODO
  }
```

handleSubmit — บันทึก: ยังไม่ได้ทำ

**บรรทัด 22**

```tsx
  void [handleSubmit]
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
