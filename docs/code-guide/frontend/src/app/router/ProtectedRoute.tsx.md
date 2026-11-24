# `frontend/src/app/router/ProtectedRoute.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/app/router/`](README.md) · ไฟล์จริง: [`frontend/src/app/router/ProtectedRoute.tsx`](../../../../../../frontend/src/app/router/ProtectedRoute.tsx)

## ไฟล์นี้ทำอะไร

"ยามเฝ้าหน้า" — ครอบหน้าที่ต้องล็อกอินหรือต้องมีสิทธิ์ ถ้าไม่ผ่านจะพาไปหน้าอื่น
เป็นแค่การซ่อนเพื่อความสะดวก ผู้ใช้ที่ตั้งใจหลบยังเรียก API ได้ backend จึงต้องตรวจสิทธิ์ซ้ำเสมอ

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/config/env.ts`](../../config/env.ts.md)
- [`frontend/src/config/routes.ts`](../../config/routes.ts.md)
- [`frontend/src/hooks/useAuth.ts`](../../hooks/useAuth.ts.md)
- [`frontend/src/hooks/usePermission.ts`](../../hooks/usePermission.ts.md)
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/routes.tsx`](routes.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { useEffect } from 'react'
```

ดึง useEffect — ใช้สั่ง "ทำสิ่งนี้หลังวาดหน้าเสร็จ"

**บรรทัด 2**

```tsx
import { Navigate } from 'react-router-dom'
```

ดึง Navigate — ใช้พาไปหน้าอื่น

**บรรทัด 3**

```tsx
import { env } from '../../config/env'
```

ดึงค่าตั้ง (เพื่อดูว่าเปิดการบังคับล็อกอินไหม)

**บรรทัด 4**

```tsx
import { ROUTES } from '../../config/routes'
```

ดึงรายชื่อที่อยู่ของหน้า

**บรรทัด 5**

```tsx
import { useAuth } from '../../hooks/useAuth'
```

ดึงทางลัดถามว่าใครล็อกอินอยู่

**บรรทัด 6**

```tsx
import { usePermission, type PermissionKey } from '../../hooks/usePermission'
```

ดึงตารางสิทธิ์ และชนิดข้อมูล "ชื่อสิทธิ์" (canEdit, canManageStaff ฯลฯ)

**บรรทัด 7**

```tsx
import { toast } from '../../hooks/useToast'
```

ดึงฟังก์ชันแสดงข้อความแจ้งเตือนชั่วคราว

**บรรทัด 9–12**

```tsx
type ProtectedRouteProps = {
  permission?: PermissionKey
  children?: React.ReactNode
}
```

บอกว่ายามรับค่าอะไรได้บ้าง: permission (ชื่อสิทธิ์ที่ต้องมี — ไม่ใส่ก็ได้) และ children (หน้าที่ถูกครอบไว้)

**บรรทัด 14**

```tsx
/** กันหน้าที่ต้องล็อกอิน / ต้องมี permission (ซ่อนเพื่อ UX เท่านั้น backend ตรวจซ้ำ) */
```

คอมเมนต์อธิบาย

**บรรทัด 15**

```tsx
export default function ProtectedRoute({ permission, children }: ProtectedRouteProps) {
```

ประกาศชิ้นส่วน ProtectedRoute รับ permission และ children

**บรรทัด 16**

```tsx
  const { user, ready } = useAuth()
```

ถามว่าใครล็อกอินอยู่ (user) และตรวจสถานะเสร็จแล้วหรือยัง (ready)

**บรรทัด 17**

```tsx
  const perm = usePermission()
```

หยิบตารางสิทธิ์มาใช้

**บรรทัด 18**

```tsx
  const loggedOut = env.authEnabled && ready && !user
```

loggedOut = "ต้องพาไปหน้า Login" — จริงเมื่อเปิดบังคับล็อกอิน และตรวจเสร็จแล้ว และไม่มีผู้ใช้ล็อกอิน

**บรรทัด 19**

```tsx
  const denied = !loggedOut && ready && !!permission && !perm[permission]()
```

denied = "ไม่มีสิทธิ์" — จริงเมื่อล็อกอินอยู่ ตรวจเสร็จแล้ว หน้านี้ระบุสิทธิ์ไว้ และผู้ใช้ไม่มีสิทธิ์นั้น

**บรรทัด 21–23**

```tsx
  useEffect(() => {
    if (denied) toast('คุณไม่มีสิทธิ์เข้าหน้านี้', 'err')
  }, [denied])
```

หลังวาดหน้า ถ้าไม่มีสิทธิ์ ให้แสดงข้อความสีแดง "คุณไม่มีสิทธิ์เข้าหน้านี้" (ทำใหม่ทุกครั้งที่ค่า denied เปลี่ยน)

**บรรทัด 25**

```tsx
  if (env.authEnabled && !ready) return null
```

ถ้าบังคับล็อกอินแต่ยังตรวจไม่เสร็จ ให้แสดงหน้าว่างไปก่อน (กันหน้ากระพริบ)

**บรรทัด 26**

```tsx
  if (loggedOut) return <Navigate to={ROUTES.login} replace />
```

ถ้าต้องล็อกอิน พาไปหน้า Login

**บรรทัด 27**

```tsx
  if (denied) return <Navigate to={ROUTES.home} replace />
```

ถ้าไม่มีสิทธิ์ พากลับหน้าแรก

**บรรทัด 28**

```tsx
  return children
```

ผ่านทุกด่าน แสดงหน้าที่ครอบไว้ตามปกติ

**บรรทัด 29**

```tsx
}
```

ปิดชิ้นส่วน
