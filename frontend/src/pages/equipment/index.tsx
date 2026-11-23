/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   หน้าทะเบียนอุปกรณ์ทั้งหมด — ยังเป็นโครงว่าง
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app/router/routes.tsx
 * ── จบคู่มือไฟล์ ──
 */
/** ทะเบียนอุปกรณ์ทั้งหมด (ค้นหา / กรอง / import) */
export default function EquipmentList() {
  /** เพิ่มอุปกรณ์ */
  function openCreate() {
    // TODO
  }

  /** รายละเอียด */
  function openDetail(id: string) {
    // TODO
  }

  /** Import จาก Excel */
  function openImport() {
    // TODO
  }

  void [openCreate, openDetail, openImport]
  return null
}
