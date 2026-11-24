# `frontend/src/components/forms/RecurrenceInput.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/forms/`](README.md) · ไฟล์จริง: [`frontend/src/components/forms/RecurrenceInput.tsx`](../../../../../../frontend/src/components/forms/RecurrenceInput.tsx)

## ไฟล์นี้ทำอะไร

โครงช่องกำหนดรอบตรวจ — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–4**

```tsx
type RecurrenceInputProps = {
  value?: unknown
  onChange?: (v: unknown) => void
}
```

รับค่า value (รอบที่เลือก) และ onChange

**บรรทัด 6**

```tsx
/** กำหนดรอบตรวจ (ทุก N วัน / สัปดาห์ / เดือน / ปี + Fixed / Completion-based) */
```

คอมเมนต์ (ข้อความ "Fixed / Completion-based" เป็นแผนเดิม — ตอนนี้ตกลงแล้วว่านับจากวันที่กำหนดอย่างเดียว)

**บรรทัด 7**

```tsx
export default function RecurrenceInput(_props: RecurrenceInputProps) {
```

ประกาศชิ้นส่วน (ยังไม่ใช้ค่าที่รับมา)

**บรรทัด 8**

```tsx
  return null
```

ยังไม่แสดงอะไร

**บรรทัด 9**

```tsx
}
```

ปิดชิ้นส่วน
