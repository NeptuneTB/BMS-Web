/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   นิยามข้อมูลบัญชีผู้ใช้ (ชื่อ, username, บทบาท ฯลฯ) และบทบาท 4 แบบ: SUPER_ADMIN / ADMIN / TECHNICIAN
 *   / VIEWER
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - api/auth.api.ts
 *   - api/profile.api.ts
 *   - api/users.api.ts
 *   - constants/manage.ts
 *   - context/AuthContext.tsx
 *   - context/auth-context.ts
 *   - hooks/usePermission.ts
 *   - mocks/handlers.ts
 *   - mocks/seed.ts
 *   - pages/manage/AccountForm.tsx
 *   - pages/manage/ManageAccountsPage.tsx
 *   - pages/manage/ManagePanel.tsx
 *   - …และอีก 1 ไฟล์ (ดู docs/code-guide/file-map.md)
 * ── จบคู่มือไฟล์ ──
 */
/** บทบาทผู้ใช้ (ตรงกับ enum Role ของ backend — ADR-0002) */
export type Role = 'SUPER_ADMIN' | 'ADMIN' | 'TECHNICIAN' | 'VIEWER'

/** กลุ่มบัญชีในหน้าจัดการบัญชี: admin = Super Admin + Admin */
export type ManageKind = 'admin' | 'technician' | 'viewer'

/** บัญชีผู้ใช้ */
export interface User {
  id: string
  username: string
  role: Role
  firstName: string
  lastName: string
  empId: string
  jobTitle: string
  company: string
  avatar: string
  active: boolean
}
