# `backend/src/common/enums/approval.enum.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/enums/`](README.md) · ไฟล์จริง: [`backend/src/common/enums/approval.enum.ts`](../../../../../../backend/src/common/enums/approval.enum.ts) · 15 บรรทัด

## ไฟล์นี้ทำอะไร

ตัวเลือกสถานะการอนุมัติ (รอ / อนุมัติ / ปฏิเสธ) และชนิดคำขอเปลี่ยนรอบ (เลื่อน / ข้าม)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/dto/schedule-change.dto.ts`](../../modules/inspection-occurrences/dto/schedule-change.dto.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ApprovalStatus`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 2](../../../../../../backend/src/common/enums/approval.enum.ts#L2)

```ts
export const ApprovalStatus = {
```

สถานะการอนุมัติของ Admin (ผลตรวจ / คำขอเลื่อน-ข้ามรอบ / การปิด Work Order)

### `ApprovalStatus`

ชนิดข้อมูล (type) · export · [บรรทัด 7](../../../../../../backend/src/common/enums/approval.enum.ts#L7)

```ts
export type ApprovalStatus = (typeof ApprovalStatus)[keyof typeof ApprovalStatus];
```

### `ScheduleChangeType`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 10](../../../../../../backend/src/common/enums/approval.enum.ts#L10)

```ts
export const ScheduleChangeType = {
```

คำขอเปลี่ยนกำหนดรอบตรวจที่ Technician ส่งให้ Admin อนุมัติ

### `ScheduleChangeType`

ชนิดข้อมูล (type) · export · [บรรทัด 14](../../../../../../backend/src/common/enums/approval.enum.ts#L14)

```ts
export type ScheduleChangeType = (typeof ScheduleChangeType)[keyof typeof ScheduleChangeType];
```
