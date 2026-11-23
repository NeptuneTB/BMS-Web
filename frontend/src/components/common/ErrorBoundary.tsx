/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวกันหน้าเว็บพังทั้งหน้าเมื่อเกิด error ในส่วนใดส่วนหนึ่ง — ยังเป็นโครงว่าง
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
type ErrorBoundaryProps = {
  children?: React.ReactNode
}

/** จับ error ในหน้า */
export default function ErrorBoundary(_props: ErrorBoundaryProps) {
  return null
}
