# `frontend/src/components/detail/KvRow.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/detail/KvRow.tsx`](../../../../../../../frontend/src/components/detail/KvRow.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

แถวตาราง "ชื่อหัวข้อ (ช่องซ้ายสีเทา) : ค่า (ช่องขวาสีขาว)" ใช้ซ้ำทั่วแผงรายละเอียดและแผงจัดการบัญชี

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (12 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 13**

```tsx
type KvRowProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 14**

```tsx
  label: React.ReactNode
```

label — ชื่อหัวข้อ

**บรรทัด 15**

```tsx
  children?: React.ReactNode
```

children — ค่า

**บรรทัด 16–17**

```tsx
  /** tall = แถวสูง (Description), sigrow = แถวลายเซ็น */
  className?: string
```

className — แบบแถวพิเศษ: tall (แถวสูง ใช้กับรายละเอียด) หรือ sigrow (แถวลายเซ็น)

**บรรทัด 18**

```tsx
}
```

ปิดรายการ

**บรรทัด 20**

```tsx
/** แถว label (ช่องซ้ายเทา) : value (ช่องขวาขาว) ในตาราง .kv */
```

คอมเมนต์

**บรรทัด 21**

```tsx
export default function KvRow({ label, children, className }: KvRowProps) {
```

ประกาศชิ้นส่วน KvRow

**บรรทัด 22**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 23**

```tsx
    <tr className={className}>
```

แถวตาราง

**บรรทัด 24**

```tsx
      <th>{label}</th>
```

ช่องหัวข้อ (ซ้าย)

**บรรทัด 25**

```tsx
      <td>{children}</td>
```

ช่องค่า (ขวา)

**บรรทัด 26–28**

```tsx
    </tr>
  )
}
```

ปิดแถว ปิดการส่งคืน และปิดชิ้นส่วน
