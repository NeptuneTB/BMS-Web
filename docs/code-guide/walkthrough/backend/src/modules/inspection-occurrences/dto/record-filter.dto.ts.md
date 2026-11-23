# `backend/src/modules/inspection-occurrences/dto/record-filter.dto.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/dto/record-filter.dto.ts`](../../../../../../../../backend/src/modules/inspection-occurrences/dto/record-filter.dto.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

แบบฟอร์มข้อมูล (DTO) ของ "รอบตรวจ / Request / ปฏิทิน" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (11 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 12**

```ts
/** ตัวกรองรายการ */
```

คอมเมนต์: ตัวกรองรายการ

**บรรทัด 13**

```ts
export class RecordFilterDto {
```

เริ่มประกาศ class RecordFilterDto (แบบฟอร์มข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 14**

```ts
  deviceId?: string;
```

deviceId — รหัสอุปกรณ์ (ข้อความ, ไม่บังคับ)

**บรรทัด 15**

```ts
  cat?: string;
```

cat — หมวด (ข้อความ, ไม่บังคับ)

**บรรทัด 16**

```ts
  createdBy?: string;
```

createdBy — ผู้สร้าง (ข้อความ, ไม่บังคับ)

**บรรทัด 17**

```ts
  from?: string;
```

from — ตั้งแต่วันที่ (ข้อความ, ไม่บังคับ)

**บรรทัด 18**

```ts
  to?: string;
```

to — ถึงวันที่ (ข้อความ, ไม่บังคับ)

**บรรทัด 19**

```ts
}
```

ปิด class / รูปร่างข้อมูล
