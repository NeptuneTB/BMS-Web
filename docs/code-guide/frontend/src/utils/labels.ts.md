# `frontend/src/utils/labels.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/utils/`](README.md) · ไฟล์จริง: [`frontend/src/utils/labels.ts`](../../../../../frontend/src/utils/labels.ts)

## ไฟล์นี้ทำอะไร

ตัวช่วยสร้างข้อความแสดงผล: ชื่อหมวด, ชื่ออุปกรณ์, คำอธิบายบทบาท, ชื่อ-นามสกุล

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/constants/categories.ts`](../constants/categories.ts.md)
- [`frontend/src/types/device.ts`](../types/device.ts.md)
- [`frontend/src/types/user.ts`](../types/user.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/calendar/DayPopup.tsx`](../components/calendar/DayPopup.tsx.md)
- [`frontend/src/components/detail/DetailPanel.tsx`](../components/detail/DetailPanel.tsx.md)
- [`frontend/src/components/detail/MoreMenu.tsx`](../components/detail/MoreMenu.tsx.md)
- [`frontend/src/components/layout/AppLayout.tsx`](../components/layout/AppLayout.tsx.md)
- [`frontend/src/components/layout/NotificationBell.tsx`](../components/layout/NotificationBell.tsx.md)
- [`frontend/src/components/layout/ProfileMenu.tsx`](../components/layout/ProfileMenu.tsx.md)
- [`frontend/src/pages/home/UpcomingList.tsx`](../pages/home/UpcomingList.tsx.md)
- [`frontend/src/pages/login/index.tsx`](../pages/login/index.tsx.md)
- [`frontend/src/pages/manage/ManageAccountsPage.tsx`](../pages/manage/ManageAccountsPage.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/pages/my-account/index.tsx`](../pages/my-account/index.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../pages/my-request/AddRequestForm.tsx.md)
- [`frontend/src/pages/my-request/index.tsx`](../pages/my-request/index.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { CATEGORIES } from '../constants/categories'
```

ดึงรายชื่อหมวด

**บรรทัด 2**

```ts
import type { User } from '../types/user'
```

ดึงนิยามผู้ใช้

**บรรทัด 3**

```ts
import type { Device } from '../types/device'
```

ดึงนิยามอุปกรณ์

**บรรทัด 5**

```ts
/** ชื่อหมวดจาก key */
```

คอมเมนต์

**บรรทัด 6**

```ts
export function catLabel(key: string) {
```

ฟังก์ชัน catLabel รับรหัสหมวด (เช่น ups)

**บรรทัด 7**

```ts
  return CATEGORIES.find((c) => c.key === key)?.label ?? key
```

หาหมวดที่รหัสตรงกันแล้วคืนชื่อแสดง (UPS) ถ้าไม่เจอ คืนรหัสเดิม

**บรรทัด 8**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 10**

```ts
/** ชื่อแสดงผลอุปกรณ์ (ต่อ tag ถ้ามีชื่อซ้ำ) */
```

คอมเมนต์

**บรรทัด 11**

```ts
export function devLabel(d: Device) {
```

ฟังก์ชัน devLabel รับอุปกรณ์

**บรรทัด 12**

```ts
  return d.tag ? `${d.name} [${d.tag}]` : d.name
```

ถ้ามีป้าย (tag) ต่อท้ายในวงเล็บเหลี่ยม เช่น "Fan Coil Unit [FCU-01]" ไม่มีก็ใช้แค่ชื่อ

**บรรทัด 13**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 15**

```ts
/** ข้อความบทบาท */
```

คอมเมนต์

**บรรทัด 16**

```ts
export function roleLabel(u: User | null) {
```

ฟังก์ชัน roleLabel รับผู้ใช้ — คืนคำอธิบายบทบาทที่แสดงในหน้า My Account

**บรรทัด 17**

```ts
  if (!u) return ''
```

ถ้าไม่มีผู้ใช้ คืนข้อความว่าง

**บรรทัด 18**

```ts
  if (u.role === 'VIEWER') return 'Viewer — ผู้ใช้ทั่วไป (ดูข้อมูลอย่างเดียว)'
```

Viewer → ผู้ใช้ทั่วไป ดูข้อมูลอย่างเดียว

**บรรทัด 19**

```ts
  if (u.role === 'TECHNICIAN') return 'Technician — ช่าง (กรอกข้อมูลได้)'
```

Technician → ช่าง กรอกข้อมูลได้

**บรรทัด 20**

```ts
  if (u.role === 'SUPER_ADMIN') return 'Super Admin (จัดการบัญชี Admin ได้)'
```

Super Admin → จัดการบัญชี Admin ได้

**บรรทัด 21**

```ts
  return 'Admin (จัดการบัญชีช่าง/ผู้ใช้ทั่วไป และอนุมัติงาน)'
```

นอกนั้น (Admin) → จัดการบัญชีช่าง/ผู้ใช้ทั่วไป และอนุมัติงาน

**บรรทัด 22**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 24**

```ts
/** ชื่อ-นามสกุล */
```

คอมเมนต์

**บรรทัด 25**

```ts
export function fullName(u: Pick<User, 'firstName' | 'lastName' | 'username'> | null) {
```

ฟังก์ชัน fullName รับผู้ใช้ (ต้องมีอย่างน้อยชื่อ นามสกุล username)

**บรรทัด 26**

```ts
  if (!u) return ''
```

ถ้าไม่มีผู้ใช้ คืนข้อความว่าง

**บรรทัด 27**

```ts
  return `${u.firstName} ${u.lastName}`.trim() || u.username
```

ต่อ "ชื่อ นามสกุล" แล้วตัดช่องว่างหัวท้าย ถ้าได้ข้อความว่าง (ไม่ได้กรอกชื่อ) ใช้ username แทน

**บรรทัด 28**

```ts
}
```

ปิดฟังก์ชัน
