# `frontend/src/components/forms/FileUploader.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/forms/FileUploader.tsx`](../../../../../../../frontend/src/components/forms/FileUploader.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

โครงช่องอัปโหลดไฟล์ที่ตรวจชนิดและขนาดก่อนส่ง — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10–14**

```tsx
type FileUploaderProps = {
  accept?: string
  maxMb?: number
  onUploaded?: (id: string) => void
}
```

รับค่า accept (ชนิดไฟล์ที่รับ), maxMb (ขนาดสูงสุด MB), onUploaded (ทำอะไรเมื่ออัปโหลดเสร็จ)

**บรรทัด 16**

```tsx
/** อัปโหลดไฟล์ (ตรวจชนิด/ขนาดก่อนส่ง) */
```

คอมเมนต์

**บรรทัด 17**

```tsx
export default function FileUploader(_props: FileUploaderProps) {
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
