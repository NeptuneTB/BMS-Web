# `frontend/src/components/layout/Topbar.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/layout/`](README.md) · ไฟล์จริง: [`frontend/src/components/layout/Topbar.tsx`](../../../../../../frontend/src/components/layout/Topbar.tsx) · 22 บรรทัด

## ไฟล์นี้ทำอะไร

แถบบน: ปุ่มเปิดเมนู (มือถือ), กระดิ่ง, เมนูโปรไฟล์

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/components/ui/Icon.tsx`](../ui/Icon.tsx.md) — `Icon`
- [`frontend/src/components/layout/NotificationBell.tsx`](NotificationBell.tsx.md) — `NotificationBell`
- [`frontend/src/components/layout/ProfileMenu.tsx`](ProfileMenu.tsx.md) — `ProfileMenu`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/layout/AppLayout.tsx`](AppLayout.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `Topbar`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 10](../../../../../../frontend/src/components/layout/Topbar.tsx#L10)

```tsx
export default function Topbar({ onMenu }: TopbarProps)
```

แถบบน: ปุ่มเมนู (มือถือ) + กระดิ่ง + Profile — ไอคอนสีขาวทุกหน้า
