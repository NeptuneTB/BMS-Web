# `frontend/src/pages/my-account/ChangePasswordForm.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/my-account/`](README.md) · ไฟล์จริง: [`frontend/src/pages/my-account/ChangePasswordForm.tsx`](../../../../../../frontend/src/pages/my-account/ChangePasswordForm.tsx) · 63 บรรทัด

## ไฟล์นี้ทำอะไร

ฟอร์มเปลี่ยนรหัสผ่าน (รหัสเดิม / ใหม่ / ยืนยัน)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/profile.api.ts`](../../api/profile.api.ts.md) — `changePassword`
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md) — `Button`
- [`frontend/src/hooks/useClientConfig.ts`](../../hooks/useClientConfig.ts.md) — `useClientConfig`
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md) — `toast`
- [`frontend/src/pages/my-account/AccountHead.tsx`](AccountHead.tsx.md) — `AccountHead`

**ใช้ไลบรารีภายนอก:** `react`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/my-account/index.tsx`](index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ChangePasswordForm`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 13](../../../../../../frontend/src/pages/my-account/ChangePasswordForm.tsx#L13)

```tsx
export default function ChangePasswordForm({ onDone }: ChangePasswordFormProps)
```

ฟอร์ม Change password

#### `ChangePasswordForm › handleSubmit`

ฟังก์ชันย่อย · [บรรทัด 21](../../../../../../frontend/src/pages/my-account/ChangePasswordForm.tsx#L21)

```tsx
async function handleSubmit()
```

บันทึก

#### `ChangePasswordForm › pw`

ฟังก์ชันย่อย · [บรรทัด 36](../../../../../../frontend/src/pages/my-account/ChangePasswordForm.tsx#L36)

```tsx
const pw = (label: string, value: string, set: (v: string) => void, auto: string) => (
```
