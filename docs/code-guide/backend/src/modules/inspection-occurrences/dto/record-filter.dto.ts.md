# `backend/src/modules/inspection-occurrences/dto/record-filter.dto.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/dto/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/dto/record-filter.dto.ts`](../../../../../../../backend/src/modules/inspection-occurrences/dto/record-filter.dto.ts)

## ไฟล์นี้ทำอะไร

แบบฟอร์มข้อมูล (DTO) ของ "รอบตรวจ / Request / ปฏิทิน" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/records.controller.ts`](../records.controller.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** ตัวกรองรายการ */
```

คอมเมนต์: ตัวกรองรายการ

**บรรทัด 2**

```ts
export class RecordFilterDto {
```

เริ่มประกาศ class RecordFilterDto (แบบฟอร์มข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 3**

```ts
  deviceId?: string;
```

deviceId — รหัสอุปกรณ์ (ข้อความ, ไม่บังคับ)

**บรรทัด 4**

```ts
  cat?: string;
```

cat — หมวด (ข้อความ, ไม่บังคับ)

**บรรทัด 5**

```ts
  createdBy?: string;
```

createdBy — ผู้สร้าง (ข้อความ, ไม่บังคับ)

**บรรทัด 6**

```ts
  from?: string;
```

from — ตั้งแต่วันที่ (ข้อความ, ไม่บังคับ)

**บรรทัด 7**

```ts
  to?: string;
```

to — ถึงวันที่ (ข้อความ, ไม่บังคับ)

**บรรทัด 8**

```ts
}
```

ปิด class / รูปร่างข้อมูล
