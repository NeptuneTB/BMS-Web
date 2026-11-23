# `backend/src/modules/inspection-occurrences/dto/create-record.dto.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/dto/create-record.dto.ts`](../../../../../../../../backend/src/modules/inspection-occurrences/dto/create-record.dto.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

แบบฟอร์มข้อมูล (DTO) ของ "รอบตรวจ / Request / ปฏิทิน" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (12 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 13**

```ts
/** เพิ่ม Request (หน้า My Request: Date / Device / Device Name / Service / Location / Description) */
```

คอมเมนต์: เพิ่ม Request (หน้า My Request: Date / Device / Device Name / Service / Location / Description)

**บรรทัด 14**

```ts
export class CreateRecordDto {
```

เริ่มประกาศ class CreateRecordDto (แบบฟอร์มข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 15**

```ts
  deviceId: string;
```

deviceId — รหัสอุปกรณ์ (ข้อความ)

**บรรทัด 16**

```ts
  date: string;
```

date — วันที่ (ข้อความ)

**บรรทัด 17**

```ts
  service?: string;
```

service — บริการ (ข้อความ, ไม่บังคับ)

**บรรทัด 18**

```ts
  location?: string;
```

location — ตำแหน่ง (ข้อความ, ไม่บังคับ)

**บรรทัด 19**

```ts
  description?: string;
```

description — รายละเอียด (ข้อความ, ไม่บังคับ)

**บรรทัด 20**

```ts
  status?: string;
```

status — สถานะ (ข้อความ, ไม่บังคับ)

**บรรทัด 21**

```ts
}
```

ปิด class / รูปร่างข้อมูล
