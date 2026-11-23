# `frontend/src/api/notifications.api.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/api/notifications.api.ts`](../../../../../../frontend/src/api/notifications.api.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

ฟังก์ชันดึงรายการแจ้งเตือนสำหรับกระดิ่งด้านบน — รูปแบบเดียวกับ auth.api.ts

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (15 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 16**

```ts
import type { NotificationItem } from '../types/notification'
```

ดึงชนิดข้อมูลรายการแจ้งเตือน

**บรรทัด 17**

```ts
import { env } from '../config/env'
```

ดึงค่าตั้ง

**บรรทัด 19–20**

```ts
/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')
```

ฟังก์ชันย่อโหลด backend ปลอม

**บรรทัด 22**

```ts
/** แจ้งเตือนรวมทั้งหมด (ทุกหมวด / ทุกอุปกรณ์) */
```

คอมเมนต์: แจ้งเตือนรวมทุกหมวด ไม่กรองตามหน้า (ตามที่ตกลงไว้)

**บรรทัด 23–27**

```ts
export async function listNotifications(): Promise<NotificationItem[]> {
  if (env.useMock) return (await mock()).listNotifications()
  // TODO: GET /notifications
  return []
}
```

listNotifications: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืนรายการว่าง
