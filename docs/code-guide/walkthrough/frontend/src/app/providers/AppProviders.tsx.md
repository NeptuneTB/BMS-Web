# `frontend/src/app/providers/AppProviders.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/app/providers/AppProviders.tsx`](../../../../../../../frontend/src/app/providers/AppProviders.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

รวมบริการกลางที่ทุกหน้าต้องใช้ไว้ครอบทั้งแอป

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (16 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 17**

```tsx
import ToastHost from '../../components/ui/Toast'
```

ดึงกล่องแสดงข้อความแจ้งเตือนชั่วคราว (มุมขวาล่าง)

**บรรทัด 18**

```tsx
import { AuthProvider } from '../../context/AuthContext'
```

ดึงตัวจัดการการล็อกอิน

**บรรทัด 19**

```tsx
import QueryProvider from './QueryProvider'
```

ดึงตัวจัดการการโหลดข้อมูล (TanStack Query)

**บรรทัด 21–23**

```tsx
type AppProvidersProps = {
  children?: React.ReactNode
}
```

บอกว่าชิ้นส่วนนี้รับ children (สิ่งที่ถูกครอบ ในที่นี้คือหน้าทั้งหมด)

**บรรทัด 25**

```tsx
/** รวม provider ทั้งหมด: Query / Auth + กล่อง Toast */
```

คอมเมนต์อธิบาย

**บรรทัด 26**

```tsx
export default function AppProviders({ children }: AppProvidersProps) {
```

ประกาศชิ้นส่วน AppProviders

**บรรทัด 27**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 28–33**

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

**บรรทัด 34–35**

```tsx
  )
}
```

ปิดการส่งคืนและปิดชิ้นส่วน
