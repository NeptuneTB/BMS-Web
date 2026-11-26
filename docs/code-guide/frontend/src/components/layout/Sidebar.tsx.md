# `frontend/src/components/layout/Sidebar.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/layout/`](README.md) · ไฟล์จริง: [`frontend/src/components/layout/Sidebar.tsx`](../../../../../../frontend/src/components/layout/Sidebar.tsx) · 48 บรรทัด

## ไฟล์นี้ทำอะไร

เมนูซ้าย: Home, หมวดอุปกรณ์, Dashboard, Work Order, คำขอเลื่อน/ข้ามรอบ, รายงาน, My Request, จัดการบัญชี, Settings — แสดงตามสิทธิ์

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/config/routes.ts`](../../config/routes.ts.md) — `ROUTES`
- [`frontend/src/hooks/usePermission.ts`](../../hooks/usePermission.ts.md) — `usePermission`

**ใช้ไลบรารีภายนอก:** `react-router-dom`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/layout/AppLayout.tsx`](AppLayout.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `navCls`

ฟังก์ชัน · [บรรทัด 9](../../../../../../frontend/src/components/layout/Sidebar.tsx#L9)

```tsx
const navCls = ({ isActive }: { isActive: boolean }) => 'nav-item' + (isActive ? ' active' : '')
```

### `Sidebar`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 12](../../../../../../frontend/src/components/layout/Sidebar.tsx#L12)

```tsx
export default function Sidebar({ currentRoute }: SidebarProps)
```

เมนูซ้าย: Home / UPS / Battery / Chiller / Electrical / งาน (Dashboard, Work Order, คำขอเลื่อน-ข้ามรอบ, รายงาน) / จัดการบัญชี / ตั้งค่า / My Request
