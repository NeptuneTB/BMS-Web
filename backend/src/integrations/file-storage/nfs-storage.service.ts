import { Injectable } from '@nestjs/common';
import type { DeleteObjectInput, GetObjectInput, PutObjectInput } from './file-storage.interface.js';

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
