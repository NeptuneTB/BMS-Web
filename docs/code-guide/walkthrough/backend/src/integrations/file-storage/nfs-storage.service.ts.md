# `backend/src/integrations/file-storage/nfs-storage.service.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/integrations/file-storage/nfs-storage.service.ts`](../../../../../../../backend/src/integrations/file-storage/nfs-storage.service.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ที่เก็บไฟล์แบบโฟลเดอร์ (บนเครื่องหรือ NAS) — ยังไม่ได้ทำ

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
/** เก็บไฟล์บน NAS/NFS ผ่าน path (กัน path traversal) */
```

คอมเมนต์: ต้องกันการใช้ชื่อไฟล์แบบ ../ เพื่อหลุดออกนอกโฟลเดอร์ที่กำหนด (path traversal)

**บรรทัด 18**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 19**

```ts
export class NfsStorageService {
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
  /** แปลง key เป็น path จริงและกัน ../ */
  resolveSafePath(key: string) {
    // TODO
  }
```

resolveSafePath — แปลงชื่อเก็บเป็นที่อยู่จริงอย่างปลอดภัย (ยังไม่ได้ทำ)

**บรรทัด 44**

```ts
}
```

ปิด class
