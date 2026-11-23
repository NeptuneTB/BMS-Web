/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ช่องอัปโหลดไฟล์ที่ตรวจชนิดและขนาดก่อนส่ง — ยังเป็นโครงว่าง
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
type FileUploaderProps = {
  accept?: string
  maxMb?: number
  onUploaded?: (id: string) => void
}

/** อัปโหลดไฟล์ (ตรวจชนิด/ขนาดก่อนส่ง) */
export default function FileUploader(_props: FileUploaderProps) {
  return null
}
