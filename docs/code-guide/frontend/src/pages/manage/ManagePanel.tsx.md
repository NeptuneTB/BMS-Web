# `frontend/src/pages/manage/ManagePanel.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/manage/`](README.md) · ไฟล์จริง: [`frontend/src/pages/manage/ManagePanel.tsx`](../../../../../../frontend/src/pages/manage/ManagePanel.tsx) · 261 บรรทัด

## ไฟล์นี้ทำอะไร

แผงจัดการบัญชี: แก้ไข ระงับ / เปิดใช้ รีเซ็ตรหัสผ่าน ลบ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/users.api.ts`](../../api/users.api.ts.md) — `activateUser`, `deleteUser`, `getUser`, `resetPassword`, `suspendUser`, `updateUser`
- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md) — `queryKeys`
- [`frontend/src/components/common/EmptyState.tsx`](../../components/common/EmptyState.tsx.md) — `EmptyState`
- [`frontend/src/components/detail/KvRow.tsx`](../../components/detail/KvRow.tsx.md) — `KvRow`
- [`frontend/src/components/detail/SectionHeader.tsx`](../../components/detail/SectionHeader.tsx.md) — `SectionHeader`
- [`frontend/src/components/detail/SlidePanel.tsx`](../../components/detail/SlidePanel.tsx.md) — `SlidePanel`
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md) — `Button`
- [`frontend/src/components/ui/ConfirmDialog.tsx`](../../components/ui/ConfirmDialog.tsx.md) — `ConfirmDialog`
- [`frontend/src/components/ui/Icon.tsx`](../../components/ui/Icon.tsx.md) — `Icon`
- [`frontend/src/components/ui/MenuItem.tsx`](../../components/ui/MenuItem.tsx.md) — `MenuItem`
- [`frontend/src/components/ui/Modal.tsx`](../../components/ui/Modal.tsx.md) — `Modal`
- [`frontend/src/components/ui/PopupMenu.tsx`](../../components/ui/PopupMenu.tsx.md) — `PopupMenu`
- [`frontend/src/constants/manage.ts`](../../constants/manage.ts.md) — `isAdminRole`, `MANAGE`, `ROLE_NAME`
- [`frontend/src/hooks/useAuth.ts`](../../hooks/useAuth.ts.md) — `useAuth`
- [`frontend/src/hooks/useClientConfig.ts`](../../hooks/useClientConfig.ts.md) — `useClientConfig`
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md) — `toast`
- [`frontend/src/types/user.ts`](../../types/user.ts.md) — `ManageKind`, `Role`, `User`
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md) — `fullName`

**ใช้ไลบรารีภายนอก:** `react`, `@tanstack/react-query`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/manage/ManageAccountsPage.tsx`](ManageAccountsPage.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ManagePanel`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 32](../../../../../../frontend/src/pages/manage/ManagePanel.tsx#L32)

```tsx
export default function ManagePanel({ kind, accountId, onClose }: ManagePanelProps)
```

แผงจัดการบัญชี: แก้ไข / ระงับ / รีเซ็ตรหัสผ่าน / ลบ

#### `ManagePanel › reload`

ฟังก์ชันย่อย · [บรรทัด 48](../../../../../../frontend/src/pages/manage/ManagePanel.tsx#L48)

```tsx
const reload = () => qc.invalidateQueries({ queryKey: queryKeys.users })
```

#### `ManagePanel › run`

ฟังก์ชันย่อย · [บรรทัด 51](../../../../../../frontend/src/pages/manage/ManagePanel.tsx#L51)

```tsx
async function run(fn: () => Promise<void>)
```

เรียก API แล้วแจ้ง error เป็น toast

#### `ManagePanel › handleSave`

ฟังก์ชันย่อย · [บรรทัด 60](../../../../../../frontend/src/pages/manage/ManagePanel.tsx#L60)

```tsx
async function handleSave(patch: Partial<User>, done: () => void)
```

บันทึกการแก้ไข

#### `ManagePanel › handleToggleActive`

ฟังก์ชันย่อย · [บรรทัด 70](../../../../../../frontend/src/pages/manage/ManagePanel.tsx#L70)

```tsx
async function handleToggleActive()
```

ระงับ / เปิดใช้งาน

#### `ManagePanel › handleResetPassword`

ฟังก์ชันย่อย · [บรรทัด 81](../../../../../../frontend/src/pages/manage/ManagePanel.tsx#L81)

```tsx
async function handleResetPassword()
```

รีเซ็ตรหัสผ่าน

#### `ManagePanel › handleDelete`

ฟังก์ชันย่อย · [บรรทัด 92](../../../../../../frontend/src/pages/manage/ManagePanel.tsx#L92)

```tsx
async function handleDelete()
```

ลบบัญชี

#### `ManagePanel › input`

ฟังก์ชันย่อย · [บรรทัด 103](../../../../../../frontend/src/pages/manage/ManagePanel.tsx#L103)

```tsx
const input = <T extends object>(draft: T, setDraft: (v: T) => void, key: keyof T) => (
```
