# `backend/src/integrations/file-storage/file-storage.module.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/integrations/file-storage/file-storage.module.ts`](../../../../../../../backend/src/integrations/file-storage/file-storage.module.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

โมดูลที่เก็บไฟล์ — ตอนนี้สร้างทั้งแบบ NFS และ S3 ไว้ ยังไม่ได้เลือกตามค่าตั้ง (TODO)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (15 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 16**

```ts
import { Global, Module } from '@nestjs/common';
```

ดึงป้าย @Global และ @Module

**บรรทัด 17**

```ts
import { NfsStorageService } from './nfs-storage.service.ts';
```

ดึงที่เก็บแบบ NFS

**บรรทัด 18**

```ts
import { S3StorageService } from './s3-storage.service.ts';
```

ดึงที่เก็บแบบ S3

**บรรทัด 20**

```ts
/** TODO: provide FILE_STORAGE ตาม storageConfig.provider */
```

ป้ายยังไม่ได้ทำ: เลือกที่เก็บตามค่าตั้ง

**บรรทัด 21**

```ts
@Global()
```

ทุกโมดูลใช้ได้

**บรรทัด 22–25**

```ts
@Module({
  providers: [NfsStorageService, S3StorageService],
  exports: [NfsStorageService, S3StorageService],
})
```

สร้างที่เก็บทั้งสองแบบ และให้ยืมออกไป

**บรรทัด 26**

```ts
export class FileStorageModule {}
```

ประกาศ class FileStorageModule
