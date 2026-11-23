# `frontend/src/components/common/EmptyState.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/common/EmptyState.tsx`](../../../../../../../frontend/src/components/common/EmptyState.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ข้อความกลางกล่องเมื่อไม่มีข้อมูลหรือกำลังโหลด (ใช้ในแผงรายละเอียดและแผงจัดการบัญชี)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (11 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 12–15**

```tsx
type EmptyStateProps = {
  message?: string
  children?: React.ReactNode
}
```

รับค่า message (ข้อความ) และ children (สิ่งที่แสดงเพิ่มใต้ข้อความ เช่น ปุ่ม)

**บรรทัด 17**

```tsx
/** สถานะไม่มีข้อมูล */
```

คอมเมนต์

**บรรทัด 18**

```tsx
export default function EmptyState({ message = 'ไม่มีข้อมูล', children }: EmptyStateProps) {
```

ประกาศชิ้นส่วน (ข้อความเริ่มต้น "ไม่มีข้อมูล")

**บรรทัด 19**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 20**

```tsx
    <div className="empty">
```

กล่องสไตล์ empty

**บรรทัด 21**

```tsx
      <p>{message}</p>
```

ข้อความ

**บรรทัด 22**

```tsx
      {children}
```

สิ่งที่แสดงเพิ่ม

**บรรทัด 23–25**

```tsx
    </div>
  )
}
```

ปิดกล่อง ปิดการส่งคืน และปิดชิ้นส่วน
