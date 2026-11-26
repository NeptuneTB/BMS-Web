# `frontend/src/pages/my-account/index.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/my-account/`](README.md) · ไฟล์จริง: [`frontend/src/pages/my-account/index.tsx`](../../../../../../frontend/src/pages/my-account/index.tsx) · 76 บรรทัด

## ไฟล์นี้ทำอะไร

หน้า My Account: ข้อมูลบัญชี + แก้โปรไฟล์ + เปลี่ยนรหัสผ่าน

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/components/ui/Avatar.tsx`](../../components/ui/Avatar.tsx.md) — `Avatar`
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md) — `Button`
- [`frontend/src/config/routes.ts`](../../config/routes.ts.md) — `ROUTES`
- [`frontend/src/hooks/useAuth.ts`](../../hooks/useAuth.ts.md) — `useAuth`
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md) — `roleLabel`
- [`frontend/src/pages/my-account/ChangePasswordForm.tsx`](ChangePasswordForm.tsx.md) — `ChangePasswordForm`
- [`frontend/src/pages/my-account/EditProfileForm.tsx`](EditProfileForm.tsx.md) — `EditProfileForm`
- [`frontend/src/pages/my-account/AccountHead.tsx`](AccountHead.tsx.md) — `AccountHead`

**ใช้ไลบรารีภายนอก:** `react-router-dom`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/routes.tsx`](../../app/router/routes.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `MyAccount`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 13](../../../../../../frontend/src/pages/my-account/index.tsx#L13)

```tsx
export default function MyAccount()
```

หน้า My Account: ข้อมูลบัญชี + Edit profile + Change password
 /account = ดูข้อมูล, /account/edit = แก้โปรไฟล์, /account/password = เปลี่ยนรหัสผ่าน

#### `MyAccount › back`

ฟังก์ชันย่อย · [บรรทัด 17](../../../../../../frontend/src/pages/my-account/index.tsx#L17)

```tsx
const back = () => navigate(ROUTES.myAccount)
```

#### `MyAccount › openEditProfile`

ฟังก์ชันย่อย · [บรรทัด 20](../../../../../../frontend/src/pages/my-account/index.tsx#L20)

```tsx
function openEditProfile()
```

เปิดฟอร์มแก้โปรไฟล์

#### `MyAccount › openChangePassword`

ฟังก์ชันย่อย · [บรรทัด 25](../../../../../../frontend/src/pages/my-account/index.tsx#L25)

```tsx
function openChangePassword()
```

เปิดฟอร์มเปลี่ยนรหัสผ่าน
