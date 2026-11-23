# `frontend/src/types/record.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/types/record.ts`](../../../../../../frontend/src/types/record.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

นิยาม Request / งานตรวจ 1 รายการ (ตาม mockup) และสถานะงานภาษาไทย

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (27 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 28**

```ts
import type { Attachment } from './attachment'
```

ดึงนิยามไฟล์แนบ

**บรรทัด 29**

```ts
import type { Device, InspectionValue } from './device'
```

ดึงนิยามอุปกรณ์ และค่าที่กรอกในแบบฟอร์ม

**บรรทัด 31**

```ts
export type RecordStatus =
```

เริ่มนิยามสถานะงาน (ภาษาไทย คอมเมนต์คือรหัสอังกฤษ)

**บรรทัด 32**

```ts
  | 'รอดำเนินการ'    // PENDING
```

รอดำเนินการ

**บรรทัด 33**

```ts
  | 'กำลังดำเนินการ' // IN_PROGRESS
```

กำลังดำเนินการ

**บรรทัด 34**

```ts
  | 'เสร็จสิ้น'      // COMPLETED
```

เสร็จสิ้น

**บรรทัด 35**

```ts
  | 'ยกเลิก'         // CANCELLED
```

ยกเลิก

**บรรทัด 37**

```ts
/** ผู้ลงนาม */
```

คอมเมนต์

**บรรทัด 38**

```ts
export interface SignatureBlock {
```

เริ่มนิยามผู้ลงนาม (ใช้ทั้งฝั่งช่างและฝั่งลูกค้า)

**บรรทัด 39**

```ts
  company: string
```

บริษัท

**บรรทัด 40**

```ts
  name: string
```

ชื่อ

**บรรทัด 41–42**

```ts
  /** data URL ของรูปลายเซ็น ('' = ยังไม่เซ็น) */
  signature: string
```

รูปลายเซ็น (เก็บเป็นข้อความรูปแบบ data URL; ว่าง = ยังไม่เซ็น)

**บรรทัด 43–44**

```ts
  /** YYYY-MM-DD */
  date: string
```

วันที่ลงนาม รูปแบบ ปี-เดือน-วัน

**บรรทัด 45**

```ts
}
```

ปิดนิยาม

**บรรทัด 47**

```ts
/** รายการ Request / งานตรวจสอบ */
```

คอมเมนต์

**บรรทัด 48**

```ts
export interface MaintenanceRecord {
```

เริ่มนิยาม Request 1 รายการ

**บรรทัด 49**

```ts
  id: string
```

รหัสรายการ

**บรรทัด 50**

```ts
  deviceId: string
```

รหัสอุปกรณ์ที่งานนี้เกี่ยวข้อง

**บรรทัด 51–52**

```ts
  /** YYYY-MM-DD */
  date: string
```

วันที่ของงาน (ปี-เดือน-วัน)

**บรรทัด 53**

```ts
  status: RecordStatus
```

สถานะงาน

**บรรทัด 54**

```ts
  service: string
```

บริการ (เช่น PM, ซ่อม)

**บรรทัด 55**

```ts
  description: string
```

รายละเอียดงาน

**บรรทัด 56**

```ts
  location: string
```

ตำแหน่ง (ข้อความ)

**บรรทัด 57**

```ts
  servicePerson: SignatureBlock
```

ผู้ลงนามฝั่งช่าง (Service Person)

**บรรทัด 58**

```ts
  customer: SignatureBlock
```

ผู้ลงนามฝั่งลูกค้า (Customer)

**บรรทัด 59**

```ts
  inspection: Record<string, InspectionValue>
```

ค่าที่กรอกในแบบฟอร์มตรวจ — จับคู่ "รหัสหัวข้อ → ค่าที่กรอก"

**บรรทัด 60**

```ts
  images: Attachment[]
```

รูปภาพที่แนบ

**บรรทัด 61**

```ts
  files: Attachment[]
```

เอกสารที่แนบ

**บรรทัด 62**

```ts
  createdBy: string
```

ผู้สร้างรายการ

**บรรทัด 63**

```ts
  createdAt: number
```

เวลาที่สร้าง (เก็บเป็นตัวเลขมิลลิวินาที)

**บรรทัด 64**

```ts
}
```

ปิดนิยาม

**บรรทัด 66**

```ts
/** รายการแบบย่อ + อุปกรณ์ (ใช้ใน Home / My Request / ปฏิทิน) */
```

คอมเมนต์

**บรรทัด 67**

```ts
export interface RecordSummary {
```

เริ่มนิยาม Request แบบย่อ (ใช้ในตาราง Home / My Request / ปฏิทิน ที่ไม่ต้องการข้อมูลทั้งหมด)

**บรรทัด 68–73**

```ts
  id: string
  date: string
  status: RecordStatus
  service: string
  location: string
  device: Device
```

รหัส วันที่ สถานะ บริการ ตำแหน่ง และข้อมูลอุปกรณ์

**บรรทัด 74**

```ts
}
```

ปิดนิยาม

**บรรทัด 76**

```ts
/** ส่วนที่แก้ไขได้ในแผงรายละเอียด */
```

คอมเมนต์

**บรรทัด 77**

```ts
export type RecordSection = 'request' | 'inspection' | 'service' | 'customer'
```

ชื่อส่วนที่แก้ไขได้ในแผงรายละเอียด: request, inspection (แบบฟอร์มตรวจ), service (ผู้ลงนามฝั่งช่าง), customer (ผู้ลงนามฝั่งลูกค้า)
