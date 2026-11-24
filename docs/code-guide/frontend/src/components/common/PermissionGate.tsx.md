# `frontend/src/components/common/PermissionGate.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/common/`](README.md) · ไฟล์จริง: [`frontend/src/components/common/PermissionGate.tsx`](../../../../../../frontend/src/components/common/PermissionGate.tsx)

## ไฟล์นี้ทำอะไร

โครงตัวแสดงเนื้อหาเฉพาะเมื่อผู้ใช้มีสิทธิ์ — ยังไม่ได้ทำ (ปัจจุบันแต่ละหน้าใช้ usePermission ตรง ๆ)

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–4**

```tsx
type PermissionGateProps = {
  permission: string
  children?: React.ReactNode
}
```

รับค่า permission (ชื่อสิทธิ์) และ children (เนื้อหา)

**บรรทัด 6**

```tsx
/** แสดง children เมื่อมี permission */
```

คอมเมนต์

**บรรทัด 7**

```tsx
export default function PermissionGate(_props: PermissionGateProps) {
```

ประกาศชิ้นส่วน (ยังไม่ใช้ค่าที่รับมา)

**บรรทัด 8**

```tsx
  return null
```

ยังไม่แสดงอะไร

**บรรทัด 9**

```tsx
}
```

ปิดชิ้นส่วน
