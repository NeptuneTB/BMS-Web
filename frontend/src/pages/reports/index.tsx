/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   หน้ารายงานและ Export เป็นไฟล์ — ยังเป็นโครงว่าง
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app/router/routes.tsx
 * ── จบคู่มือไฟล์ ──
 */
/** รายงาน + Export PDF / Excel */
export default function Reports() {
  /** ดูรายงาน */
  function runReport(type: string) {
    // TODO
  }

  /** Export */
  function exportReport(type: string, format: string) {
    // TODO
  }

  void [runReport, exportReport]
  return null
}
