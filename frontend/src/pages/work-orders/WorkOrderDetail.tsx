/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   หน้ารายละเอียดงานซ่อม (เปลี่ยนสถานะ มอบหมาย ขอปิดงาน) — ยังเป็นโครงว่าง
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
type WorkOrderDetailProps = {
  workOrderId: string
}

/** รายละเอียด Work Order: tasks / notes / ไฟล์ / เปลี่ยนสถานะ */
export default function WorkOrderDetail(_props: WorkOrderDetailProps) {
  /** เปลี่ยนสถานะ */
  function changeStatus(to: string) {
    // TODO
  }

  /** มอบหมาย */
  function assign(userId: string) {
    // TODO
  }

  /** บันทึกการซ่อม */
  function addNote(note: string) {
    // TODO
  }

  /** ตรวจรับและปิดงาน */
  function verifyAndClose() {
    // TODO
  }

  void [changeStatus, assign, addNote, verifyAndClose]
  return null
}
