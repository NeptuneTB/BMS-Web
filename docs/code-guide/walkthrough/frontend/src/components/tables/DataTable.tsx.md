# `frontend/src/components/tables/DataTable.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/tables/DataTable.tsx`](../../../../../../../frontend/src/components/tables/DataTable.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

โครงตารางขนาดใหญ่ที่แบ่งหน้า/เรียง/กรองที่ backend — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10–13**

```tsx
type DataTableProps = {
  columns: unknown[]
  queryKey: unknown[]
}
```

รับค่า columns (คอลัมน์) และ queryKey (ชื่อข้อมูลที่โหลด)

**บรรทัด 15**

```tsx
/** ตารางมาตรฐาน: pagination / sort / filter ฝั่ง server */
```

คอมเมนต์

**บรรทัด 16**

```tsx
export default function DataTable(_props: DataTableProps) {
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
