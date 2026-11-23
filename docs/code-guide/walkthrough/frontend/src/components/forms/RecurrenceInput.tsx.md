# `frontend/src/components/forms/RecurrenceInput.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/forms/RecurrenceInput.tsx`](../../../../../../../frontend/src/components/forms/RecurrenceInput.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

โครงช่องกำหนดรอบตรวจ — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10–13**

```tsx
type RecurrenceInputProps = {
  value?: unknown
  onChange?: (v: unknown) => void
}
```

รับค่า value (รอบที่เลือก) และ onChange

**บรรทัด 15**

```tsx
/** กำหนดรอบตรวจ (ทุก N วัน / สัปดาห์ / เดือน / ปี + Fixed / Completion-based) */
```

คอมเมนต์ (ข้อความ "Fixed / Completion-based" เป็นแผนเดิม — ตอนนี้ตกลงแล้วว่านับจากวันที่กำหนดอย่างเดียว)

**บรรทัด 16**

```tsx
export default function RecurrenceInput(_props: RecurrenceInputProps) {
```

ประกาศชิ้นส่วน (ยังไม่ใช้ค่าที่รับมา)

**บรรทัด 17**

```tsx
  return null
```

ยังไม่แสดงอะไร

**บรรทัด 18**

```tsx
}
```

ปิดชิ้นส่วน
