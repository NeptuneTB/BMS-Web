# `frontend/src/types/notification.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/types/`](README.md) · ไฟล์จริง: [`frontend/src/types/notification.ts`](../../../../../frontend/src/types/notification.ts)

## ไฟล์นี้ทำอะไร

นิยามรายการแจ้งเตือน 1 รายการ (ใช้ทั้งในกระดิ่งและตารางงานที่กำลังจะถึงในหน้า Home)

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/types/device.ts`](device.ts.md)
- [`frontend/src/types/record.ts`](record.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/api/inspections.api.ts`](../api/inspections.api.ts.md)
- [`frontend/src/api/notifications.api.ts`](../api/notifications.api.ts.md)
- [`frontend/src/components/layout/NotificationBell.tsx`](../components/layout/NotificationBell.tsx.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/pages/home/UpcomingList.tsx`](../pages/home/UpcomingList.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import type { Device } from './device'
```

ดึงนิยามอุปกรณ์

**บรรทัด 2**

```ts
import type { RecordStatus } from './record'
```

ดึงนิยามสถานะงาน

**บรรทัด 4**

```ts
/** รายการแจ้งเตือนในกระดิ่ง / งานที่กำลังจะมาถึง (Home) */
```

คอมเมนต์

**บรรทัด 5**

```ts
export interface NotificationItem {
```

เริ่มนิยาม

**บรรทัด 6**

```ts
  recordId: string
```

รหัส Request ที่แจ้งเตือน (กดแล้วเปิดรายการนี้)

**บรรทัด 7–8**

```ts
  /** YYYY-MM-DD */
  date: string
```

วันที่ของงาน

**บรรทัด 9–10**

```ts
  /** จำนวนวันจากวันนี้ (0 = วันนี้, ติดลบ = เลยกำหนด) */
  diff: number
```

อีกกี่วันถึงกำหนด (0 = วันนี้, ติดลบ = เลยกำหนดมาแล้ว)

**บรรทัด 11**

```ts
  status: RecordStatus
```

สถานะงาน

**บรรทัด 12**

```ts
  service: string
```

บริการ

**บรรทัด 13**

```ts
  device: Device
```

ข้อมูลอุปกรณ์

**บรรทัด 14**

```ts
}
```

ปิดนิยาม
