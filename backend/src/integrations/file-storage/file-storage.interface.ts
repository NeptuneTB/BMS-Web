/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ข้อตกลงกลางของที่เก็บไฟล์ (บันทึก / อ่าน / ลบ / ขอลิงก์) —
 *   ทำให้เปลี่ยนผู้ให้บริการที่เก็บไฟล์ได้โดยไม่ต้องแก้ส่วนอื่น
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - integrations/file-storage/nfs-storage.service.ts
 *   - integrations/file-storage/s3-storage.service.ts
 * ── จบคู่มือไฟล์ ──
 */
import type { Readable } from 'node:stream';

export interface PutObjectInput {
  key: string;
  body: Buffer | Readable;
  contentType: string;
}
export interface GetObjectInput {
  key: string;
}
export interface DeleteObjectInput {
  key: string;
}
export interface StoredObject {
  key: string;
  size: number;
  checksumSha256?: string;
}

/** ไม่ผูก Business Logic กับ NAS / NFS / S3 โดยตรง */
export interface FileStorageService {
  putObject(input: PutObjectInput): Promise<StoredObject>;
  getObject(input: GetObjectInput): Promise<Readable>;
  deleteObject(input: DeleteObjectInput): Promise<void>;
  exists(input: GetObjectInput): Promise<boolean>;
}

export const FILE_STORAGE = Symbol('FILE_STORAGE');
