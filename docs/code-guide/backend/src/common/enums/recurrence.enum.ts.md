# `backend/src/common/enums/recurrence.enum.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/enums/`](README.md) · ไฟล์จริง: [`backend/src/common/enums/recurrence.enum.ts`](../../../../../../backend/src/common/enums/recurrence.enum.ts) · 9 บรรทัด

## ไฟล์นี้ทำอะไร

หน่วยของรอบตรวจซ้ำ (วัน / สัปดาห์ / เดือน / ปี)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/dto/create-record.dto.ts`](../../modules/inspection-occurrences/dto/create-record.dto.ts.md)
- [`backend/src/modules/inspection-occurrences/dto/update-record.dto.ts`](../../modules/inspection-occurrences/dto/update-record.dto.ts.md)
- [`backend/src/modules/inspection-occurrences/entities/record.entity.ts`](../../modules/inspection-occurrences/entities/record.entity.ts.md)
- [`backend/src/modules/inspection-occurrences/records.service.ts`](../../modules/inspection-occurrences/records.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `RecurrenceUnit`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 2](../../../../../../backend/src/common/enums/recurrence.enum.ts#L2)

```ts
export const RecurrenceUnit = {
```

หน่วยของรอบตรวจ — ผู้สร้างเลือกตอนสร้าง Request; รอบถัดไปนับจากวันที่กำหนดไว้เสมอ (ไม่นับจากวันที่ตรวจเสร็จ)

### `RecurrenceUnit`

ชนิดข้อมูล (type) · export · [บรรทัด 8](../../../../../../backend/src/common/enums/recurrence.enum.ts#L8)

```ts
export type RecurrenceUnit = (typeof RecurrenceUnit)[keyof typeof RecurrenceUnit];
```
