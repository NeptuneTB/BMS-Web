import { createHash, randomUUID } from 'node:crypto';

/** สร้าง storage key ฝั่ง server (ไม่ใช้ชื่อไฟล์ผู้ใช้เป็น path) เช่น requests/<id>/<uuid>.pdf */
export function buildStorageKey(domain: string, ownerId: string, ext: string) {
  const safeExt = /^[a-z0-9]{1,8}$/.test(ext) ? `.${ext}` : '';
  return `${domain}/${ownerId}/${randomUUID()}${safeExt}`;
}

/** คำนวณ checksum SHA-256 (hex) */
export function sha256(buffer: Buffer) {
  return createHash('sha256').update(buffer).digest('hex');
}
