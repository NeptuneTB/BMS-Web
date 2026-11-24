# `frontend/src/pages/equipment/EquipmentForm.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/equipment/`](README.md) · ไฟล์จริง: [`frontend/src/pages/equipment/EquipmentForm.tsx`](../../../../../../frontend/src/pages/equipment/EquipmentForm.tsx)

## ไฟล์นี้ทำอะไร

ฟอร์มเพิ่ม/แก้อุปกรณ์ — ยังเป็นโครงว่าง

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–4**

```tsx
type EquipmentFormProps = {
  equipmentId?: string
  onDone: () => void
}
```

รับค่า equipmentId (ไม่มี = เพิ่มใหม่) และ onDone

**บรรทัด 6**

```tsx
/** ฟอร์มอุปกรณ์ */
```

คอมเมนต์

**บรรทัด 7**

```tsx
export default function EquipmentForm(_props: EquipmentFormProps) {
```

ประกาศชิ้นส่วน

**บรรทัด 8–11**

```tsx
  /** บันทึก */
  function handleSubmit() {
    // TODO
  }
```

handleSubmit — บันทึก: ยังไม่ได้ทำ

**บรรทัด 13**

```tsx
  void [handleSubmit]
```

แตะชื่อฟังก์ชันกันเครื่องมือตรวจโค้ดเตือน

**บรรทัด 14**

```tsx
  return null
```

ยังไม่แสดงอะไร

**บรรทัด 15**

```tsx
}
```

ปิดชิ้นส่วน
