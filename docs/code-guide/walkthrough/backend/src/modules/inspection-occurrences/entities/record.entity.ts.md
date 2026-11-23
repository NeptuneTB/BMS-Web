# `backend/src/modules/inspection-occurrences/entities/record.entity.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/entities/record.entity.ts`](../../../../../../../../backend/src/modules/inspection-occurrences/entities/record.entity.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

รูปร่างข้อมูลของ "รอบตรวจ / Request / ปฏิทิน" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (12 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 13**

```ts
import type { RecordStatus } from '../../../common/enums/record-status.enum.ts';
```

ดึงชนิดข้อมูล RecordStatus มาใช้ — จากไฟล์ record-status.enum.ts

**บรรทัด 14**

```ts
import type { Attachment } from '../../attachments/entities/attachment.entity.ts';
```

ดึงชนิดข้อมูล Attachment มาใช้ — จากไฟล์ attachment.entity.ts

**บรรทัด 16**

```ts
/** ผู้ลงนาม (Service Person / Customer) */
```

คอมเมนต์: ผู้ลงนาม (Service Person / Customer)

**บรรทัด 17**

```ts
export interface SignatureBlock {
```

เริ่มประกาศ รูปร่างข้อมูล SignatureBlock และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 18**

```ts
  company: string;
```

company — บริษัท (ข้อความ)

**บรรทัด 19**

```ts
  name: string;
```

name — ชื่อ (ข้อความ)

**บรรทัด 20**

```ts
  signature: string; // data URL ของลายเซ็น
```

signature — รูปลายเซ็น (ข้อความ) — data URL ของลายเซ็น

**บรรทัด 21**

```ts
  date: string; // YYYY-MM-DD
```

date — วันที่ (ข้อความ) — YYYY-MM-DD

**บรรทัด 22**

```ts
}
```

ปิด class / รูปร่างข้อมูล

**บรรทัด 24**

```ts
/** รายการ Request / งานตรวจสอบ 1 รายการ */
```

คอมเมนต์: รายการ Request / งานตรวจสอบ 1 รายการ

**บรรทัด 25**

```ts
export interface MaintenanceRecord {
```

เริ่มประกาศ รูปร่างข้อมูล MaintenanceRecord และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 26**

```ts
  id: string; // เช่น R0001
```

id — รหัส (ข้อความ) — เช่น R0001

**บรรทัด 27**

```ts
  deviceId: string;
```

deviceId — รหัสอุปกรณ์ (ข้อความ)

**บรรทัด 28**

```ts
  date: string; // YYYY-MM-DD
```

date — วันที่ (ข้อความ) — YYYY-MM-DD

**บรรทัด 29**

```ts
  status: RecordStatus;
```

status — สถานะ (ชนิด RecordStatus)

**บรรทัด 30**

```ts
  service: string;
```

service — บริการ (ข้อความ)

**บรรทัด 31**

```ts
  description: string;
```

description — รายละเอียด (ข้อความ)

**บรรทัด 32**

```ts
  location: string;
```

location — ตำแหน่ง (ข้อความ)

**บรรทัด 33**

```ts
  servicePerson: SignatureBlock;
```

servicePerson — ผู้ลงนามฝั่งช่าง (ชนิด SignatureBlock)

**บรรทัด 34**

```ts
  customer: SignatureBlock;
```

customer — ผู้ลงนามฝั่งลูกค้า (ชนิด SignatureBlock)

**บรรทัด 35**

```ts
  inspection: Record<string, unknown>; // ผลตรวจของฟอร์มไฟฟ้า (key = InspectionField.k)
```

inspection — ค่าที่กรอกในแบบฟอร์มตรวจ (ชนิด Record<string, unknown>) — ผลตรวจของฟอร์มไฟฟ้า (key = InspectionField.k)

**บรรทัด 36**

```ts
  images: Attachment[];
```

images — รูปที่แนบ (ชนิด Attachment[])

**บรรทัด 37**

```ts
  files: Attachment[];
```

files — เอกสารที่แนบ (ชนิด Attachment[])

**บรรทัด 38**

```ts
  createdBy: string; // username ผู้แจ้ง
```

createdBy — ผู้สร้าง (ข้อความ) — username ผู้แจ้ง

**บรรทัด 39**

```ts
  createdAt: number;
```

createdAt — เวลาที่สร้าง (ตัวเลข)

**บรรทัด 40**

```ts
}
```

ปิด class / รูปร่างข้อมูล
