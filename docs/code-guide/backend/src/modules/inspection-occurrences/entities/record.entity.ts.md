# `backend/src/modules/inspection-occurrences/entities/record.entity.ts`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/entities/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/entities/record.entity.ts`](../../../../../../../backend/src/modules/inspection-occurrences/entities/record.entity.ts) · 83 บรรทัด

## ไฟล์นี้ทำอะไร

รูปแบบข้อมูล Request ที่ส่งให้หน้าเว็บ: รายการเต็ม / แบบย่อ, ผู้ลงนาม, ไฟล์แนบ, งานที่กำลังจะมาถึง, คำขอเลื่อน/ข้ามรอบ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/enums/record-status.enum.ts`](../../../common/enums/record-status.enum.ts.md) — `RecordStatus`
- [`backend/src/common/enums/recurrence.enum.ts`](../../../common/enums/recurrence.enum.ts.md) — `RecurrenceUnit`
- [`backend/src/modules/equipment/entities/equipment.entity.ts`](../../equipment/entities/equipment.entity.ts.md) — `Equipment`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/record.mapper.ts`](../record.mapper.ts.md)
- [`backend/src/modules/inspection-occurrences/records.service.ts`](../records.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `SignatureBlock`

ชนิดข้อมูล (type) · export · [บรรทัด 6](../../../../../../../backend/src/modules/inspection-occurrences/entities/record.entity.ts#L6)

```ts
export interface SignatureBlock {
```

ผู้ลงนาม (Service Person / Customer)

### `AttachmentInfo`

ชนิดข้อมูล (type) · export · [บรรทัด 14](../../../../../../../backend/src/modules/inspection-occurrences/entities/record.entity.ts#L14)

```ts
export interface AttachmentInfo {
```

ไฟล์แนบแบบย่อ (หน้าเว็บสร้าง URL เองจาก id)

### `MaintenanceRecord`

ชนิดข้อมูล (type) · export · [บรรทัด 22](../../../../../../../backend/src/modules/inspection-occurrences/entities/record.entity.ts#L22)

```ts
export interface MaintenanceRecord {
```

รายการ Request / งานตรวจสอบ 1 รายการ (เวลาเป็น ms ตั้งแต่ epoch) — สถานะเป็นรหัส หน้าเว็บแปลงเป็นภาษาไทย

### `RecordSummary`

ชนิดข้อมูล (type) · export · [บรรทัด 49](../../../../../../../backend/src/modules/inspection-occurrences/entities/record.entity.ts#L49)

```ts
export interface RecordSummary {
```

รายการแบบย่อ + อุปกรณ์ (Home / My Request / ปฏิทิน)

### `NotificationItem`

ชนิดข้อมูล (type) · export · [บรรทัด 59](../../../../../../../backend/src/modules/inspection-occurrences/entities/record.entity.ts#L59)

```ts
export interface NotificationItem {
```

รายการแจ้งเตือนในกระดิ่ง / งานที่กำลังจะมาถึง

### `ScheduleChangeInfo`

ชนิดข้อมูล (type) · export · [บรรทัด 69](../../../../../../../backend/src/modules/inspection-occurrences/entities/record.entity.ts#L69)

```ts
export interface ScheduleChangeInfo {
```

คำขอเลื่อน / ข้ามรอบ
