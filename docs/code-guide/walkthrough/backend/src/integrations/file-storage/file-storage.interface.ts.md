# `backend/src/integrations/file-storage/file-storage.interface.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/integrations/file-storage/file-storage.interface.ts`](../../../../../../../backend/src/integrations/file-storage/file-storage.interface.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ข้อตกลงกลางของที่เก็บไฟล์ — ทุกแบบ (NFS / S3 / R2) ต้องมีคำสั่งเหมือนกัน ส่วนอื่นของระบบจึงไม่ต้องรู้ว่าไฟล์ไปอยู่ที่ไหน

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (12 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 13**

```ts
import type { Readable } from 'node:stream';
```

ดึงชนิดข้อมูล "สายไหลของข้อมูล" (stream — อ่านไฟล์ใหญ่ทีละส่วนได้)

**บรรทัด 15–19**

```ts
export interface PutObjectInput {
  key: string;
  body: Buffer | Readable;
  contentType: string;
}
```

ข้อมูลตอนเก็บไฟล์: ชื่อเก็บ (key), เนื้อไฟล์, ชนิดไฟล์

**บรรทัด 20–22**

```ts
export interface GetObjectInput {
  key: string;
}
```

ข้อมูลตอนอ่านไฟล์: ชื่อเก็บ

**บรรทัด 23–25**

```ts
export interface DeleteObjectInput {
  key: string;
}
```

ข้อมูลตอนลบไฟล์: ชื่อเก็บ

**บรรทัด 26–30**

```ts
export interface StoredObject {
  key: string;
  size: number;
  checksumSha256?: string;
}
```

ผลหลังเก็บไฟล์: ชื่อเก็บ, ขนาด, ลายนิ้วมือ SHA-256 (ไว้ตรวจว่าไฟล์ไม่เสีย)

**บรรทัด 32**

```ts
/** ไม่ผูก Business Logic กับ NAS / NFS / S3 โดยตรง */
```

คอมเมนต์

**บรรทัด 33**

```ts
export interface FileStorageService {
```

เริ่มข้อตกลง FileStorageService

**บรรทัด 34**

```ts
  putObject(input: PutObjectInput): Promise<StoredObject>;
```

putObject — เก็บไฟล์

**บรรทัด 35**

```ts
  getObject(input: GetObjectInput): Promise<Readable>;
```

getObject — อ่านไฟล์

**บรรทัด 36**

```ts
  deleteObject(input: DeleteObjectInput): Promise<void>;
```

deleteObject — ลบไฟล์

**บรรทัด 37**

```ts
  exists(input: GetObjectInput): Promise<boolean>;
```

exists — มีไฟล์ไหม

**บรรทัด 38**

```ts
}
```

ปิดข้อตกลง

**บรรทัด 40**

```ts
export const FILE_STORAGE = Symbol('FILE_STORAGE');
```

สร้าง "ป้ายชื่อ" FILE_STORAGE ไว้ให้ NestJS รู้ว่าจะส่งที่เก็บแบบไหนให้
