# `frontend/src/pages/my-account/EditProfileForm.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/my-account/`](README.md) · ไฟล์จริง: [`frontend/src/pages/my-account/EditProfileForm.tsx`](../../../../../../frontend/src/pages/my-account/EditProfileForm.tsx) · 93 บรรทัด

## ไฟล์นี้ทำอะไร

ฟอร์มแก้โปรไฟล์และรูปโปรไฟล์

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/profile.api.ts`](../../api/profile.api.ts.md) — `updateProfile`, `uploadAvatar`
- [`frontend/src/components/ui/Avatar.tsx`](../../components/ui/Avatar.tsx.md) — `Avatar`
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md) — `Button`
- [`frontend/src/hooks/useAuth.ts`](../../hooks/useAuth.ts.md) — `useAuth`
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md) — `toast`
- [`frontend/src/utils/file.ts`](../../utils/file.ts.md) — `blobToDataUrl`, `downscaleImage`
- [`frontend/src/pages/my-account/AccountHead.tsx`](AccountHead.tsx.md) — `AccountHead`

**ใช้ไลบรารีภายนอก:** `react`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/my-account/index.tsx`](index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `EditProfileForm`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 15](../../../../../../frontend/src/pages/my-account/EditProfileForm.tsx#L15)

```tsx
export default function EditProfileForm({ onDone }: EditProfileFormProps)
```

ฟอร์ม Edit profile

#### `EditProfileForm › handleAvatarChange`

ฟังก์ชันย่อย · [บรรทัด 27](../../../../../../frontend/src/pages/my-account/EditProfileForm.tsx#L27)

```tsx
async function handleAvatarChange(file: File)
```

เปลี่ยนรูปโปรไฟล์ (ย่อรูปก่อน แล้วแสดงตัวอย่าง)

#### `EditProfileForm › handleSubmit`

ฟังก์ชันย่อย · [บรรทัด 37](../../../../../../frontend/src/pages/my-account/EditProfileForm.tsx#L37)

```tsx
async function handleSubmit()
```

บันทึก

#### `EditProfileForm › field`

ฟังก์ชันย่อย · [บรรทัด 51](../../../../../../frontend/src/pages/my-account/EditProfileForm.tsx#L51)

```tsx
const field = (label: string, key: keyof typeof f) => (
```
