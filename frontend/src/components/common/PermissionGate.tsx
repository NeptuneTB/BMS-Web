/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   แสดงส่วนที่ครอบไว้เฉพาะเมื่อผู้ใช้มีสิทธิ์ — ยังเป็นโครงว่าง
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
type PermissionGateProps = {
  permission: string
  children?: React.ReactNode
}

/** แสดง children เมื่อมี permission */
export default function PermissionGate(_props: PermissionGateProps) {
  return null
}
