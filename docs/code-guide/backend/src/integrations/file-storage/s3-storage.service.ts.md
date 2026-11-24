# `backend/src/integrations/file-storage/s3-storage.service.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/integrations/file-storage/`](README.md) · ไฟล์จริง: [`backend/src/integrations/file-storage/s3-storage.service.ts`](../../../../../../backend/src/integrations/file-storage/s3-storage.service.ts)

## ไฟล์นี้ทำอะไร

ที่เก็บไฟล์แบบ S3 — เผื่อไว้เท่านั้น ไม่ได้ใช้ (ระบบเก็บไฟล์บน NAS ผ่าน NFS — ADR-0004) ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/integrations/file-storage/file-storage.interface.ts`](file-storage.interface.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/integrations/file-storage/file-storage.module.ts`](file-storage.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงป้าย @Injectable

**บรรทัด 2**

```ts
import type { DeleteObjectInput, GetObjectInput, PutObjectInput } from './file-storage.interface.ts';
```

ดึงชนิดข้อมูลตอนเก็บ/อ่าน/ลบ

**บรรทัด 4**

```ts
/** เก็บไฟล์บน S3-compatible ภายใน (Ceph RGW / SeaweedFS) */
```

คอมเมนต์ (เขียนไว้ตอนวางแผนใช้ S3 ภายในองค์กร)

**บรรทัด 5**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 6**

```ts
export class S3StorageService {
```

ประกาศ class

**บรรทัด 7–10**

```ts
  /** เขียนไฟล์ */
  async putObject(input: PutObjectInput) {
    // TODO
  }
```

putObject — เขียนไฟล์ (ยังไม่ได้ทำ)

**บรรทัด 12–15**

```ts
  /** อ่านไฟล์เป็น stream */
  async getObject(input: GetObjectInput) {
    // TODO
  }
```

getObject — อ่านไฟล์ (ยังไม่ได้ทำ)

**บรรทัด 17–20**

```ts
  /** ลบไฟล์ */
  async deleteObject(input: DeleteObjectInput) {
    // TODO
  }
```

deleteObject — ลบไฟล์ (ยังไม่ได้ทำ)

**บรรทัด 22–25**

```ts
  /** มีไฟล์อยู่หรือไม่ */
  async exists(input: GetObjectInput) {
    // TODO
  }
```

exists — มีไฟล์ไหม (ยังไม่ได้ทำ)

**บรรทัด 27–30**

```ts
  /** สร้าง presigned URL สำหรับอัปโหลด */
  async createPresignedUploadUrl(key: string, expiresInSec: number) {
    // TODO
  }
```

createPresignedUploadUrl — สร้างลิงก์อัปโหลดชั่วคราว ให้หน้าเว็บส่งไฟล์ตรงเข้าที่เก็บ (เผื่อไว้ — ระบบใช้ NAS จึงไม่ได้ใช้) (ยังไม่ได้ทำ)

**บรรทัด 31**

```ts
}
```

ปิด class
