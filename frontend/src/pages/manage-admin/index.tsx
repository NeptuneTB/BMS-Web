/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   หน้าจัดการบัญชีกลุ่ม Admin (Super Admin + Admin) — เรียก ManageAccountsPage
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - pages/manage/ManageAccountsPage.tsx
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app/router/routes.tsx
 * ── จบคู่มือไฟล์ ──
 */
import ManageAccountsPage from '../manage/ManageAccountsPage'

/** หน้าจัดการบัญชี (admin) */
export default function ManageAdmin() {
  return <ManageAccountsPage kind="admin" />
}
