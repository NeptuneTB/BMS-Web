/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   หัวหน้าเพจ (ชื่อหน้า + ปุ่ม) สำหรับหน้าตาม architecture — ยังเป็นโครงว่าง
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
type PageHeaderProps = {
  title: string
  actions?: React.ReactNode
}

/** หัวหน้าเพจ + breadcrumb + actions */
export default function PageHeader(_props: PageHeaderProps) {
  return null
}
