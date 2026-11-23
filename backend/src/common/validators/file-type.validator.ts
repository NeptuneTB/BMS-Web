/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตรวจว่าไฟล์เป็นชนิดที่อนุญาตจริง (ดูจากเนื้อไฟล์ ไม่ใช่แค่นามสกุล)
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
/** นามสกุลอยู่ใน allowlist (JPG/PNG/WEBP/PDF/DOCX/XLSX/CSV) */
export function isAllowedExtension(fileName: string) {
  // TODO
}

/** MIME อยู่ใน allowlist */
export function isAllowedMime(mime: string) {
  // TODO
}

/** ตรวจ magic bytes ตรงกับชนิดไฟล์ */
export function matchesFileSignature(buffer: Buffer, mime: string) {
  // TODO
}
