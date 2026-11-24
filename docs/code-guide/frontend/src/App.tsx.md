# `frontend/src/App.tsx`

> [หน้ารวม](../../README.md) · [โฟลเดอร์ `frontend/src/`](README.md) · ไฟล์จริง: [`frontend/src/App.tsx`](../../../../frontend/src/App.tsx)

## ไฟล์นี้ทำอะไร

ตัวแอปในภาพใหญ่: ประกอบ 3 ชั้น — ระบบเปลี่ยนหน้า (BrowserRouter) → บริการกลาง (AppProviders) → ตารางเส้นทางของหน้าต่าง ๆ (AppRoutes)

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/App.css`](App.css.md)
- [`frontend/src/app/providers/AppProviders.tsx`](app/providers/AppProviders.tsx.md)
- [`frontend/src/app/router/routes.tsx`](app/router/routes.tsx.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/main.tsx`](main.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { BrowserRouter } from 'react-router-dom'
```

ดึง BrowserRouter — ระบบที่ทำให้เปลี่ยนหน้าตาม URL ได้โดยไม่ต้องโหลดหน้าเว็บใหม่ทั้งหมด

**บรรทัด 2**

```tsx
import AppProviders from './app/providers/AppProviders'
```

ดึง AppProviders — ชุดบริการกลาง (โหลดข้อมูล, ระบบล็อกอิน, กล่องข้อความแจ้งเตือน)

**บรรทัด 3**

```tsx
import { AppRoutes } from './app/router/routes'
```

ดึง AppRoutes — ตารางว่า URL ไหนแสดงหน้าไหน

**บรรทัด 4**

```tsx
import './App.css'
```

โหลดไฟล์สไตล์ App.css (ปัจจุบันว่าง)

**บรรทัด 6**

```tsx
export default function App() {
```

ประกาศชิ้นส่วนหลักชื่อ App และส่งออก (export default) ให้ main.tsx นำไปใช้

**บรรทัด 7**

```tsx
  return (
```

เริ่มส่งคืน "หน้าตา" ของชิ้นส่วนนี้

**บรรทัด 8–12**

```tsx
    <BrowserRouter>
      <AppProviders>
        <AppRoutes />
      </AppProviders>
    </BrowserRouter>
```

ซ้อนกัน 3 ชั้น: ชั้นนอกสุดเปิดระบบเปลี่ยนหน้า ชั้นกลางเปิดบริการกลาง ชั้นในสุดคือหน้าต่าง ๆ ตาม URL
ลำดับนี้สำคัญ เพราะชั้นในใช้ของจากชั้นนอกได้ (เช่น หน้าต่าง ๆ ใช้ระบบล็อกอินได้เพราะอยู่ใน AppProviders)

**บรรทัด 13–14**

```tsx
  )
}
```

ปิดการส่งคืนและปิดชิ้นส่วน
