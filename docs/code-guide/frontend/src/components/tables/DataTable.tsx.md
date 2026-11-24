# `frontend/src/components/tables/DataTable.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/tables/`](README.md) · ไฟล์จริง: [`frontend/src/components/tables/DataTable.tsx`](../../../../../../frontend/src/components/tables/DataTable.tsx)

## ไฟล์นี้ทำอะไร

โครงตารางขนาดใหญ่ที่แบ่งหน้า/เรียง/กรองที่ backend — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–4**

```tsx
type DataTableProps = {
  columns: unknown[]
  queryKey: unknown[]
}
```

รับค่า columns (คอลัมน์) และ queryKey (ชื่อข้อมูลที่โหลด)

**บรรทัด 6**

```tsx
/** ตารางมาตรฐาน: pagination / sort / filter ฝั่ง server */
```

คอมเมนต์

**บรรทัด 7**

```tsx
export default function DataTable(_props: DataTableProps) {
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
