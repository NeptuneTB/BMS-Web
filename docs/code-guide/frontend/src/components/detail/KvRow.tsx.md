# `frontend/src/components/detail/KvRow.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/KvRow.tsx`](../../../../../../frontend/src/components/detail/KvRow.tsx)

## ไฟล์นี้ทำอะไร

แถวตาราง "ชื่อหัวข้อ (ช่องซ้ายสีเทา) : ค่า (ช่องขวาสีขาว)" ใช้ซ้ำทั่วแผงรายละเอียดและแผงจัดการบัญชี

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/sections/PersonSection.tsx`](sections/PersonSection.tsx.md)
- [`frontend/src/components/detail/sections/RequestSection.tsx`](sections/RequestSection.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../../pages/manage/ManagePanel.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
type KvRowProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 2**

```tsx
  label: React.ReactNode
```

label — ชื่อหัวข้อ

**บรรทัด 3**

```tsx
  children?: React.ReactNode
```

children — ค่า

**บรรทัด 4–5**

```tsx
  /** tall = แถวสูง (Description), sigrow = แถวลายเซ็น */
  className?: string
```

className — แบบแถวพิเศษ: tall (แถวสูง ใช้กับรายละเอียด) หรือ sigrow (แถวลายเซ็น)

**บรรทัด 6**

```tsx
}
```

ปิดรายการ

**บรรทัด 8**

```tsx
/** แถว label (ช่องซ้ายเทา) : value (ช่องขวาขาว) ในตาราง .kv */
```

คอมเมนต์

**บรรทัด 9**

```tsx
export default function KvRow({ label, children, className }: KvRowProps) {
```

ประกาศชิ้นส่วน KvRow

**บรรทัด 10**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 11**

```tsx
    <tr className={className}>
```

แถวตาราง

**บรรทัด 12**

```tsx
      <th>{label}</th>
```

ช่องหัวข้อ (ซ้าย)

**บรรทัด 13**

```tsx
      <td>{children}</td>
```

ช่องค่า (ขวา)

**บรรทัด 14–16**

```tsx
    </tr>
  )
}
```

ปิดแถว ปิดการส่งคืน และปิดชิ้นส่วน
