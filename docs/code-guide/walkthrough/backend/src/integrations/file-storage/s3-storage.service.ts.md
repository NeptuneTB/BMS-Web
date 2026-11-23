# `backend/src/integrations/file-storage/s3-storage.service.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/integrations/file-storage/s3-storage.service.ts`](../../../../../../../backend/src/integrations/file-storage/s3-storage.service.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ที่เก็บไฟล์แบบ S3 (ใช้กับ Cloudflare R2 ได้ — ยังรออนุมัติ) — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (13 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 14**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงป้าย @Injectable

**บรรทัด 15**

```ts
import type { DeleteObjectInput, GetObjectInput, PutObjectInput } from './file-storage.interface.ts';
```

ดึงชนิดข้อมูลตอนเก็บ/อ่าน/ลบ

**บรรทัด 17**

```ts
/** เก็บไฟล์บน S3-compatible ภายใน (Ceph RGW / SeaweedFS) */
```

คอมเมนต์ (เขียนไว้ตอนวางแผนใช้ S3 ภายในองค์กร)

**บรรทัด 18**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 19**

```ts
export class S3StorageService {
```

ประกาศ class

**บรรทัด 20–23**

```ts
  /** เขียนไฟล์ */
  async putObject(input: PutObjectInput) {
    // TODO
  }
```

putObject — เขียนไฟล์ (ยังไม่ได้ทำ)

**บรรทัด 25–28**

```ts
  /** อ่านไฟล์เป็น stream */
  async getObject(input: GetObjectInput) {
    // TODO
  }
```

getObject — อ่านไฟล์ (ยังไม่ได้ทำ)

**บรรทัด 30–33**

```ts
  /** ลบไฟล์ */
  async deleteObject(input: DeleteObjectInput) {
    // TODO
  }
```

deleteObject — ลบไฟล์ (ยังไม่ได้ทำ)

**บรรทัด 35–38**

```ts
  /** มีไฟล์อยู่หรือไม่ */
  async exists(input: GetObjectInput) {
    // TODO
  }
```

exists — มีไฟล์ไหม (ยังไม่ได้ทำ)

**บรรทัด 40–43**

```ts
  /** สร้าง presigned URL สำหรับอัปโหลด */
  async createPresignedUploadUrl(key: string, expiresInSec: number) {
    // TODO
  }
```

createPresignedUploadUrl — สร้างลิงก์อัปโหลดชั่วคราว ให้หน้าเว็บส่งไฟล์ตรงเข้าที่เก็บ (ขั้นตอนที่เสนอไว้สำหรับ R2) (ยังไม่ได้ทำ)

**บรรทัด 44**

```ts
}
```

ปิด class
