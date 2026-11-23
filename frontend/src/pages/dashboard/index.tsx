/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   หน้า Dashboard (สรุปตัวเลขและกราฟ) — ยังเป็นโครงว่าง
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app/router/routes.tsx
 * ── จบคู่มือไฟล์ ──
 */
/** Dashboard: สรุปอุปกรณ์ / ครบกำหนด / เกินกำหนด / งานซ่อมค้าง + กราฟ */
export default function Dashboard() {
  /** โหลดตัวเลขสรุป */
  function loadSummary() {
    // TODO
  }

  /** โหลดกราฟ */
  function loadCharts() {
    // TODO
  }

  void [loadSummary, loadCharts]
  return null
}
