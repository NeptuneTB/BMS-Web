# `frontend/src/hooks/useAuth.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/hooks/`](README.md) · ไฟล์จริง: [`frontend/src/hooks/useAuth.ts`](../../../../../frontend/src/hooks/useAuth.ts)

## ไฟล์นี้ทำอะไร

ทางลัดให้หน้าไหนก็ได้ถามว่า "ตอนนี้ใครล็อกอินอยู่" และเรียก login / logout ได้ — หยิบของจากกล่องข้อมูลกลาง AuthContext

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/context/auth-context.ts`](../context/auth-context.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/ProtectedRoute.tsx`](../app/router/ProtectedRoute.tsx.md)
- [`frontend/src/components/detail/DetailPanel.tsx`](../components/detail/DetailPanel.tsx.md)
- [`frontend/src/components/layout/ProfileMenu.tsx`](../components/layout/ProfileMenu.tsx.md)
- [`frontend/src/hooks/usePermission.ts`](usePermission.ts.md)
- [`frontend/src/pages/login/index.tsx`](../pages/login/index.tsx.md)
- [`frontend/src/pages/manage/ManageAccountsPage.tsx`](../pages/manage/ManageAccountsPage.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/pages/my-account/EditProfileForm.tsx`](../pages/my-account/EditProfileForm.tsx.md)
- [`frontend/src/pages/my-account/index.tsx`](../pages/my-account/index.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { useContext } from 'react'
```

ดึง useContext — เครื่องมือหยิบของจากกล่องข้อมูลกลาง

**บรรทัด 2**

```ts
import { AuthContext } from '../context/auth-context'
```

ดึงกล่องข้อมูลกลางของการล็อกอิน

**บรรทัด 4**

```ts
/** ใช้ AuthContext */
```

คอมเมนต์

**บรรทัด 5**

```ts
export function useAuth() {
```

ประกาศฟังก์ชัน useAuth และส่งออก

**บรรทัด 6**

```ts
  const ctx = useContext(AuthContext)
```

หยิบของในกล่อง (ผู้ใช้, login, logout ฯลฯ)

**บรรทัด 7**

```ts
  if (!ctx) throw new Error('useAuth ต้องอยู่ภายใน <AuthProvider>')
```

ถ้าไม่มีของ แปลว่าเรียกใช้นอกบริเวณที่ AuthProvider ครอบไว้ — แจ้งข้อผิดพลาดให้คนเขียนโค้ดรู้ทันที

**บรรทัด 8**

```ts
  return ctx
```

ส่งของในกล่องกลับไปให้คนที่เรียก

**บรรทัด 9**

```ts
}
```

ปิดฟังก์ชัน
