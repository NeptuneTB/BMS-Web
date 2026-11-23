/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวส่งคำขอไปหา backend กลาง — ทุกไฟล์ใน api/ จะส่งผ่านตัวนี้ (ใส่ที่อยู่ /api/v1 และแปลง error
 *   ให้อ่านง่าย) ตอนนี้ยังใช้ข้อมูลจำลองแทน
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - config/env.ts
 * ── จบคู่มือไฟล์ ──
 */
import { env } from '../config/env'

void env

/** เรียก API (แนบ token อัตโนมัติ) */
export function request(method: string, path: string, body?: unknown) {
  // TODO
}

/** GET */
export function get(path: string) {
  // TODO
}

/** POST */
export function post(path: string, body?: unknown) {
  // TODO
}

/** PATCH */
export function patch(path: string, body?: unknown) {
  // TODO
}

/** DELETE */
export function del(path: string) {
  // TODO
}

/** อัปโหลดไฟล์ (multipart) */
export function upload(path: string, file: File) {
  // TODO
}

/** ดาวน์โหลดไฟล์เป็น Blob */
export function download(path: string) {
  // TODO
}

/** อ่าน token ที่เก็บไว้ */
export function getToken() {
  // TODO
}

/** เก็บ / ลบ token */
export function setToken(token: string | null) {
  // TODO
}
