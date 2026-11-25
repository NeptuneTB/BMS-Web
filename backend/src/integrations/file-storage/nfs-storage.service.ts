import { Injectable } from '@nestjs/common';
import { createReadStream } from 'node:fs';
import { access, mkdir, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { Readable } from 'node:stream';
import { storageConfig } from '../../config/storage.config.ts';
import type {
  DeleteObjectInput,
  FileStorageService,
  GetObjectInput,
  PutObjectInput,
  StoredObject,
} from './file-storage.interface.ts';
import { sha256 } from './storage-key.util.ts';

/** เก็บไฟล์บน NAS ที่ mount เข้า Server ผ่าน NFS (ADR-0004) — FILE_STORAGE_ROOT = จุด mount */
@Injectable()
export class NfsStorageService implements FileStorageService {
  private readonly root = path.resolve(storageConfig.root);

  /** เขียนไฟล์ (เขียนไฟล์ชั่วคราวก่อนแล้วเปลี่ยนชื่อ — ไม่มีไฟล์ครึ่ง ๆ ถ้าเขียนพลาด) */
  async putObject(input: PutObjectInput): Promise<StoredObject> {
    if (!Buffer.isBuffer(input.body))
      throw new Error('NfsStorageService รองรับเฉพาะ Buffer');
    const target = this.resolveSafePath(input.key);
    await mkdir(path.dirname(target), { recursive: true });
    const tmp = `${target}.uploading`;
    await writeFile(tmp, input.body, { flag: 'wx', mode: 0o640 });
    await rename(tmp, target);
    return {
      key: input.key,
      size: input.body.length,
      checksumSha256: sha256(input.body),
    };
  }

  /** อ่านไฟล์เป็น stream */
  async getObject(input: GetObjectInput): Promise<Readable> {
    const p = this.resolveSafePath(input.key);
    await access(p);
    return createReadStream(p);
  }

  /** ลบไฟล์ (ไม่มีไฟล์อยู่แล้ว = ถือว่าสำเร็จ) */
  async deleteObject(input: DeleteObjectInput) {
    await rm(this.resolveSafePath(input.key), { force: true });
  }

  /** มีไฟล์อยู่หรือไม่ */
  async exists(input: GetObjectInput) {
    try {
      await access(this.resolveSafePath(input.key));
      return true;
    } catch {
      return false;
    }
  }

  /** เขียน/อ่านได้ไหม (health check) */
  async healthCheck() {
    await mkdir(this.root, { recursive: true });
    await access(this.root);
  }

  /** แปลง key เป็น path จริงและกัน ../ (ห้ามออกนอก FILE_STORAGE_ROOT) */
  resolveSafePath(key: string) {
    if (!/^[A-Za-z0-9/_.-]+$/.test(key) || key.includes('..'))
      throw new Error(`storage key ไม่ถูกต้อง: ${key}`);
    const p = path.resolve(this.root, key);
    if (!p.startsWith(this.root + path.sep))
      throw new Error(`storage key ออกนอก root: ${key}`);
    return p;
  }
}
