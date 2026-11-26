# `frontend/src/api/profile.api.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/profile.api.ts`](../../../../../frontend/src/api/profile.api.ts) · 29 บรรทัด

## ไฟล์นี้ทำอะไร

เรียก API My Account: โปรไฟล์ แก้โปรไฟล์ รูปโปรไฟล์ เปลี่ยนรหัสผ่าน

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/user.ts`](../types/user.ts.md) — `User`
- [`frontend/src/config/env.ts`](../config/env.ts.md) — `env`
- [`frontend/src/api/mock.ts`](mock.ts.md) — `mock`
- [`frontend/src/api/client.ts`](client.ts.md) — `get`, `patch`, `post`, `upload`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/my-account/ChangePasswordForm.tsx`](../pages/my-account/ChangePasswordForm.tsx.md)
- [`frontend/src/pages/my-account/EditProfileForm.tsx`](../pages/my-account/EditProfileForm.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `getProfile`

ฟังก์ชัน · export · [บรรทัด 7](../../../../../frontend/src/api/profile.api.ts#L7)

```ts
export async function getProfile(): Promise<User | null>
```

โปรไฟล์ตัวเอง

### `updateProfile`

ฟังก์ชัน · export · [บรรทัด 13](../../../../../frontend/src/api/profile.api.ts#L13)

```ts
export async function updateProfile(data: Partial<Pick<User, 'firstName' | 'lastName' | 'empId' | 'jobTitle'>>): Promise<void>
```

Edit profile

### `uploadAvatar`

ฟังก์ชัน · export · [บรรทัด 19](../../../../../frontend/src/api/profile.api.ts#L19)

```ts
export async function uploadAvatar(file: Blob): Promise<void>
```

อัปโหลดรูปโปรไฟล์

### `changePassword`

ฟังก์ชัน · export · [บรรทัด 25](../../../../../frontend/src/api/profile.api.ts#L25)

```ts
export async function changePassword(oldPassword: string, newPassword: string): Promise<void>
```

Change password
