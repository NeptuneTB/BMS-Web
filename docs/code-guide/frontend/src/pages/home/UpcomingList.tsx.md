# `frontend/src/pages/home/UpcomingList.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/home/`](README.md) · ไฟล์จริง: [`frontend/src/pages/home/UpcomingList.tsx`](../../../../../../frontend/src/pages/home/UpcomingList.tsx)

## ไฟล์นี้ทำอะไร

ตารางงานที่กำลังจะถึงในหน้า Home: วันที่ | อุปกรณ์ | หมวด | สถานะ — สร้างจากตารางมาตรฐาน ListTable

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/components/ui/ListTable.tsx`](../../components/ui/ListTable.tsx.md)
- [`frontend/src/components/ui/StatusBadge.tsx`](../../components/ui/StatusBadge.tsx.md)
- [`frontend/src/types/notification.ts`](../../types/notification.ts.md)
- [`frontend/src/utils/date.ts`](../../utils/date.ts.md)
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/home/index.tsx`](index.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import ListTable from '../../components/ui/ListTable'
```

ดึงตารางมาตรฐาน

**บรรทัด 2**

```tsx
import StatusBadge from '../../components/ui/StatusBadge'
```

ดึงป้ายสถานะ

**บรรทัด 3**

```tsx
import type { NotificationItem } from '../../types/notification'
```

ดึงนิยามรายการแจ้งเตือน

**บรรทัด 4**

```tsx
import { fmtDate } from '../../utils/date'
```

ดึงตัวจัดรูปแบบวันที่

**บรรทัด 5**

```tsx
import { catLabel, devLabel } from '../../utils/labels'
```

ดึงตัวช่วยชื่อหมวดและชื่ออุปกรณ์

**บรรทัด 7–11**

```tsx
type UpcomingListProps = {
  items: NotificationItem[]
  loading?: boolean
  onOpen: (item: NotificationItem) => void
}
```

รับค่า items (รายการ), loading (กำลังโหลด), onOpen (กดแถวแล้วทำอะไร)

**บรรทัด 13**

```tsx
/** รายการงานที่กำลังจะมาถึง (Date | Device | Category | Status) */
```

คอมเมนต์

**บรรทัด 14**

```tsx
export default function UpcomingList({ items, loading, onOpen }: UpcomingListProps) {
```

ประกาศชิ้นส่วน UpcomingList

**บรรทัด 15**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 16–17**

```tsx
    <ListTable
      loading={loading}
```

ตารางมาตรฐาน พร้อมสถานะกำลังโหลด

**บรรทัด 18**

```tsx
      cols={[{ label: 'Date', cls: 'c-narrow' }, { label: 'Device' }, { label: 'Category', cls: 'c-narrow' }, { label: 'Status', cls: 'c-narrow' }]}
```

คอลัมน์: Date, Device, Category, Status

**บรรทัด 19–22**

```tsx
      rows={items.map((n) => ({
        key: n.recordId,
        cells: [fmtDate(n.date), devLabel(n.device), catLabel(n.device.cat), <StatusBadge status={n.status} />],
      }))}
```

แปลงแต่ละรายการเป็นแถว: รหัสแถว = รหัสงาน, ช่อง = วันที่ ชื่ออุปกรณ์ ชื่อหมวด ป้ายสถานะ

**บรรทัด 23–26**

```tsx
      onRowClick={(key) => {
        const item = items.find((n) => n.recordId === key)
        if (item) onOpen(item)
      }}
```

กดแถว: หารายการที่รหัสตรงกัน แล้วส่งให้ onOpen

**บรรทัด 27–29**

```tsx
    />
  )
}
```

ปิดตาราง ปิดการส่งคืน และปิดชิ้นส่วน
