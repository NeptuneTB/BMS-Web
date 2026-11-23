/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ที่เก็บไฟล์แบบโฟลเดอร์บนเครื่อง/NAS — ยังเป็น TODO
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - integrations/file-storage/file-storage.interface.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - integrations/file-storage/file-storage.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable } from '@nestjs/common';
import type { DeleteObjectInput, GetObjectInput, PutObjectInput } from './file-storage.interface.ts';

/** เก็บไฟล์บน NAS/NFS ผ่าน path (กัน path traversal) */
@Injectable()
export class NfsStorageService {
  /** เขียนไฟล์ */
  async putObject(input: PutObjectInput) {
    // TODO
  }

  /** อ่านไฟล์เป็น stream */
  async getObject(input: GetObjectInput) {
    // TODO
  }

  /** ลบไฟล์ */
  async deleteObject(input: DeleteObjectInput) {
    // TODO
  }

  /** มีไฟล์อยู่หรือไม่ */
  async exists(input: GetObjectInput) {
    // TODO
  }

  /** แปลง key เป็น path จริงและกัน ../ */
  resolveSafePath(key: string) {
    // TODO
  }
}
