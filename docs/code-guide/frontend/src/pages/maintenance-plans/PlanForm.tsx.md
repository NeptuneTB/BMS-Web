# `frontend/src/pages/maintenance-plans/PlanForm.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/maintenance-plans/`](README.md) · ไฟล์จริง: [`frontend/src/pages/maintenance-plans/PlanForm.tsx`](../../../../../../frontend/src/pages/maintenance-plans/PlanForm.tsx)

## ไฟล์นี้ทำอะไร

ฟอร์มแผนบำรุงรักษา (อุปกรณ์ แม่แบบ รอบตรวจ ผู้รับผิดชอบ) — ยังเป็นโครงว่าง

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–4**

```tsx
type PlanFormProps = {
  planId?: string
  onDone: () => void
}
```

รับค่า planId (ไม่มี = สร้างใหม่) และ onDone

**บรรทัด 6**

```tsx
/** ฟอร์มแผน: อุปกรณ์ / template / รอบ / ผู้รับผิดชอบ */
```

คอมเมนต์

**บรรทัด 7**

```tsx
export default function PlanForm(_props: PlanFormProps) {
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
