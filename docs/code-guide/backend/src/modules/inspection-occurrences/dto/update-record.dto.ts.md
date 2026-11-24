# `backend/src/modules/inspection-occurrences/dto/update-record.dto.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/dto/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/dto/update-record.dto.ts`](../../../../../../../backend/src/modules/inspection-occurrences/dto/update-record.dto.ts)

## ไฟล์นี้ทำอะไร

แบบฟอร์มข้อมูล (DTO) ของ "รอบตรวจ / Request / ปฏิทิน" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/records.controller.ts`](../records.controller.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** แก้ไขทีละส่วน (Request / Service Person / Customer / Inspection) */
```

คอมเมนต์: แก้ไขทีละส่วน (Request / Service Person / Customer / Inspection)

**บรรทัด 2**

```ts
export class UpdateRecordDto {
```

เริ่มประกาศ class UpdateRecordDto (แบบฟอร์มข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 3**

```ts
  date?: string;
```

date — วันที่ (ข้อความ, ไม่บังคับ)

**บรรทัด 4**

```ts
  status?: string;
```

status — สถานะ (ข้อความ, ไม่บังคับ)

**บรรทัด 5**

```ts
  service?: string;
```

service — บริการ (ข้อความ, ไม่บังคับ)

**บรรทัด 6**

```ts
  description?: string;
```

description — รายละเอียด (ข้อความ, ไม่บังคับ)

**บรรทัด 7**

```ts
  location?: string;
```

location — ตำแหน่ง (ข้อความ, ไม่บังคับ)

**บรรทัด 8**

```ts
  model?: string;
```

model — รุ่น (ข้อความ, ไม่บังคับ)

**บรรทัด 9**

```ts
  sn?: string;
```

sn — เลขเครื่อง (S/N) (ข้อความ, ไม่บังคับ)

**บรรทัด 10**

```ts
  servicePerson?: Record<string, string>;
```

servicePerson — ผู้ลงนามฝั่งช่าง (ชนิด Record<string, string>, ไม่บังคับ)

**บรรทัด 11**

```ts
  customer?: Record<string, string>;
```

customer — ผู้ลงนามฝั่งลูกค้า (ชนิด Record<string, string>, ไม่บังคับ)

**บรรทัด 12**

```ts
  inspection?: Record<string, unknown>;
```

inspection — ค่าที่กรอกในแบบฟอร์มตรวจ (ชนิด Record<string, unknown>, ไม่บังคับ)

**บรรทัด 13**

```ts
}
```

ปิด class / รูปร่างข้อมูล

**บรรทัด 15**

```ts
/** Duplicate เป็นรายการวันใหม่ */
```

คอมเมนต์: Duplicate เป็นรายการวันใหม่

**บรรทัด 16**

```ts
export class DuplicateRecordDto {
```

เริ่มประกาศ class DuplicateRecordDto (แบบฟอร์มข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 17**

```ts
  date: string;
```

date — วันที่ (ข้อความ)

**บรรทัด 18**

```ts
}
```

ปิด class / รูปร่างข้อมูล
