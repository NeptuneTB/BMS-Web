# `backend/src/modules/inspection-occurrences/entities/record.entity.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/entities/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/entities/record.entity.ts`](../../../../../../../backend/src/modules/inspection-occurrences/entities/record.entity.ts)

## ไฟล์นี้ทำอะไร

รูปร่างข้อมูลของ "รอบตรวจ / Request / ปฏิทิน" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/common/enums/record-status.enum.ts`](../../../common/enums/record-status.enum.ts.md)
- [`backend/src/modules/attachments/entities/attachment.entity.ts`](../../attachments/entities/attachment.entity.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import type { RecordStatus } from '../../../common/enums/record-status.enum.ts';
```

ดึงชนิดข้อมูล RecordStatus มาใช้ — จากไฟล์ record-status.enum.ts

**บรรทัด 2**

```ts
import type { Attachment } from '../../attachments/entities/attachment.entity.ts';
```

ดึงชนิดข้อมูล Attachment มาใช้ — จากไฟล์ attachment.entity.ts

**บรรทัด 4**

```ts
/** ผู้ลงนาม (Service Person / Customer) */
```

คอมเมนต์: ผู้ลงนาม (Service Person / Customer)

**บรรทัด 5**

```ts
export interface SignatureBlock {
```

เริ่มประกาศ รูปร่างข้อมูล SignatureBlock และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 6**

```ts
  company: string;
```

company — บริษัท (ข้อความ)

**บรรทัด 7**

```ts
  name: string;
```

name — ชื่อ (ข้อความ)

**บรรทัด 8**

```ts
  signature: string; // data URL ของลายเซ็น
```

signature — รูปลายเซ็น (ข้อความ) — data URL ของลายเซ็น

**บรรทัด 9**

```ts
  date: string; // YYYY-MM-DD
```

date — วันที่ (ข้อความ) — YYYY-MM-DD

**บรรทัด 10**

```ts
}
```

ปิด class / รูปร่างข้อมูล

**บรรทัด 12**

```ts
/** รายการ Request / งานตรวจสอบ 1 รายการ */
```

คอมเมนต์: รายการ Request / งานตรวจสอบ 1 รายการ

**บรรทัด 13**

```ts
export interface MaintenanceRecord {
```

เริ่มประกาศ รูปร่างข้อมูล MaintenanceRecord และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 14**

```ts
  id: string; // เช่น R0001
```

id — รหัส (ข้อความ) — เช่น R0001

**บรรทัด 15**

```ts
  deviceId: string;
```

deviceId — รหัสอุปกรณ์ (ข้อความ)

**บรรทัด 16**

```ts
  date: string; // YYYY-MM-DD
```

date — วันที่ (ข้อความ) — YYYY-MM-DD

**บรรทัด 17**

```ts
  status: RecordStatus;
```

status — สถานะ (ชนิด RecordStatus)

**บรรทัด 18**

```ts
  service: string;
```

service — บริการ (ข้อความ)

**บรรทัด 19**

```ts
  description: string;
```

description — รายละเอียด (ข้อความ)

**บรรทัด 20**

```ts
  location: string;
```

location — ตำแหน่ง (ข้อความ)

**บรรทัด 21**

```ts
  servicePerson: SignatureBlock;
```

servicePerson — ผู้ลงนามฝั่งช่าง (ชนิด SignatureBlock)

**บรรทัด 22**

```ts
  customer: SignatureBlock;
```

customer — ผู้ลงนามฝั่งลูกค้า (ชนิด SignatureBlock)

**บรรทัด 23**

```ts
  inspection: Record<string, unknown>; // ผลตรวจของฟอร์มไฟฟ้า (key = InspectionField.k)
```

inspection — ค่าที่กรอกในแบบฟอร์มตรวจ (ชนิด Record<string, unknown>) — ผลตรวจของฟอร์มไฟฟ้า (key = InspectionField.k)

**บรรทัด 24**

```ts
  images: Attachment[];
```

images — รูปที่แนบ (ชนิด Attachment[])

**บรรทัด 25**

```ts
  files: Attachment[];
```

files — เอกสารที่แนบ (ชนิด Attachment[])

**บรรทัด 26**

```ts
  createdBy: string; // username ผู้แจ้ง
```

createdBy — ผู้สร้าง (ข้อความ) — username ผู้แจ้ง

**บรรทัด 27**

```ts
  createdAt: number;
```

createdAt — เวลาที่สร้าง (ตัวเลข)

**บรรทัด 28**

```ts
  autoConfirmHours?: number | null; // ยืนยันอัตโนมัติหลังส่งงานกี่ชั่วโมง (null = Admin ต้องยืนยันเอง) — กำหนดตอนสร้าง Request
```

autoConfirmHours — ยืนยันอัตโนมัติหลังส่งงานกี่ชั่วโมง (ไม่บังคับ; null = Admin ต้องยืนยันเอง) กำหนดตอนสร้าง Request

**บรรทัด 29**

```ts
  submittedAt?: number | null; // เวลาที่ช่างส่งงาน (เข้าสถานะ Pending Confirmation)
```

submittedAt — เวลาที่ช่างส่งงาน (เข้าสถานะ รอการยืนยัน) ใช้เริ่มนับเวลายืนยันอัตโนมัติ

**บรรทัด 30**

```ts
  confirmedBy?: string | null; // ผู้ยืนยัน — 'auto' = ระบบยืนยันอัตโนมัติ
```

confirmedBy — ผู้ยืนยัน (username) หรือ 'auto' ถ้าระบบยืนยันอัตโนมัติ

**บรรทัด 31**

```ts
  confirmedAt?: number | null;
```

confirmedAt — เวลาที่ยืนยัน

**บรรทัด 32**

```ts
}
```

ปิด class / รูปร่างข้อมูล
