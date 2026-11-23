/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ฟอร์มแผนบำรุงรักษา (อุปกรณ์ แม่แบบ รอบตรวจ ผู้รับผิดชอบ) — ยังเป็นโครงว่าง
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
type PlanFormProps = {
  planId?: string
  onDone: () => void
}

/** ฟอร์มแผน: อุปกรณ์ / template / รอบ / ผู้รับผิดชอบ */
export default function PlanForm(_props: PlanFormProps) {
  /** บันทึก */
  function handleSubmit() {
    // TODO
  }

  void [handleSubmit]
  return null
}
