import { Injectable } from '@nestjs/common';
import type { DeleteObjectInput, GetObjectInput, PutObjectInput } from './file-storage.interface.js';

/** เก็บไฟล์บน S3-compatible ภายใน (Ceph RGW / SeaweedFS) */
@Injectable()
export class S3StorageService {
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

  /** สร้าง presigned URL สำหรับอัปโหลด */
  async createPresignedUploadUrl(key: string, expiresInSec: number) {
    // TODO
  }
}
