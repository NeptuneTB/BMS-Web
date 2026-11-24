# `frontend/src/components/common/EmptyState.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/common/`](README.md) · ไฟล์จริง: [`frontend/src/components/common/EmptyState.tsx`](../../../../../../frontend/src/components/common/EmptyState.tsx)

## ไฟล์นี้ทำอะไร

ข้อความกลางกล่องเมื่อไม่มีข้อมูลหรือกำลังโหลด (ใช้ในแผงรายละเอียดและแผงจัดการบัญชี)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/DetailPanel.tsx`](../detail/DetailPanel.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../../pages/manage/ManagePanel.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–4**

```tsx
type EmptyStateProps = {
  message?: string
  children?: React.ReactNode
}
```

รับค่า message (ข้อความ) และ children (สิ่งที่แสดงเพิ่มใต้ข้อความ เช่น ปุ่ม)

**บรรทัด 6**

```tsx
/** สถานะไม่มีข้อมูล */
```

คอมเมนต์

**บรรทัด 7**

```tsx
export default function EmptyState({ message = 'ไม่มีข้อมูล', children }: EmptyStateProps) {
```

ประกาศชิ้นส่วน (ข้อความเริ่มต้น "ไม่มีข้อมูล")

**บรรทัด 8**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 9**

```tsx
    <div className="empty">
```

กล่องสไตล์ empty

**บรรทัด 10**

```tsx
      <p>{message}</p>
```

ข้อความ

**บรรทัด 11**

```tsx
      {children}
```

สิ่งที่แสดงเพิ่ม

**บรรทัด 12–14**

```tsx
    </div>
  )
}
```

ปิดกล่อง ปิดการส่งคืน และปิดชิ้นส่วน
