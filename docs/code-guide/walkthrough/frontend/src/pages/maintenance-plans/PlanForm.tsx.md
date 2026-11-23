# `frontend/src/pages/maintenance-plans/PlanForm.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/maintenance-plans/PlanForm.tsx`](../../../../../../../frontend/src/pages/maintenance-plans/PlanForm.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ฟอร์มแผนบำรุงรักษา (อุปกรณ์ แม่แบบ รอบตรวจ ผู้รับผิดชอบ) — ยังเป็นโครงว่าง

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10–13**

```tsx
type PlanFormProps = {
  planId?: string
  onDone: () => void
}
```

รับค่า planId (ไม่มี = สร้างใหม่) และ onDone

**บรรทัด 15**

```tsx
/** ฟอร์มแผน: อุปกรณ์ / template / รอบ / ผู้รับผิดชอบ */
```

คอมเมนต์

**บรรทัด 16**

```tsx
export default function PlanForm(_props: PlanFormProps) {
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
