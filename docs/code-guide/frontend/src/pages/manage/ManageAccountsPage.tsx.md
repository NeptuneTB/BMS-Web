# `frontend/src/pages/manage/ManageAccountsPage.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/manage/`](README.md) · ไฟล์จริง: [`frontend/src/pages/manage/ManageAccountsPage.tsx`](../../../../../../frontend/src/pages/manage/ManageAccountsPage.tsx) · 84 บรรทัด

## ไฟล์นี้ทำอะไร

หน้าจัดการบัญชีของแต่ละกลุ่ม: ตารางบัญชี + ปุ่มเพิ่ม + แผงแก้ไข

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/users.api.ts`](../../api/users.api.ts.md) — `listUsers`
- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md) — `queryKeys`
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md) — `Button`
- [`frontend/src/constants/manage.ts`](../../constants/manage.ts.md) — `MANAGE`, `ROLE_NAME`
- [`frontend/src/components/ui/ListTable.tsx`](../../components/ui/ListTable.tsx.md) — `ListTable`
- [`frontend/src/hooks/useAuth.ts`](../../hooks/useAuth.ts.md) — `useAuth`
- [`frontend/src/types/user.ts`](../../types/user.ts.md) — `ManageKind`
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md) — `fullName`
- [`frontend/src/pages/manage/AccountForm.tsx`](AccountForm.tsx.md) — `AccountForm`
- [`frontend/src/pages/manage/ManagePanel.tsx`](ManagePanel.tsx.md) — `ManagePanel`

**ใช้ไลบรารีภายนอก:** `react`, `@tanstack/react-query`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/manage-admin/index.tsx`](../manage-admin/index.tsx.md)
- [`frontend/src/pages/manage-tech/index.tsx`](../manage-tech/index.tsx.md)
- [`frontend/src/pages/manage-user/index.tsx`](../manage-user/index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ManageAccountsPage`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 21](../../../../../../frontend/src/pages/manage/ManageAccountsPage.tsx#L21)

```tsx
export default function ManageAccountsPage({ kind }: ManageAccountsPageProps)
```

จัดการบัญชีช่าง / ผู้ใช้ทั่วไป / Admin

#### `ManageAccountsPage › selectAccount`

ฟังก์ชันย่อย · [บรรทัด 32](../../../../../../frontend/src/pages/manage/ManageAccountsPage.tsx#L32)

```tsx
function selectAccount(id: string)
```

เปิดแผงจัดการบัญชี

#### `ManageAccountsPage › openAddAccount`

ฟังก์ชันย่อย · [บรรทัด 37](../../../../../../frontend/src/pages/manage/ManageAccountsPage.tsx#L37)

```tsx
function openAddAccount()
```

เพิ่มบัญชี
