# `frontend/src/pages/manage/AccountForm.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/manage/`](README.md) · ไฟล์จริง: [`frontend/src/pages/manage/AccountForm.tsx`](../../../../../../frontend/src/pages/manage/AccountForm.tsx) · 110 บรรทัด

## ไฟล์นี้ทำอะไร

ฟอร์มเพิ่มบัญชี: ชื่อ รหัสพนักงาน ตำแหน่ง บริษัท username รหัสผ่าน บทบาท

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/users.api.ts`](../../api/users.api.ts.md) — `createUser`, `UserInput`
- [`frontend/src/components/detail/SlidePanel.tsx`](../../components/detail/SlidePanel.tsx.md) — `SlidePanel`
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md) — `Button`
- [`frontend/src/hooks/useClientConfig.ts`](../../hooks/useClientConfig.ts.md) — `useClientConfig`
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md) — `toast`
- [`frontend/src/constants/manage.ts`](../../constants/manage.ts.md) — `MANAGE`
- [`frontend/src/types/user.ts`](../../types/user.ts.md) — `ManageKind`, `Role`

**ใช้ไลบรารีภายนอก:** `react`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/manage/ManageAccountsPage.tsx`](ManageAccountsPage.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `empty`

ฟังก์ชัน · [บรรทัด 16](../../../../../../frontend/src/pages/manage/AccountForm.tsx#L16)

```tsx
const empty = () => ({
```

### `AccountForm`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 28](../../../../../../frontend/src/pages/manage/AccountForm.tsx#L28)

```tsx
export default function AccountForm({ kind, onDone, onClose }: AccountFormProps)
```

ฟอร์มเพิ่มบัญชี (ชื่อ, รหัสพนักงาน, ตำแหน่ง, บริษัท, Username, Password, บทบาท Admin / Super Admin)

#### `AccountForm › set`

ฟังก์ชันย่อย · [บรรทัด 31](../../../../../../frontend/src/pages/manage/AccountForm.tsx#L31)

```tsx
const set = (patch: Partial<ReturnType<typeof empty>>) => setF((p) => ({ ...p, ...patch }))
```

#### `AccountForm › handleSubmit`

ฟังก์ชันย่อย · [บรรทัด 34](../../../../../../frontend/src/pages/manage/AccountForm.tsx#L34)

```tsx
async function handleSubmit(e?: React.FormEvent)
```

บันทึก

#### `AccountForm › req`

ฟังก์ชันย่อย · [บรรทัด 59](../../../../../../frontend/src/pages/manage/AccountForm.tsx#L59)

```tsx
const req = (t: string) => (
```

#### `AccountForm › text`

ฟังก์ชันย่อย · [บรรทัด 64](../../../../../../frontend/src/pages/manage/AccountForm.tsx#L64)

```tsx
const text = (
```
