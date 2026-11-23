/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   หน้ารวมแจ้งเตือนทั้งหมด — ยังเป็นโครงว่าง (ตอนนี้ดูผ่านกระดิ่งด้านบน)
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app/router/routes.tsx
 * ── จบคู่มือไฟล์ ──
 */
/** ศูนย์แจ้งเตือน (in-app) */
export default function Notifications() {
  /** อ่านแล้ว */
  function markRead(id: string) {
    // TODO
  }

  /** อ่านทั้งหมด */
  function markAllRead() {
    // TODO
  }

  void [markRead, markAllRead]
  return null
}
