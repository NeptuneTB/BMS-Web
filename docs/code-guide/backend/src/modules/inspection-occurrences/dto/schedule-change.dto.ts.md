# `backend/src/modules/inspection-occurrences/dto/schedule-change.dto.ts`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/dto/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/dto/schedule-change.dto.ts`](../../../../../../../backend/src/modules/inspection-occurrences/dto/schedule-change.dto.ts) · 44 บรรทัด

## ไฟล์นี้ทำอะไร

แบบฟอร์มขอเลื่อน / ข้ามรอบ, การอนุมัติ / ปฏิเสธ และตัวกรองรายการคำขอ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/enums/approval.enum.ts`](../../../common/enums/approval.enum.ts.md) — `ScheduleChangeType`
- [`packages/shared/src/index.ts`](../../../../../packages/shared/src/index.ts.md) — `YMD_RE`

**ใช้ไลบรารีภายนอก:** `class-transformer`, `class-validator`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/schedule-changes.controller.ts`](../schedule-changes.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/schedule-changes.service.ts`](../schedule-changes.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `trim`

ฟังก์ชัน · [บรรทัด 14](../../../../../../../backend/src/modules/inspection-occurrences/dto/schedule-change.dto.ts#L14)

```ts
const trim = ({ value }: { value: unknown }) =>
```

### `CreateScheduleChangeDto`

Class · export · [บรรทัด 18](../../../../../../../backend/src/modules/inspection-occurrences/dto/schedule-change.dto.ts#L18)

```ts
export class CreateScheduleChangeDto
```

ขอเลื่อน / ข้ามรอบ

### `ReviewScheduleChangeDto`

Class · export · [บรรทัด 34](../../../../../../../backend/src/modules/inspection-occurrences/dto/schedule-change.dto.ts#L34)

```ts
export class ReviewScheduleChangeDto
```

อนุมัติ / ปฏิเสธ

### `ScheduleChangeFilterDto`

Class · export · [บรรทัด 39](../../../../../../../backend/src/modules/inspection-occurrences/dto/schedule-change.dto.ts#L39)

```ts
export class ScheduleChangeFilterDto
```

?status=PENDING
