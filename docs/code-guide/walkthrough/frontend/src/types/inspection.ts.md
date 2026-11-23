# `frontend/src/types/inspection.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/types/inspection.ts`](../../../../../../frontend/src/types/inspection.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

นิยามรอบตรวจ ผลตรวจ การอนุมัติ และคำขอเปลี่ยนกำหนด (ตาม architecture — ยังไม่มีหน้าที่ใช้จริง) ค่าที่แสดงเป็นภาษาไทย

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
export type OccurrenceStatus =
```

เริ่มนิยามสถานะรอบตรวจ

**บรรทัด 12**

```ts
  | 'วางแผนแล้ว'     // PLANNED
```

วางแผนแล้ว (สร้างรอบล่วงหน้าแล้ว)

**บรรทัด 13**

```ts
  | 'มอบหมายแล้ว'    // ASSIGNED
```

มอบหมายแล้ว (มีช่างรับผิดชอบ)

**บรรทัด 14**

```ts
  | 'กำลังดำเนินการ' // IN_PROGRESS
```

กำลังดำเนินการ

**บรรทัด 15**

```ts
  | 'รออนุมัติ'      // PENDING_APPROVAL (ส่งผลตรวจแล้ว รอ Admin อนุมัติ)
```

รออนุมัติ (ช่างส่งผลแล้ว รอ Admin)

**บรรทัด 16**

```ts
  | 'เสร็จสิ้น'      // COMPLETED
```

เสร็จสิ้น

**บรรทัด 17**

```ts
  | 'เลยกำหนด'      // OVERDUE
```

เลยกำหนด

**บรรทัด 18**

```ts
  | 'ยกเลิก'         // CANCELLED
```

ยกเลิก

**บรรทัด 19**

```ts
  | 'ข้าม'           // SKIPPED
```

ข้าม (ข้ามรอบนี้ที่ได้รับอนุมัติ)

**บรรทัด 20**

```ts
/** ผลตรวจแต่ละหัวข้อของ checklist เป็น true/false เท่านั้น — แสดงผลด้วย CHECK_RESULT_LABEL */
```

คอมเมนต์

**บรรทัด 21**

```ts
export type CheckResult = boolean
```

ผลตรวจแต่ละหัวข้อเป็น true (ผ่าน) หรือ false (ไม่ผ่าน) เท่านั้น

**บรรทัด 22**

```ts
export const CHECK_RESULT_LABEL: Record<'true' | 'false', string> = { true: 'ผ่าน', false: 'ไม่ผ่าน' }
```

คำที่ใช้แสดงผล: true → "ผ่าน", false → "ไม่ผ่าน"

**บรรทัด 24**

```ts
/** สถานะการอนุมัติของ Admin (ผลตรวจ / คำขอเลื่อน-ข้ามรอบ / การปิด Work Order) */
```

คอมเมนต์

**บรรทัด 25–28**

```ts
export type ApprovalStatus =
  | 'รออนุมัติ'   // PENDING
  | 'อนุมัติแล้ว' // APPROVED
  | 'ไม่อนุมัติ'  // REJECTED
```

สถานะการอนุมัติ: รออนุมัติ / อนุมัติแล้ว / ไม่อนุมัติ

**บรรทัด 30**

```ts
/** คำขอเปลี่ยนกำหนดรอบตรวจ (Technician ส่ง, Admin อนุมัติ) */
```

คอมเมนต์

**บรรทัด 31–33**

```ts
export type ScheduleChangeType =
  | 'เลื่อนกำหนด' // POSTPONE
  | 'ข้ามรอบ'     // SKIP
```

ชนิดคำขอเปลี่ยนกำหนด: เลื่อนกำหนด / ข้ามรอบ

**บรรทัด 35**

```ts
/** หัวข้อ checklist — คำตอบเป็น true/false เสมอ */
```

คอมเมนต์

**บรรทัด 36**

```ts
export interface InspectionTemplateItem { id: string; order: number; label: string; required: boolean }
```

นิยามหัวข้อ checklist 1 ข้อ: รหัส ลำดับ ชื่อหัวข้อ บังคับตอบไหม

**บรรทัด 37**

```ts
export interface InspectionTemplate { id: string; code: string; name: string; version: number; items: InspectionTemplateItem[] }
```

นิยามแม่แบบ checklist: รหัส รหัสที่คนเรียก ชื่อ เวอร์ชัน และรายการหัวข้อ

**บรรทัด 39**

```ts
/** รอบตรวจ */
```

คอมเมนต์

**บรรทัด 40**

```ts
export interface InspectionOccurrence {
```

เริ่มนิยามรอบตรวจ 1 รอบ

**บรรทัด 41**

```ts
  id: string
```

รหัสรอบตรวจ

**บรรทัด 42**

```ts
  maintenancePlanId: string
```

มาจากแผนไหน

**บรรทัด 43**

```ts
  equipmentId: string
```

อุปกรณ์ที่ต้องตรวจ

**บรรทัด 44**

```ts
  scheduledAt: string
```

วันที่กำหนดตรวจ

**บรรทัด 45**

```ts
  dueAt?: string
```

กำหนดเส้นตาย (ไม่บังคับ)

**บรรทัด 46**

```ts
  status: OccurrenceStatus
```

สถานะ

**บรรทัด 47**

```ts
  assignedTo?: string
```

ช่างที่รับผิดชอบ

**บรรทัด 48**

```ts
  completedAt?: string
```

เวลาที่ตรวจเสร็จ

**บรรทัด 49**

```ts
}
```

ปิดนิยาม
