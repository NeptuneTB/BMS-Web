/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ยามเฝ้าหน้า: ถ้ายังไม่ล็อกอินหรือไม่มีสิทธิ์ จะพาไปหน้า Login แทน (เป็นแค่การซ่อนเพื่อความสะดวก
 *   backend ต้องตรวจสิทธิ์ซ้ำเสมอ)
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - config/env.ts
 *   - config/routes.ts
 *   - hooks/useAuth.ts
 *   - hooks/usePermission.ts
 *   - hooks/useToast.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app/router/routes.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { env } from '../../config/env'
import { ROUTES } from '../../config/routes'
import { useAuth } from '../../hooks/useAuth'
import { usePermission, type PermissionKey } from '../../hooks/usePermission'
import { toast } from '../../hooks/useToast'

type ProtectedRouteProps = {
  permission?: PermissionKey
  children?: React.ReactNode
}

/** กันหน้าที่ต้องล็อกอิน / ต้องมี permission (ซ่อนเพื่อ UX เท่านั้น backend ตรวจซ้ำ) */
export default function ProtectedRoute({ permission, children }: ProtectedRouteProps) {
  const { user, ready } = useAuth()
  const perm = usePermission()
  const loggedOut = env.authEnabled && ready && !user
  const denied = !loggedOut && ready && !!permission && !perm[permission]()

  useEffect(() => {
    if (denied) toast('คุณไม่มีสิทธิ์เข้าหน้านี้', 'err')
  }, [denied])

  if (env.authEnabled && !ready) return null
  if (loggedOut) return <Navigate to={ROUTES.login} replace />
  if (denied) return <Navigate to={ROUTES.home} replace />
  return children
}
