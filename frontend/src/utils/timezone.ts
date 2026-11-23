/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   แปลงเวลาจากฐานข้อมูล (เก็บเป็นเวลาสากล UTC) เป็นเวลาไทยก่อนแสดงผล
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
/** แปลงเวลา UTC จาก API เป็น Asia/Bangkok สำหรับแสดงผล */
export function toLocal(isoUtc: string) {
  // TODO
}

/** แปลงเวลาที่ผู้ใช้เลือกเป็น UTC ISO ก่อนส่ง */
export function toUtcIso(local: Date) {
  // TODO
}

/** แสดงวันเวลาแบบไทย */
export function formatThaiDateTime(isoUtc: string) {
  // TODO
}
