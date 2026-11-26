# `frontend/src/components/ui/ListTable.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/ui/`](README.md) · ไฟล์จริง: [`frontend/src/components/ui/ListTable.tsx`](../../../../../../frontend/src/components/ui/ListTable.tsx) · 53 บรรทัด

## ไฟล์นี้ทำอะไร

ตารางรายการ คลิกแถวเพื่อเปิดรายละเอียด (ใช้ในหน้าหมวดอุปกรณ์ / My Request)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/category/CategoryPage.tsx`](../../pages/category/CategoryPage.tsx.md)
- [`frontend/src/pages/home/UpcomingList.tsx`](../../pages/home/UpcomingList.tsx.md)
- [`frontend/src/pages/manage/ManageAccountsPage.tsx`](../../pages/manage/ManageAccountsPage.tsx.md)
- [`frontend/src/pages/my-request/index.tsx`](../../pages/my-request/index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ListColumn`

ชนิดข้อมูล (type) · export · [บรรทัด 1](../../../../../../frontend/src/components/ui/ListTable.tsx#L1)

```tsx
export type ListColumn = { label: string; cls?: string }
```

### `ListRow`

ชนิดข้อมูล (type) · export · [บรรทัด 2](../../../../../../frontend/src/components/ui/ListTable.tsx#L2)

```tsx
export type ListRow = { key: string; cells: React.ReactNode[] }
```

### `ListTable`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 13](../../../../../../frontend/src/components/ui/ListTable.tsx#L13)

```tsx
export default function ListTable({ cols, rows, selectedKey, loading, onRowClick }: ListTableProps)
```

ตารางรายการแบบที่ออกแบบไว้ (เช่น ID | Device) คลิกแถวเพื่อเปิดรายละเอียด
