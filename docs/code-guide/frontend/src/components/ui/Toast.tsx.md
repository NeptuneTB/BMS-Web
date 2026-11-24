# `frontend/src/components/ui/Toast.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/ui/`](README.md) · ไฟล์จริง: [`frontend/src/components/ui/Toast.tsx`](../../../../../../frontend/src/components/ui/Toast.tsx)

## ไฟล์นี้ทำอะไร

กล่องแสดงข้อความแจ้งเตือนชั่วคราวมุมขวาล่าง — วางไว้ครั้งเดียวใน AppProviders ข้อความมาจาก toast() ใน hooks/useToast.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/providers/AppProviders.tsx`](../../app/providers/AppProviders.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { createPortal } from 'react-dom'
```

ดึงตัววาดไว้ท้ายหน้าเว็บ

**บรรทัด 2**

```tsx
import { useToastItems } from '../../hooks/useToast'
```

ดึงตัวอ่านรายการข้อความ

**บรรทัด 4**

```tsx
/** กล่องแสดง toast มุมขวาล่าง (วางครั้งเดียวใน App) — เรียกแสดงด้วย toast() จาก hooks/useToast */
```

คอมเมนต์

**บรรทัด 5**

```tsx
export default function ToastHost() {
```

ประกาศชิ้นส่วน ToastHost

**บรรทัด 6**

```tsx
  const items = useToastItems()
```

อ่านรายการข้อความปัจจุบัน (เมื่อรายการเปลี่ยน กล่องนี้วาดใหม่เอง)

**บรรทัด 7**

```tsx
  if (!items.length) return null
```

ถ้าไม่มีข้อความ ไม่วาดอะไร

**บรรทัด 8**

```tsx
  return createPortal(
```

เริ่มวาดไว้ท้ายหน้าเว็บ

**บรรทัด 9**

```tsx
    <div id="toasts">
```

กล่องรวมข้อความ

**บรรทัด 10**

```tsx
      {items.map((t) => (
```

วนทุกข้อความ

**บรรทัด 11**

```tsx
        <div key={t.id} className={`toast ${t.type}${t.leaving ? ' out' : ''}`} role="status">
```

กล่องข้อความ 1 อัน: สไตล์ toast + ชนิด (ok / err สีแดง) + out ถ้ากำลังจะหาย (ค่อย ๆ จาง)

**บรรทัด 12**

```tsx
          {t.message}
```

ตัวข้อความ

**บรรทัด 13–14**

```tsx
        </div>
      ))}
```

ปิดกล่องข้อความและปิดการวน

**บรรทัด 15–18**

```tsx
    </div>,
    document.body,
  )
}
```

ปิดกล่องรวม บอกว่าวางท้ายหน้าเว็บ ปิดคำสั่งวาด และปิดชิ้นส่วน
