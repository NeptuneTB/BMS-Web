# `frontend/src/types/inspection.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/types/`](README.md) · ไฟล์จริง: [`frontend/src/types/inspection.ts`](../../../../../frontend/src/types/inspection.ts)

## ไฟล์นี้ทำอะไร

นิยามรอบตรวจ ผลตรวจ การอนุมัติ และคำขอเปลี่ยนกำหนด (ตาม architecture — ยังไม่มีหน้าที่ใช้จริง) ค่าที่แสดงเป็นภาษาไทย

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
export type OccurrenceStatus =
```

เริ่มนิยามสถานะรอบตรวจ

**บรรทัด 2**

```ts
  | 'วางแผนแล้ว'     // PLANNED
```

วางแผนแล้ว (สร้างรอบล่วงหน้าแล้ว)

**บรรทัด 3**

```ts
  | 'มอบหมายแล้ว'    // ASSIGNED
```

มอบหมายแล้ว (มีช่างรับผิดชอบ)

**บรรทัด 4**

```ts
  | 'กำลังดำเนินการ' // IN_PROGRESS
```

กำลังดำเนินการ

**บรรทัด 5**

```ts
  | 'รออนุมัติ'      // PENDING_APPROVAL (ส่งผลตรวจแล้ว รอ Admin อนุมัติ)
```

รออนุมัติ (ช่างส่งผลแล้ว รอ Admin)

**บรรทัด 6**

```ts
  | 'เสร็จสิ้น'      // COMPLETED
```

เสร็จสิ้น

**บรรทัด 7**

```ts
  | 'เลยกำหนด'      // OVERDUE
```

เลยกำหนด

**บรรทัด 8**

```ts
  | 'ยกเลิก'         // CANCELLED
```

ยกเลิก

**บรรทัด 9**

```ts
  | 'ข้าม'           // SKIPPED
```

ข้าม (ข้ามรอบนี้ที่ได้รับอนุมัติ)

**บรรทัด 10**

```ts
/** ผลตรวจแต่ละหัวข้อของ checklist เป็น true/false เท่านั้น — แสดงผลด้วย CHECK_RESULT_LABEL */
```

คอมเมนต์

**บรรทัด 11**

```ts
export type CheckResult = boolean
```

ผลตรวจแต่ละหัวข้อเป็น true (ผ่าน) หรือ false (ไม่ผ่าน) เท่านั้น

**บรรทัด 12**

```ts
export const CHECK_RESULT_LABEL: Record<'true' | 'false', string> = { true: 'ผ่าน', false: 'ไม่ผ่าน' }
```

คำที่ใช้แสดงผล: true → "ผ่าน", false → "ไม่ผ่าน"

**บรรทัด 14**

```ts
/** สถานะการอนุมัติของ Admin (ผลตรวจ / คำขอเลื่อน-ข้ามรอบ / การปิด Work Order) */
```

คอมเมนต์

**บรรทัด 15–18**

```ts
export type ApprovalStatus =
  | 'รออนุมัติ'   // PENDING
  | 'อนุมัติแล้ว' // APPROVED
  | 'ไม่อนุมัติ'  // REJECTED
```

สถานะการอนุมัติ: รออนุมัติ / อนุมัติแล้ว / ไม่อนุมัติ

**บรรทัด 20**

```ts
/** คำขอเปลี่ยนกำหนดรอบตรวจ (Technician ส่ง, Admin อนุมัติ) */
```

คอมเมนต์

**บรรทัด 21–23**

```ts
export type ScheduleChangeType =
  | 'เลื่อนกำหนด' // POSTPONE
  | 'ข้ามรอบ'     // SKIP
```

ชนิดคำขอเปลี่ยนกำหนด: เลื่อนกำหนด / ข้ามรอบ

**บรรทัด 25**

```ts
/** หัวข้อ checklist — คำตอบเป็น true/false เสมอ */
```

คอมเมนต์

**บรรทัด 26**

```ts
export interface InspectionTemplateItem { id: string; order: number; label: string; required: boolean }
```

นิยามหัวข้อ checklist 1 ข้อ: รหัส ลำดับ ชื่อหัวข้อ บังคับตอบไหม

**บรรทัด 27**

```ts
export interface InspectionTemplate { id: string; code: string; name: string; version: number; items: InspectionTemplateItem[] }
```

นิยามแม่แบบ checklist: รหัส รหัสที่คนเรียก ชื่อ เวอร์ชัน และรายการหัวข้อ

**บรรทัด 29**

```ts
/** รอบตรวจ */
```

คอมเมนต์

**บรรทัด 30**

```ts
export interface InspectionOccurrence {
```

เริ่มนิยามรอบตรวจ 1 รอบ

**บรรทัด 31**

```ts
  id: string
```

รหัสรอบตรวจ

**บรรทัด 32**

```ts
  maintenancePlanId: string
```

มาจากแผนไหน

**บรรทัด 33**

```ts
  equipmentId: string
```

อุปกรณ์ที่ต้องตรวจ

**บรรทัด 34**

```ts
  scheduledAt: string
```

วันที่กำหนดตรวจ

**บรรทัด 35**

```ts
  dueAt?: string
```

กำหนดเส้นตาย (ไม่บังคับ)

**บรรทัด 36**

```ts
  status: OccurrenceStatus
```

สถานะ

**บรรทัด 37**

```ts
  assignedTo?: string
```

ช่างที่รับผิดชอบ

**บรรทัด 38**

```ts
  completedAt?: string
```

เวลาที่ตรวจเสร็จ

**บรรทัด 39**

```ts
}
```

ปิดนิยาม
