# `frontend/src/components/forms/FormField.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/forms/FormField.tsx`](../../../../../../../frontend/src/components/forms/FormField.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

โครงช่องกรอกฟอร์มที่แสดงข้อความผิดพลาดใต้ช่อง — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10–14**

```tsx
type FormFieldProps = {
  name: string
  label: string
  children?: React.ReactNode
}
```

รับค่า name (ชื่อช่อง), label (ป้ายชื่อ), children (ตัวช่องกรอก)

**บรรทัด 16**

```tsx
/** ช่องฟอร์มที่ผูกกับ React Hook Form + แสดง error จาก Zod */
```

คอมเมนต์: ตั้งใจใช้คู่กับ React Hook Form และ Zod (เครื่องมือจัดการฟอร์มและตรวจข้อมูล)

**บรรทัด 17**

```tsx
export default function FormField(_props: FormFieldProps) {
```

ประกาศชิ้นส่วน (ยังไม่ใช้ค่าที่รับมา)

**บรรทัด 18**

```tsx
  return null
```

ยังไม่แสดงอะไร

**บรรทัด 19**

```tsx
}
```

ปิดชิ้นส่วน
