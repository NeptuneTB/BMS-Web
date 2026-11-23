# `backend/src/modules/inspection-occurrences/dto/update-record.dto.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/dto/update-record.dto.ts`](../../../../../../../../backend/src/modules/inspection-occurrences/dto/update-record.dto.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

แบบฟอร์มข้อมูล (DTO) ของ "รอบตรวจ / Request / ปฏิทิน" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (11 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 12**

```ts
/** แก้ไขทีละส่วน (Request / Service Person / Customer / Inspection) */
```

คอมเมนต์: แก้ไขทีละส่วน (Request / Service Person / Customer / Inspection)

**บรรทัด 13**

```ts
export class UpdateRecordDto {
```

เริ่มประกาศ class UpdateRecordDto (แบบฟอร์มข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 14**

```ts
  date?: string;
```

date — วันที่ (ข้อความ, ไม่บังคับ)

**บรรทัด 15**

```ts
  status?: string;
```

status — สถานะ (ข้อความ, ไม่บังคับ)

**บรรทัด 16**

```ts
  service?: string;
```

service — บริการ (ข้อความ, ไม่บังคับ)

**บรรทัด 17**

```ts
  description?: string;
```

description — รายละเอียด (ข้อความ, ไม่บังคับ)

**บรรทัด 18**

```ts
  location?: string;
```

location — ตำแหน่ง (ข้อความ, ไม่บังคับ)

**บรรทัด 19**

```ts
  model?: string;
```

model — รุ่น (ข้อความ, ไม่บังคับ)

**บรรทัด 20**

```ts
  sn?: string;
```

sn — เลขเครื่อง (S/N) (ข้อความ, ไม่บังคับ)

**บรรทัด 21**

```ts
  servicePerson?: Record<string, string>;
```

servicePerson — ผู้ลงนามฝั่งช่าง (ชนิด Record<string, string>, ไม่บังคับ)

**บรรทัด 22**

```ts
  customer?: Record<string, string>;
```

customer — ผู้ลงนามฝั่งลูกค้า (ชนิด Record<string, string>, ไม่บังคับ)

**บรรทัด 23**

```ts
  inspection?: Record<string, unknown>;
```

inspection — ค่าที่กรอกในแบบฟอร์มตรวจ (ชนิด Record<string, unknown>, ไม่บังคับ)

**บรรทัด 24**

```ts
}
```

ปิด class / รูปร่างข้อมูล

**บรรทัด 26**

```ts
/** Duplicate เป็นรายการวันใหม่ */
```

คอมเมนต์: Duplicate เป็นรายการวันใหม่

**บรรทัด 27**

```ts
export class DuplicateRecordDto {
```

เริ่มประกาศ class DuplicateRecordDto (แบบฟอร์มข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 28**

```ts
  date: string;
```

date — วันที่ (ข้อความ)

**บรรทัด 29**

```ts
}
```

ปิด class / รูปร่างข้อมูล
