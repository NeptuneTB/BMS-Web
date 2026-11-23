# `frontend/src/components/ui/Toast.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/ui/Toast.tsx`](../../../../../../../frontend/src/components/ui/Toast.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

กล่องแสดงข้อความแจ้งเตือนชั่วคราวมุมขวาล่าง — วางไว้ครั้งเดียวใน AppProviders ข้อความมาจาก toast() ใน hooks/useToast.ts

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (13 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 14**

```tsx
import { createPortal } from 'react-dom'
```

ดึงตัววาดไว้ท้ายหน้าเว็บ

**บรรทัด 15**

```tsx
import { useToastItems } from '../../hooks/useToast'
```

ดึงตัวอ่านรายการข้อความ

**บรรทัด 17**

```tsx
/** กล่องแสดง toast มุมขวาล่าง (วางครั้งเดียวใน App) — เรียกแสดงด้วย toast() จาก hooks/useToast */
```

คอมเมนต์

**บรรทัด 18**

```tsx
export default function ToastHost() {
```

ประกาศชิ้นส่วน ToastHost

**บรรทัด 19**

```tsx
  const items = useToastItems()
```

อ่านรายการข้อความปัจจุบัน (เมื่อรายการเปลี่ยน กล่องนี้วาดใหม่เอง)

**บรรทัด 20**

```tsx
  if (!items.length) return null
```

ถ้าไม่มีข้อความ ไม่วาดอะไร

**บรรทัด 21**

```tsx
  return createPortal(
```

เริ่มวาดไว้ท้ายหน้าเว็บ

**บรรทัด 22**

```tsx
    <div id="toasts">
```

กล่องรวมข้อความ

**บรรทัด 23**

```tsx
      {items.map((t) => (
```

วนทุกข้อความ

**บรรทัด 24**

```tsx
        <div key={t.id} className={`toast ${t.type}${t.leaving ? ' out' : ''}`} role="status">
```

กล่องข้อความ 1 อัน: สไตล์ toast + ชนิด (ok / err สีแดง) + out ถ้ากำลังจะหาย (ค่อย ๆ จาง)

**บรรทัด 25**

```tsx
          {t.message}
```

ตัวข้อความ

**บรรทัด 26–27**

```tsx
        </div>
      ))}
```

ปิดกล่องข้อความและปิดการวน

**บรรทัด 28–31**

```tsx
    </div>,
    document.body,
  )
}
```

ปิดกล่องรวม บอกว่าวางท้ายหน้าเว็บ ปิดคำสั่งวาด และปิดชิ้นส่วน
