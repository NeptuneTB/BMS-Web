# `frontend/src/components/forms/FormField.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/forms/`](README.md) · ไฟล์จริง: [`frontend/src/components/forms/FormField.tsx`](../../../../../../frontend/src/components/forms/FormField.tsx)

## ไฟล์นี้ทำอะไร

โครงช่องกรอกฟอร์มที่แสดงข้อความผิดพลาดใต้ช่อง — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–5**

```tsx
type FormFieldProps = {
  name: string
  label: string
  children?: React.ReactNode
}
```

รับค่า name (ชื่อช่อง), label (ป้ายชื่อ), children (ตัวช่องกรอก)

**บรรทัด 7**

```tsx
/** ช่องฟอร์มที่ผูกกับ React Hook Form + แสดง error จาก Zod */
```

คอมเมนต์: ตั้งใจใช้คู่กับ React Hook Form และ Zod (เครื่องมือจัดการฟอร์มและตรวจข้อมูล)

**บรรทัด 8**

```tsx
export default function FormField(_props: FormFieldProps) {
```

ประกาศชิ้นส่วน (ยังไม่ใช้ค่าที่รับมา)

**บรรทัด 9**

```tsx
  return null
```

ยังไม่แสดงอะไร

**บรรทัด 10**

```tsx
}
```

ปิดชิ้นส่วน
