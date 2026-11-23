/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวช่วยเรื่องรหัสผ่าน: แปลงรหัสผ่านเป็น hash (bcrypt) ก่อนเก็บ และตรวจรหัสผ่านตอนล็อกอิน —
 *   ระบบไม่เก็บรหัสผ่านจริง
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
import bycrpt from 'bcrypt';

/** แฮชรหัสผ่านก่อนเก็บ */
export async function hashPassword(plain: string) {
  const saltRounds = 10;
  const hash = await bycrpt.hash(plain, saltRounds);
  return hash;
}

/** เทียบรหัสผ่านกับค่าแฮช */
export async function verifyPassword(plain: string, hash: string) {
  const isMatch = await bycrpt.compare(plain, hash);
  return isMatch;
}
