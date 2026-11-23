/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตารางขนาดใหญ่แบบแบ่งหน้า/เรียง/กรอง สำหรับหน้าตาม architecture — ยังเป็นโครงว่าง
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
type DataTableProps = {
  columns: unknown[]
  queryKey: unknown[]
}

/** ตารางมาตรฐาน: pagination / sort / filter ฝั่ง server */
export default function DataTable(_props: DataTableProps) {
  return null
}
