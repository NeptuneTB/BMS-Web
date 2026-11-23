# `frontend/src/pages/home/UpcomingList.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/home/UpcomingList.tsx`](../../../../../../../frontend/src/pages/home/UpcomingList.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ตารางงานที่กำลังจะถึงในหน้า Home: วันที่ | อุปกรณ์ | หมวด | สถานะ — สร้างจากตารางมาตรฐาน ListTable

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (17 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 18**

```tsx
import ListTable from '../../components/ui/ListTable'
```

ดึงตารางมาตรฐาน

**บรรทัด 19**

```tsx
import StatusBadge from '../../components/ui/StatusBadge'
```

ดึงป้ายสถานะ

**บรรทัด 20**

```tsx
import type { NotificationItem } from '../../types/notification'
```

ดึงนิยามรายการแจ้งเตือน

**บรรทัด 21**

```tsx
import { fmtDate } from '../../utils/date'
```

ดึงตัวจัดรูปแบบวันที่

**บรรทัด 22**

```tsx
import { catLabel, devLabel } from '../../utils/labels'
```

ดึงตัวช่วยชื่อหมวดและชื่ออุปกรณ์

**บรรทัด 24–28**

```tsx
type UpcomingListProps = {
  items: NotificationItem[]
  loading?: boolean
  onOpen: (item: NotificationItem) => void
}
```

รับค่า items (รายการ), loading (กำลังโหลด), onOpen (กดแถวแล้วทำอะไร)

**บรรทัด 30**

```tsx
/** รายการงานที่กำลังจะมาถึง (Date | Device | Category | Status) */
```

คอมเมนต์

**บรรทัด 31**

```tsx
export default function UpcomingList({ items, loading, onOpen }: UpcomingListProps) {
```

ประกาศชิ้นส่วน UpcomingList

**บรรทัด 32**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 33–34**

```tsx
    <ListTable
      loading={loading}
```

ตารางมาตรฐาน พร้อมสถานะกำลังโหลด

**บรรทัด 35**

```tsx
      cols={[{ label: 'Date', cls: 'c-narrow' }, { label: 'Device' }, { label: 'Category', cls: 'c-narrow' }, { label: 'Status', cls: 'c-narrow' }]}
```

คอลัมน์: Date, Device, Category, Status

**บรรทัด 36–39**

```tsx
      rows={items.map((n) => ({
        key: n.recordId,
        cells: [fmtDate(n.date), devLabel(n.device), catLabel(n.device.cat), <StatusBadge status={n.status} />],
      }))}
```

แปลงแต่ละรายการเป็นแถว: รหัสแถว = รหัสงาน, ช่อง = วันที่ ชื่ออุปกรณ์ ชื่อหมวด ป้ายสถานะ

**บรรทัด 40–43**

```tsx
      onRowClick={(key) => {
        const item = items.find((n) => n.recordId === key)
        if (item) onOpen(item)
      }}
```

กดแถว: หารายการที่รหัสตรงกัน แล้วส่งให้ onOpen

**บรรทัด 44–46**

```tsx
    />
  )
}
```

ปิดตาราง ปิดการส่งคืน และปิดชิ้นส่วน
