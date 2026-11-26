# `backend/src/modules/inspection-occurrences/dto/create-record.dto.ts`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/dto/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/dto/create-record.dto.ts`](../../../../../../../backend/src/modules/inspection-occurrences/dto/create-record.dto.ts) · 53 บรรทัด

## ไฟล์นี้ทำอะไร

แบบฟอร์มเพิ่ม Request: วันที่ อุปกรณ์ Service ตำแหน่ง รายละเอียด เวลายืนยันอัตโนมัติ และรอบตรวจซ้ำ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`packages/shared/src/index.ts`](../../../../../packages/shared/src/index.ts.md) — `MAX_AUTO_CONFIRM_HOURS`, `MAX_RECURRENCE_INTERVAL`, `YMD_RE`
- [`backend/src/common/enums/recurrence.enum.ts`](../../../common/enums/recurrence.enum.ts.md) — `RecurrenceUnit`

**ใช้ไลบรารีภายนอก:** `class-transformer`, `class-validator`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/my-requests.controller.ts`](../my-requests.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/records.controller.ts`](../records.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/records.service.ts`](../records.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `trim`

ฟังก์ชัน · [บรรทัด 19](../../../../../../../backend/src/modules/inspection-occurrences/dto/create-record.dto.ts#L19)

```ts
const trim = ({ value }: { value: unknown }) =>
```

### `CreateRecordDto`

Class · export · [บรรทัด 23](../../../../../../../backend/src/modules/inspection-occurrences/dto/create-record.dto.ts#L23)

```ts
export class CreateRecordDto
```

เพิ่ม Request (Date / Device / Service / Location / Description / ยืนยันอัตโนมัติ)
