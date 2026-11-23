# `frontend/src/App.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/App.tsx`](../../../../../frontend/src/App.tsx) · [กลับหน้ารวม](../../README.md)

## ภาพรวม

ตัวแอปในภาพใหญ่: ประกอบ 3 ชั้น — ระบบเปลี่ยนหน้า (BrowserRouter) → บริการกลาง (AppProviders) → ตารางเส้นทางของหน้าต่าง ๆ (AppRoutes)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (16 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 17**

```tsx
import { BrowserRouter } from 'react-router-dom'
```

ดึง BrowserRouter — ระบบที่ทำให้เปลี่ยนหน้าตาม URL ได้โดยไม่ต้องโหลดหน้าเว็บใหม่ทั้งหมด

**บรรทัด 18**

```tsx
import AppProviders from './app/providers/AppProviders'
```

ดึง AppProviders — ชุดบริการกลาง (โหลดข้อมูล, ระบบล็อกอิน, กล่องข้อความแจ้งเตือน)

**บรรทัด 19**

```tsx
import { AppRoutes } from './app/router/routes'
```

ดึง AppRoutes — ตารางว่า URL ไหนแสดงหน้าไหน

**บรรทัด 20**

```tsx
import './App.css'
```

โหลดไฟล์สไตล์ App.css (ปัจจุบันว่าง)

**บรรทัด 22**

```tsx
export default function App() {
```

ประกาศชิ้นส่วนหลักชื่อ App และส่งออก (export default) ให้ main.tsx นำไปใช้

**บรรทัด 23**

```tsx
  return (
```

เริ่มส่งคืน "หน้าตา" ของชิ้นส่วนนี้

**บรรทัด 24–28**

```tsx
    <BrowserRouter>
      <AppProviders>
        <AppRoutes />
      </AppProviders>
    </BrowserRouter>
```

ซ้อนกัน 3 ชั้น: ชั้นนอกสุดเปิดระบบเปลี่ยนหน้า ชั้นกลางเปิดบริการกลาง ชั้นในสุดคือหน้าต่าง ๆ ตาม URL
ลำดับนี้สำคัญ เพราะชั้นในใช้ของจากชั้นนอกได้ (เช่น หน้าต่าง ๆ ใช้ระบบล็อกอินได้เพราะอยู่ใน AppProviders)

**บรรทัด 29–30**

```tsx
  )
}
```

ปิดการส่งคืนและปิดชิ้นส่วน
