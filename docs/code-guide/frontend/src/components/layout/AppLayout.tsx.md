# `frontend/src/components/layout/AppLayout.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/layout/`](README.md) · ไฟล์จริง: [`frontend/src/components/layout/AppLayout.tsx`](../../../../../../frontend/src/components/layout/AppLayout.tsx) · 46 บรรทัด

## ไฟล์นี้ทำอะไร

โครงหน้าหลัก: เมนูซ้าย + แถบบน + พื้นที่แสดงหน้าที่เลือก

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/config/routes.ts`](../../config/routes.ts.md) — `ROUTES`
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md) — `catLabel`
- [`frontend/src/components/layout/Sidebar.tsx`](Sidebar.tsx.md) — `Sidebar`
- [`frontend/src/components/layout/Topbar.tsx`](Topbar.tsx.md) — `Topbar`

**ใช้ไลบรารีภายนอก:** `react`, `react-router-dom`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/routes.tsx`](../../app/router/routes.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `AppLayout`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 19](../../../../../../frontend/src/components/layout/AppLayout.tsx#L19)

```tsx
export default function AppLayout({ children }: AppLayoutProps)
```

โครงหน้า: Sidebar + Topbar + เนื้อหา (หน้าในเส้นทางย่อยแสดงที่ <Outlet />)
