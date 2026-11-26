# `frontend/src/components/layout/ProfileMenu.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/layout/`](README.md) · ไฟล์จริง: [`frontend/src/components/layout/ProfileMenu.tsx`](../../../../../../frontend/src/components/layout/ProfileMenu.tsx) · 49 บรรทัด

## ไฟล์นี้ทำอะไร

เมนูมุมบนขวา: ชื่อผู้ใช้, My Account, Logout

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/config/routes.ts`](../../config/routes.ts.md) — `ROUTES`
- [`frontend/src/hooks/useAuth.ts`](../../hooks/useAuth.ts.md) — `useAuth`
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md) — `fullName`, `roleLabel`
- [`frontend/src/components/ui/Avatar.tsx`](../ui/Avatar.tsx.md) — `Avatar`
- [`frontend/src/components/ui/MenuItem.tsx`](../ui/MenuItem.tsx.md) — `MenuItem`
- [`frontend/src/components/ui/PopupMenu.tsx`](../ui/PopupMenu.tsx.md) — `PopupMenu`

**ใช้ไลบรารีภายนอก:** `react`, `react-router-dom`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/layout/Topbar.tsx`](Topbar.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ProfileMenu`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 11](../../../../../../frontend/src/components/layout/ProfileMenu.tsx#L11)

```tsx
export default function ProfileMenu()
```

เมนูมุมบนขวา: My Account / Logout

#### `ProfileMenu › goMyAccount`

ฟังก์ชันย่อย · [บรรทัด 17](../../../../../../frontend/src/components/layout/ProfileMenu.tsx#L17)

```tsx
function goMyAccount()
```

ไปหน้า My Account

#### `ProfileMenu › handleLogout`

ฟังก์ชันย่อย · [บรรทัด 22](../../../../../../frontend/src/components/layout/ProfileMenu.tsx#L22)

```tsx
async function handleLogout()
```

ออกจากระบบ
