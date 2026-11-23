/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   สร้างชื่อเก็บไฟล์ (storage key) ที่ไม่ซ้ำกัน
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
/** สร้าง storage key ฝั่ง server (ไม่ใช้ชื่อไฟล์ผู้ใช้เป็น path) */
export function buildStorageKey(domain: string, ownerId: string, originalName: string) {
  // TODO
}

/** คำนวณ checksum */
export function sha256(buffer: Buffer) {
  // TODO
}
