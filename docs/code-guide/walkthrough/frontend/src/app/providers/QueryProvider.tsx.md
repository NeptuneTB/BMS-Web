# `frontend/src/app/providers/QueryProvider.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/app/providers/QueryProvider.tsx`](../../../../../../../frontend/src/app/providers/QueryProvider.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ตั้งค่า TanStack Query — ตัวช่วยโหลดข้อมูลจาก API ที่จำข้อมูลไว้ (cache) ไม่ต้องโหลดซ้ำทุกครั้งที่เปิดหน้า

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (11 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 12**

```tsx
import { useState } from 'react'
```

ดึง useState — ใช้เก็บค่าที่ต้องคงอยู่ตลอดอายุของชิ้นส่วน

**บรรทัด 13**

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
```

ดึง QueryClient (ตัวจัดการ) และ QueryClientProvider (ตัวแจกตัวจัดการให้ทุกหน้า)

**บรรทัด 15–17**

```tsx
type QueryProviderProps = {
  children?: React.ReactNode
}
```

บอกว่าชิ้นส่วนนี้รับ children

**บรรทัด 19**

```tsx
/** TanStack Query client */
```

คอมเมนต์

**บรรทัด 20**

```tsx
export default function QueryProvider({ children }: QueryProviderProps) {
```

ประกาศชิ้นส่วน QueryProvider

**บรรทัด 21–26**

```tsx
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: { queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false } },
      }),
  )
```

สร้างตัวจัดการโหลดข้อมูล "ครั้งเดียว" แล้วเก็บไว้ใช้ตลอด (ถ้าไม่เก็บใน useState จะถูกสร้างใหม่ทุกครั้งที่วาดหน้า และข้อมูลที่จำไว้จะหาย)
ค่าตั้งในบรรทัด 13: staleTime 30_000 = ข้อมูลที่โหลดแล้วถือว่ายังใหม่ 30 วินาที (ไม่โหลดซ้ำ),
retry 1 = ถ้าโหลดพลาดลองใหม่ 1 ครั้ง, refetchOnWindowFocus false = ไม่ต้องโหลดใหม่ทุกครั้งที่สลับกลับมาที่แท็บนี้

**บรรทัด 27**

```tsx
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>
```

แจกตัวจัดการให้ทุกหน้าที่อยู่ข้างใน

**บรรทัด 28**

```tsx
}
```

ปิดชิ้นส่วน
