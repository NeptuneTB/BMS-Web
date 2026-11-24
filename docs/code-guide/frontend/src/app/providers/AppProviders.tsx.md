# `frontend/src/app/providers/AppProviders.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/app/providers/`](README.md) · ไฟล์จริง: [`frontend/src/app/providers/AppProviders.tsx`](../../../../../../frontend/src/app/providers/AppProviders.tsx)

## ไฟล์นี้ทำอะไร

รวมบริการกลางที่ทุกหน้าต้องใช้ไว้ครอบทั้งแอป

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/app/providers/QueryProvider.tsx`](QueryProvider.tsx.md)
- [`frontend/src/components/ui/Toast.tsx`](../../components/ui/Toast.tsx.md)
- [`frontend/src/context/AuthContext.tsx`](../../context/AuthContext.tsx.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/App.tsx`](../../App.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import ToastHost from '../../components/ui/Toast'
```

ดึงกล่องแสดงข้อความแจ้งเตือนชั่วคราว (มุมขวาล่าง)

**บรรทัด 2**

```tsx
import { AuthProvider } from '../../context/AuthContext'
```

ดึงตัวจัดการการล็อกอิน

**บรรทัด 3**

```tsx
import QueryProvider from './QueryProvider'
```

ดึงตัวจัดการการโหลดข้อมูล (TanStack Query)

**บรรทัด 5–7**

```tsx
type AppProvidersProps = {
  children?: React.ReactNode
}
```

บอกว่าชิ้นส่วนนี้รับ children (สิ่งที่ถูกครอบ ในที่นี้คือหน้าทั้งหมด)

**บรรทัด 9**

```tsx
/** รวม provider ทั้งหมด: Query / Auth + กล่อง Toast */
```

คอมเมนต์อธิบาย

**บรรทัด 10**

```tsx
export default function AppProviders({ children }: AppProvidersProps) {
```

ประกาศชิ้นส่วน AppProviders

**บรรทัด 11**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 12–17**

```tsx
    <QueryProvider>
      <AuthProvider>
        {children}
        <ToastHost />
      </AuthProvider>
    </QueryProvider>
```

ซ้อนกัน: ชั้นนอกคือตัวจัดการโหลดข้อมูล ข้างในคือระบบล็อกอิน (ซึ่งต้องโหลดข้อมูลผู้ใช้ จึงต้องอยู่ข้างใน)
แล้ววางหน้าทั้งหมด (children) และกล่องข้อความแจ้งเตือนไว้ด้านใน

**บรรทัด 18–19**

```tsx
  )
}
```

ปิดการส่งคืนและปิดชิ้นส่วน
