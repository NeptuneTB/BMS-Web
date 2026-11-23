/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ทางลัดให้หน้าไหนก็ได้ถามว่า 'ตอนนี้ใครล็อกอินอยู่' และเรียก login / logout ได้
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - context/auth-context.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app/router/ProtectedRoute.tsx
 *   - components/detail/DetailPanel.tsx
 *   - components/layout/ProfileMenu.tsx
 *   - hooks/usePermission.ts
 *   - pages/login/index.tsx
 *   - pages/manage/ManageAccountsPage.tsx
 *   - pages/manage/ManagePanel.tsx
 *   - pages/my-account/EditProfileForm.tsx
 *   - pages/my-account/index.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useContext } from 'react'
import { AuthContext } from '../context/auth-context'

/** ใช้ AuthContext */
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth ต้องอยู่ภายใน <AuthProvider>')
  return ctx
}
