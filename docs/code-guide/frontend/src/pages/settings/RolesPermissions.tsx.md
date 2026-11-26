# `frontend/src/pages/settings/RolesPermissions.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/settings/`](README.md) · ไฟล์จริง: [`frontend/src/pages/settings/RolesPermissions.tsx`](../../../../../../frontend/src/pages/settings/RolesPermissions.tsx) · 112 บรรทัด

## ไฟล์นี้ทำอะไร

Settings > สิทธิ์ตามบทบาท (Super Admin): ติ๊กสิทธิ์ของแต่ละบทบาทแล้วบันทึก (สิทธิ์ที่ล็อกไว้เปลี่ยนไม่ได้)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md) — `queryKeys`
- [`frontend/src/api/settings.api.ts`](../../api/settings.api.ts.md) — `getRolePermissions`, `setRolePermissions`
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md) — `Button`
- [`frontend/src/constants/manage.ts`](../../constants/manage.ts.md) — `ROLE_NAME`
- [`frontend/src/hooks/useAuth.ts`](../../hooks/useAuth.ts.md) — `useAuth`
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md) — `toast`
- [`frontend/src/types/permission.ts`](../../types/permission.ts.md) — `Permission`
- [`frontend/src/types/user.ts`](../../types/user.ts.md) — `Role`

**ใช้ไลบรารีภายนอก:** `react`, `@tanstack/react-query`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/settings/index.tsx`](index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `RolesPermissions`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 13](../../../../../../frontend/src/pages/settings/RolesPermissions.tsx#L13)

```tsx
export default function RolesPermissions()
```

Settings > สิทธิ์ตามบทบาท (Super Admin) — ติ๊กแล้วกดบันทึกทีละบทบาท, สิทธิ์ที่ล็อกเปลี่ยนไม่ได้

#### `RolesPermissions › current`

ฟังก์ชันย่อย · [บรรทัด 23](../../../../../../frontend/src/pages/settings/RolesPermissions.tsx#L23)

```tsx
const current = (role: Role) => draft[role] ?? new Set(data.roles.find((r) => r.role === role)?.permissions ?? [])
```

#### `RolesPermissions › toggle`

ฟังก์ชันย่อย · [บรรทัด 24](../../../../../../frontend/src/pages/settings/RolesPermissions.tsx#L24)

```tsx
const toggle = (role: Role, p: Permission, on: boolean) => {
```

#### `RolesPermissions › save`

ฟังก์ชันย่อย · [บรรทัด 36](../../../../../../frontend/src/pages/settings/RolesPermissions.tsx#L36)

```tsx
async function save()
```
