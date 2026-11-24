# `frontend/src/components/common/PageHeader.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/common/`](README.md) · ไฟล์จริง: [`frontend/src/components/common/PageHeader.tsx`](../../../../../../frontend/src/components/common/PageHeader.tsx)

## ไฟล์นี้ทำอะไร

โครงหัวหน้าเพจ (ชื่อหน้า + ปุ่ม) สำหรับหน้าตาม architecture — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–4**

```tsx
type PageHeaderProps = {
  title: string
  actions?: React.ReactNode
}
```

รับค่า title (ชื่อหน้า) และ actions (ปุ่มด้านขวา)

**บรรทัด 6**

```tsx
/** หัวหน้าเพจ + breadcrumb + actions */
```

คอมเมนต์

**บรรทัด 7**

```tsx
export default function PageHeader(_props: PageHeaderProps) {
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
