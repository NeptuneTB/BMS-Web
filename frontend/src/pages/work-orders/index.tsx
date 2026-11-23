/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   หน้ารายการงานซ่อม (Work Order) — ยังเป็นโครงว่าง
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app/router/routes.tsx
 * ── จบคู่มือไฟล์ ──
 */
/** Work Order: รายการ / กรองตามสถานะ / มอบหมาย */
export default function WorkOrders() {
  /** แจ้งซ่อม */
  function openCreate() {
    // TODO
  }

  /** รายละเอียด */
  function openDetail(id: string) {
    // TODO
  }

  void [openCreate, openDetail]
  return null
}
