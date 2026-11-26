# `backend/src/common/enums/record-status.enum.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/enums/`](README.md) · ไฟล์จริง: [`backend/src/common/enums/record-status.enum.ts`](../../../../../../backend/src/common/enums/record-status.enum.ts) · 22 บรรทัด

## ไฟล์นี้ทำอะไร

สถานะของ Request (รอดำเนินการ → กำลังดำเนินการ → รอการยืนยัน → เสร็จสิ้น ฯลฯ) และกลุ่มสถานะ "ยังค้าง" / "ปิดรอบแล้ว"

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/dashboard/dashboard.service.ts`](../../modules/dashboard/dashboard.service.ts.md)
- [`backend/src/modules/inspection-occurrences/dto/update-record.dto.ts`](../../modules/inspection-occurrences/dto/update-record.dto.ts.md)
- [`backend/src/modules/inspection-occurrences/entities/record.entity.ts`](../../modules/inspection-occurrences/entities/record.entity.ts.md)
- [`backend/src/modules/inspection-occurrences/records.service.ts`](../../modules/inspection-occurrences/records.service.ts.md)
- [`backend/src/modules/inspection-occurrences/recurrence.service.ts`](../../modules/inspection-occurrences/recurrence.service.ts.md)
- [`backend/src/modules/inspection-occurrences/schedule-changes.service.ts`](../../modules/inspection-occurrences/schedule-changes.service.ts.md)
- [`backend/src/modules/notifications/notification-generator.service.ts`](../../modules/notifications/notification-generator.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `RecordStatus`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 2](../../../../../../backend/src/common/enums/record-status.enum.ts#L2)

```ts
export const RecordStatus = {
```

สถานะงาน (Work Status)

### `RecordStatus`

ชนิดข้อมูล (type) · export · [บรรทัด 10](../../../../../../backend/src/common/enums/record-status.enum.ts#L10)

```ts
export type RecordStatus = (typeof RecordStatus)[keyof typeof RecordStatus];
```

### `OPEN_RECORD_STATUSES`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 13](../../../../../../backend/src/common/enums/record-status.enum.ts#L13)

```ts
export const OPEN_RECORD_STATUSES: RecordStatus[] = [
```

สถานะที่ยังต้องทำงาน (นับเป็นงานค้าง / ใช้แจ้งเตือนใกล้ถึงกำหนด / เลยกำหนด)

### `CLOSED_ROUND_STATUSES`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 18](../../../../../../backend/src/common/enums/record-status.enum.ts#L18)

```ts
export const CLOSED_ROUND_STATUSES: RecordStatus[] = [
```

สถานะปิดรอบแล้ว → สร้างรอบถัดไป (ถ้าตั้งรอบไว้)
