# `frontend/src/api/notifications.api.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/notifications.api.ts`](../../../../../frontend/src/api/notifications.api.ts)

## ไฟล์นี้ทำอะไร

ฟังก์ชันดึงรายการแจ้งเตือนสำหรับกระดิ่งด้านบน — รูปแบบเดียวกับ auth.api.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/config/env.ts`](../config/env.ts.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/types/notification.ts`](../types/notification.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/layout/NotificationBell.tsx`](../components/layout/NotificationBell.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import type { NotificationItem } from '../types/notification'
```

ดึงชนิดข้อมูลรายการแจ้งเตือน

**บรรทัด 2**

```ts
import { env } from '../config/env'
```

ดึงค่าตั้ง

**บรรทัด 4–5**

```ts
/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')
```

ฟังก์ชันย่อโหลด backend ปลอม

**บรรทัด 7**

```ts
/** แจ้งเตือนรวมทั้งหมด (ทุกหมวด / ทุกอุปกรณ์) */
```

คอมเมนต์: แจ้งเตือนรวมทุกหมวด ไม่กรองตามหน้า (ตามที่ตกลงไว้)

**บรรทัด 8–12**

```ts
export async function listNotifications(): Promise<NotificationItem[]> {
  if (env.useMock) return (await mock()).listNotifications()
  // TODO: GET /notifications
  return []
}
```

listNotifications: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืนรายการว่าง
