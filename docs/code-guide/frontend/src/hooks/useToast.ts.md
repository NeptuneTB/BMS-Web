# `frontend/src/hooks/useToast.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/hooks/`](README.md) · ไฟล์จริง: [`frontend/src/hooks/useToast.ts`](../../../../../frontend/src/hooks/useToast.ts)

## ไฟล์นี้ทำอะไร

ระบบข้อความแจ้งเตือนชั่วคราวมุมขวาล่าง (toast) — เรียก toast('ข้อความ') จากที่ไหนก็ได้ ข้อความจะโผล่แล้วหายเองใน 3 วินาที
ไฟล์นี้เก็บรายการข้อความ ส่วนการแสดงบนจออยู่ใน components/ui/Toast.tsx

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/ProtectedRoute.tsx`](../app/router/ProtectedRoute.tsx.md)
- [`frontend/src/components/detail/DetailPanel.tsx`](../components/detail/DetailPanel.tsx.md)
- [`frontend/src/components/detail/DuplicateDialog.tsx`](../components/detail/DuplicateDialog.tsx.md)
- [`frontend/src/components/detail/MoreMenu.tsx`](../components/detail/MoreMenu.tsx.md)
- [`frontend/src/components/detail/sections/ReportSection.tsx`](../components/detail/sections/ReportSection.tsx.md)
- [`frontend/src/components/detail/sections/RequestSection.tsx`](../components/detail/sections/RequestSection.tsx.md)
- [`frontend/src/components/ui/Toast.tsx`](../components/ui/Toast.tsx.md)
- [`frontend/src/pages/login/index.tsx`](../pages/login/index.tsx.md)
- [`frontend/src/pages/manage/AccountForm.tsx`](../pages/manage/AccountForm.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/pages/my-account/ChangePasswordForm.tsx`](../pages/my-account/ChangePasswordForm.tsx.md)
- [`frontend/src/pages/my-account/EditProfileForm.tsx`](../pages/my-account/EditProfileForm.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../pages/my-request/AddRequestForm.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { useSyncExternalStore } from 'react'
```

ดึง useSyncExternalStore — เครื่องมือให้ชิ้นส่วนหน้าเว็บ "ติดตาม" ข้อมูลที่เก็บไว้นอก React

**บรรทัด 3**

```ts
export type ToastType = 'ok' | 'err'
```

ชนิดของข้อความ: ok (ปกติ) หรือ err (ข้อผิดพลาด สีแดง)

**บรรทัด 4–9**

```ts
export interface ToastItem {
  id: number
  message: string
  type: ToastType
  leaving: boolean
}
```

ข้อความ 1 รายการมี: id (เลขประจำ), message (ข้อความ), type (ชนิด), leaving (กำลังจะหายไป — ใช้ทำภาพค่อย ๆ จาง)

**บรรทัด 11**

```ts
// ที่เก็บ toast กลาง (เรียก toast() ได้จากทุกที่ ไม่ต้องมี Provider)
```

คอมเมนต์อธิบายส่วนถัดไป

**บรรทัด 12**

```ts
let items: ToastItem[] = []
```

รายการข้อความที่กำลังแสดง (เริ่มว่าง)

**บรรทัด 13**

```ts
let seq = 0
```

ตัวนับสำหรับออกเลขประจำข้อความ

**บรรทัด 14**

```ts
const listeners = new Set<() => void>()
```

รายชื่อผู้ติดตาม — ชิ้นส่วนที่ต้องการรู้เมื่อรายการเปลี่ยน

**บรรทัด 15**

```ts
const emit = () => listeners.forEach((l) => l())
```

ฟังก์ชัน emit: บอกผู้ติดตามทุกรายว่ารายการเปลี่ยนแล้ว

**บรรทัด 16–19**

```ts
const update = (next: ToastItem[]) => {
  items = next
  emit()
}
```

ฟังก์ชัน update: เปลี่ยนรายการเป็นชุดใหม่ แล้วบอกผู้ติดตาม

**บรรทัด 21**

```ts
/** แสดงข้อความแจ้งเตือนชั่วคราว (หายเองใน 3 วินาที) */
```

คอมเมนต์

**บรรทัด 22**

```ts
export function toast(message: string, type: ToastType = 'ok') {
```

ฟังก์ชัน toast รับข้อความ และชนิด (ไม่ใส่ = ok)

**บรรทัด 23**

```ts
  const id = ++seq
```

ออกเลขประจำใหม่ (บวกตัวนับขึ้น 1)

**บรรทัด 24**

```ts
  update([...items, { id, message, type, leaving: false }])
```

เพิ่มข้อความใหม่ต่อท้ายรายการ

**บรรทัด 25**

```ts
  setTimeout(() => update(items.map((t) => (t.id === id ? { ...t, leaving: true } : t))), 2600)
```

ผ่านไป 2.6 วินาที ทำเครื่องหมายว่ากำลังจะหายไป (เริ่มภาพจาง)

**บรรทัด 26**

```ts
  setTimeout(() => update(items.filter((t) => t.id !== id)), 3000)
```

ผ่านไป 3 วินาที เอาข้อความออกจากรายการ

**บรรทัด 27**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 29**

```ts
/** อ่านรายการ toast ปัจจุบัน (ใช้ใน <ToastHost />) */
```

คอมเมนต์

**บรรทัด 30**

```ts
export function useToastItems() {
```

ฟังก์ชัน useToastItems — ให้กล่องแสดงผล (Toast.tsx) อ่านรายการปัจจุบัน

**บรรทัด 31–37**

```ts
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => items,
  )
```

ติดตามรายการ: ส่วนแรก (32-35) ลงชื่อเป็นผู้ติดตาม และยกเลิกเมื่อชิ้นส่วนหายไป
ส่วนที่สอง (36) บอกวิธีอ่านค่าปัจจุบัน — เมื่อรายการเปลี่ยน กล่องแสดงผลจะวาดใหม่เอง

**บรรทัด 38**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 40**

```ts
/** แสดงข้อความแจ้งเตือนชั่วคราว (toast) */
```

คอมเมนต์

**บรรทัด 41–43**

```ts
export function useToast() {
  return { toast }
}
```

ฟังก์ชัน useToast — อีกทางหนึ่งในการหยิบ toast มาใช้ (ส่งคืนฟังก์ชัน toast)
