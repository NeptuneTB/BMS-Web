/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   หน้าบันทึกผลตรวจ (ติ๊กผ่าน/ไม่ผ่าน แนบรูป แล้วส่งให้ Admin อนุมัติ) — ยังเป็นโครงว่าง
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
type InspectionRunProps = {
  occurrenceId: string
}

/** หน้าบันทึกผลตรวจ: checklist / pass-fail-N/A / finding / รูป */
export default function InspectionRun(_props: InspectionRunProps) {
  /** เริ่มตรวจ */
  function start() {
    // TODO
  }

  /** บันทึกร่าง */
  function saveDraft() {
    // TODO
  }

  /** ปิดรอบตรวจ */
  function complete() {
    // TODO
  }

  /** สร้าง Work Order จาก finding */
  function createWorkOrder(findingId: string) {
    // TODO
  }

  void [start, saveDraft, complete, createWorkOrder]
  return null
}
