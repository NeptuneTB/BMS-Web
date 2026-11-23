/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   หน้าแก้หัวข้อใน Checklist — ยังเป็นโครงว่าง
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
type TemplateEditorProps = {
  templateId: string
}

/** แก้หัวข้อ checklist (ลาก-เรียง / ชนิดคำตอบ) */
export default function TemplateEditor(_props: TemplateEditorProps) {
  /** เพิ่มหัวข้อ */
  function addItem() {
    // TODO
  }

  /** ลบหัวข้อ */
  function removeItem(itemId: string) {
    // TODO
  }

  /** เรียงลำดับ */
  function reorder(from: number, to: number) {
    // TODO
  }

  void [addItem, removeItem, reorder]
  return null
}
