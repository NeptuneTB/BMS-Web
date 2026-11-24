# `backend/src/worker/processors/file-processing.processor.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/worker/processors/`](README.md) · ไฟล์จริง: [`backend/src/worker/processors/file-processing.processor.ts`](../../../../../../backend/src/worker/processors/file-processing.processor.ts)

## ไฟล์นี้ทำอะไร

งานเบื้องหลัง: จัดการไฟล์ที่อัปโหลด — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/worker/worker.module.ts`](../worker.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงป้าย @Injectable

**บรรทัด 3**

```ts
/** ประมวลผลไฟล์: ย่อรูป / thumbnail / malware scan / ลบไฟล์กำพร้า — queue: QUEUES.fileProcessing */
```

คอมเมนต์: ย่อรูป / ทำรูปย่อ / สแกนไวรัส / ลบไฟล์กำพร้า และชื่อคิว

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 5**

```ts
export class FileProcessingProcessor {
```

ประกาศ class

**บรรทัด 6–9**

```ts
  /** รับ job */
  async process(job: unknown) {
    // TODO
  }
```

process — รับงานจากคิว (ยังไม่ได้ทำ)

**บรรทัด 11–14**

```ts
  /** สร้าง thumbnail */
  async makeThumbnail(attachmentId: string) {
    // TODO
  }
```

makeThumbnail — ทำรูปย่อ (ยังไม่ได้ทำ)

**บรรทัด 16–19**

```ts
  /** สแกนไฟล์ตามนโยบาย */
  async scanMalware(attachmentId: string) {
    // TODO
  }
```

scanMalware — สแกนไฟล์ตามนโยบาย (ยังไม่ได้ทำ)

**บรรทัด 21–24**

```ts
  /** ลบไฟล์ที่ไม่มี metadata */
  async cleanupOrphans() {
    // TODO
  }
```

cleanupOrphans — ลบไฟล์ที่ไม่มีข้อมูลอ้างอิงในฐานข้อมูล (ยังไม่ได้ทำ)

**บรรทัด 25**

```ts
}
```

ปิด class
