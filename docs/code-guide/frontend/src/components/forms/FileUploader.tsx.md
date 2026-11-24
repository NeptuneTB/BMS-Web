# `frontend/src/components/forms/FileUploader.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/forms/`](README.md) · ไฟล์จริง: [`frontend/src/components/forms/FileUploader.tsx`](../../../../../../frontend/src/components/forms/FileUploader.tsx)

## ไฟล์นี้ทำอะไร

โครงช่องอัปโหลดไฟล์ที่ตรวจชนิดและขนาดก่อนส่ง — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–5**

```tsx
type FileUploaderProps = {
  accept?: string
  maxMb?: number
  onUploaded?: (id: string) => void
}
```

รับค่า accept (ชนิดไฟล์ที่รับ), maxMb (ขนาดสูงสุด MB), onUploaded (ทำอะไรเมื่ออัปโหลดเสร็จ)

**บรรทัด 7**

```tsx
/** อัปโหลดไฟล์ (ตรวจชนิด/ขนาดก่อนส่ง) */
```

คอมเมนต์

**บรรทัด 8**

```tsx
export default function FileUploader(_props: FileUploaderProps) {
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
