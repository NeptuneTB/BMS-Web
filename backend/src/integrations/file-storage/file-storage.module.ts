/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประกอบโมดูลที่เก็บไฟล์ และเลือกว่าจะใช้ที่เก็บแบบไหนตามค่าตั้ง
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - integrations/file-storage/nfs-storage.service.ts
 *   - integrations/file-storage/s3-storage.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app.module.ts
 *   - worker/worker.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Global, Module } from '@nestjs/common';
import { NfsStorageService } from './nfs-storage.service.ts';
import { S3StorageService } from './s3-storage.service.ts';

/** TODO: provide FILE_STORAGE ตาม storageConfig.provider */
@Global()
@Module({
  providers: [NfsStorageService, S3StorageService],
  exports: [NfsStorageService, S3StorageService],
})
export class FileStorageModule {}
