# `backend/src/integrations/file-storage/file-storage.module.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/integrations/file-storage/`](README.md) · ไฟล์จริง: [`backend/src/integrations/file-storage/file-storage.module.ts`](../../../../../../backend/src/integrations/file-storage/file-storage.module.ts)

## ไฟล์นี้ทำอะไร

โมดูลที่เก็บไฟล์ — ตอนนี้สร้างทั้งแบบ NFS และ S3 ไว้ ยังไม่ได้เลือกตามค่าตั้ง (TODO)

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/integrations/file-storage/nfs-storage.service.ts`](nfs-storage.service.ts.md)
- [`backend/src/integrations/file-storage/s3-storage.service.ts`](s3-storage.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/app.module.ts`](../../app.module.ts.md)
- [`backend/src/worker/worker.module.ts`](../../worker/worker.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Global, Module } from '@nestjs/common';
```

ดึงป้าย @Global และ @Module

**บรรทัด 2**

```ts
import { NfsStorageService } from './nfs-storage.service.ts';
```

ดึงที่เก็บแบบ NFS

**บรรทัด 3**

```ts
import { S3StorageService } from './s3-storage.service.ts';
```

ดึงที่เก็บแบบ S3

**บรรทัด 5**

```ts
/** TODO: provide FILE_STORAGE ตาม storageConfig.provider */
```

ป้ายยังไม่ได้ทำ: เลือกที่เก็บตามค่าตั้ง

**บรรทัด 6**

```ts
@Global()
```

ทุกโมดูลใช้ได้

**บรรทัด 7–10**

```ts
@Module({
  providers: [NfsStorageService, S3StorageService],
  exports: [NfsStorageService, S3StorageService],
})
```

สร้างที่เก็บทั้งสองแบบ และให้ยืมออกไป

**บรรทัด 11**

```ts
export class FileStorageModule {}
```

ประกาศ class FileStorageModule
