# `backend/src/integrations/file-storage/file-storage.interface.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/integrations/file-storage/`](README.md) · ไฟล์จริง: [`backend/src/integrations/file-storage/file-storage.interface.ts`](../../../../../../backend/src/integrations/file-storage/file-storage.interface.ts)

## ไฟล์นี้ทำอะไร

ข้อตกลงกลางของที่เก็บไฟล์ — ทุกแบบ (NFS / S3) ต้องมีคำสั่งเหมือนกัน (ใช้จริงคือ NFS บน NAS — ADR-0004) ส่วนอื่นของระบบจึงไม่ต้องรู้ว่าไฟล์ไปอยู่ที่ไหน

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/integrations/file-storage/nfs-storage.service.ts`](nfs-storage.service.ts.md)
- [`backend/src/integrations/file-storage/s3-storage.service.ts`](s3-storage.service.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import type { Readable } from 'node:stream';
```

ดึงชนิดข้อมูล "สายไหลของข้อมูล" (stream — อ่านไฟล์ใหญ่ทีละส่วนได้)

**บรรทัด 3–7**

```ts
export interface PutObjectInput {
  key: string;
  body: Buffer | Readable;
  contentType: string;
}
```

ข้อมูลตอนเก็บไฟล์: ชื่อเก็บ (key), เนื้อไฟล์, ชนิดไฟล์

**บรรทัด 8–10**

```ts
export interface GetObjectInput {
  key: string;
}
```

ข้อมูลตอนอ่านไฟล์: ชื่อเก็บ

**บรรทัด 11–13**

```ts
export interface DeleteObjectInput {
  key: string;
}
```

ข้อมูลตอนลบไฟล์: ชื่อเก็บ

**บรรทัด 14–18**

```ts
export interface StoredObject {
  key: string;
  size: number;
  checksumSha256?: string;
}
```

ผลหลังเก็บไฟล์: ชื่อเก็บ, ขนาด, ลายนิ้วมือ SHA-256 (ไว้ตรวจว่าไฟล์ไม่เสีย)

**บรรทัด 20**

```ts
/** ไม่ผูก Business Logic กับ NAS / NFS / S3 โดยตรง */
```

คอมเมนต์

**บรรทัด 21**

```ts
export interface FileStorageService {
```

เริ่มข้อตกลง FileStorageService

**บรรทัด 22**

```ts
  putObject(input: PutObjectInput): Promise<StoredObject>;
```

putObject — เก็บไฟล์

**บรรทัด 23**

```ts
  getObject(input: GetObjectInput): Promise<Readable>;
```

getObject — อ่านไฟล์

**บรรทัด 24**

```ts
  deleteObject(input: DeleteObjectInput): Promise<void>;
```

deleteObject — ลบไฟล์

**บรรทัด 25**

```ts
  exists(input: GetObjectInput): Promise<boolean>;
```

exists — มีไฟล์ไหม

**บรรทัด 26**

```ts
}
```

ปิดข้อตกลง

**บรรทัด 28**

```ts
export const FILE_STORAGE = Symbol('FILE_STORAGE');
```

สร้าง "ป้ายชื่อ" FILE_STORAGE ไว้ให้ NestJS รู้ว่าจะส่งที่เก็บแบบไหนให้
