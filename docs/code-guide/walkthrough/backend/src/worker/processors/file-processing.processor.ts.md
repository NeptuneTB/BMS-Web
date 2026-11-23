# `backend/src/worker/processors/file-processing.processor.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/worker/processors/file-processing.processor.ts`](../../../../../../../backend/src/worker/processors/file-processing.processor.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

งานเบื้องหลัง: จัดการไฟล์ที่อัปโหลด — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงป้าย @Injectable

**บรรทัด 13**

```ts
/** ประมวลผลไฟล์: ย่อรูป / thumbnail / malware scan / ลบไฟล์กำพร้า — queue: QUEUES.fileProcessing */
```

คอมเมนต์: ย่อรูป / ทำรูปย่อ / สแกนไวรัส / ลบไฟล์กำพร้า และชื่อคิว

**บรรทัด 14**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 15**

```ts
export class FileProcessingProcessor {
```

ประกาศ class

**บรรทัด 16–19**

```ts
  /** รับ job */
  async process(job: unknown) {
    // TODO
  }
```

process — รับงานจากคิว (ยังไม่ได้ทำ)

**บรรทัด 21–24**

```ts
  /** สร้าง thumbnail */
  async makeThumbnail(attachmentId: string) {
    // TODO
  }
```

makeThumbnail — ทำรูปย่อ (ยังไม่ได้ทำ)

**บรรทัด 26–29**

```ts
  /** สแกนไฟล์ตามนโยบาย */
  async scanMalware(attachmentId: string) {
    // TODO
  }
```

scanMalware — สแกนไฟล์ตามนโยบาย (ยังไม่ได้ทำ)

**บรรทัด 31–34**

```ts
  /** ลบไฟล์ที่ไม่มี metadata */
  async cleanupOrphans() {
    // TODO
  }
```

cleanupOrphans — ลบไฟล์ที่ไม่มีข้อมูลอ้างอิงในฐานข้อมูล (ยังไม่ได้ทำ)

**บรรทัด 35**

```ts
}
```

ปิด class
