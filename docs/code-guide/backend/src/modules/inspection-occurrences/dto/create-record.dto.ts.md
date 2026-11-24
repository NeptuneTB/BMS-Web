# `backend/src/modules/inspection-occurrences/dto/create-record.dto.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/dto/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/dto/create-record.dto.ts`](../../../../../../../backend/src/modules/inspection-occurrences/dto/create-record.dto.ts)

## ไฟล์นี้ทำอะไร

แบบฟอร์มข้อมูล (DTO) ของ "รอบตรวจ / Request / ปฏิทิน" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/my-requests.controller.ts`](../my-requests.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/records.controller.ts`](../records.controller.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** เพิ่ม Request (หน้า My Request: Date / Device / Device Name / Service / Location / Description / ยืนยันอัตโนมัติ) */
```

คอมเมนต์: แบบฟอร์มเพิ่ม Request — ช่องตามหน้า My Request รวมถึงการตั้งยืนยันอัตโนมัติ

**บรรทัด 2**

```ts
export class CreateRecordDto {
```

เริ่มประกาศ class CreateRecordDto (แบบฟอร์มข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 3**

```ts
  deviceId: string;
```

deviceId — รหัสอุปกรณ์ (ข้อความ)

**บรรทัด 4**

```ts
  date: string;
```

date — วันที่ (ข้อความ)

**บรรทัด 5**

```ts
  service?: string;
```

service — บริการ (ข้อความ, ไม่บังคับ)

**บรรทัด 6**

```ts
  location?: string;
```

location — ตำแหน่ง (ข้อความ, ไม่บังคับ)

**บรรทัด 7**

```ts
  description?: string;
```

description — รายละเอียด (ข้อความ, ไม่บังคับ)

**บรรทัด 8**

```ts
  status?: string;
```

status — สถานะ (ข้อความ, ไม่บังคับ)

**บรรทัด 9**

```ts
  autoConfirmHours?: number | null; // ยืนยันอัตโนมัติหลังส่งงานกี่ชั่วโมง (ไม่ส่ง / null = ปิด)
```

autoConfirmHours — ยืนยันอัตโนมัติหลังส่งงานกี่ชั่วโมง (ตัวเลข, ไม่บังคับ — ไม่ส่งหรือ null = ปิด ให้ Admin ยืนยันเอง)

**บรรทัด 10**

```ts
}
```

ปิด class / รูปร่างข้อมูล
