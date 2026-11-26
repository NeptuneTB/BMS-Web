# `backend/src/modules/inspection-occurrences/dto/update-record.dto.ts`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/dto/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/dto/update-record.dto.ts`](../../../../../../../backend/src/modules/inspection-occurrences/dto/update-record.dto.ts) · 85 บรรทัด

## ไฟล์นี้ทำอะไร

แบบฟอร์มแก้ไขแต่ละส่วนของ Request (Request, Inspection, ผู้ลงนาม), Duplicate และส่งงานกลับแก้ไข

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/enums/record-status.enum.ts`](../../../common/enums/record-status.enum.ts.md) — `RecordStatus`
- [`backend/src/common/enums/recurrence.enum.ts`](../../../common/enums/recurrence.enum.ts.md) — `RecurrenceUnit`
- [`packages/shared/src/index.ts`](../../../../../packages/shared/src/index.ts.md) — `MAX_AUTO_CONFIRM_HOURS`, `MAX_RECURRENCE_INTERVAL`, `YMD_RE`

**ใช้ไลบรารีภายนอก:** `class-transformer`, `class-validator`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/records.controller.ts`](../records.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/records.service.ts`](../records.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `trim`

ฟังก์ชัน · [บรรทัด 21](../../../../../../../backend/src/modules/inspection-occurrences/dto/update-record.dto.ts#L21)

```ts
const trim = ({ value }: { value: unknown }) =>
```

### `UpdateRequestSectionDto`

Class · export · [บรรทัด 25](../../../../../../../backend/src/modules/inspection-occurrences/dto/update-record.dto.ts#L25)

```ts
export class UpdateRequestSectionDto
```

ส่วน Request ในแผงรายละเอียด (Model / S/N แก้ผ่าน PATCH /equipment/:id)

### `SignatureBlockDto`

Class · export · [บรรทัด 63](../../../../../../../backend/src/modules/inspection-occurrences/dto/update-record.dto.ts#L63)

```ts
export class SignatureBlockDto
```

ผู้ลงนาม (Service Person / Customer)

### `DuplicateRecordDto`

Class · export · [บรรทัด 77](../../../../../../../backend/src/modules/inspection-occurrences/dto/update-record.dto.ts#L77)

```ts
export class DuplicateRecordDto
```

Duplicate เป็นรายการวันใหม่

### `RejectRecordDto`

Class · export · [บรรทัด 82](../../../../../../../backend/src/modules/inspection-occurrences/dto/update-record.dto.ts#L82)

```ts
export class RejectRecordDto
```

ส่งงานกลับ
