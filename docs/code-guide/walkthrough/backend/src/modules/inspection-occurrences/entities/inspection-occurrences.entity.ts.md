# `backend/src/modules/inspection-occurrences/entities/inspection-occurrences.entity.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/entities/inspection-occurrences.entity.ts`](../../../../../../../../backend/src/modules/inspection-occurrences/entities/inspection-occurrences.entity.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

รูปร่างข้อมูลของ "รอบตรวจ / Request / ปฏิทิน" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
/** รอบตรวจ */
```

คอมเมนต์: รอบตรวจ

**บรรทัด 12**

```ts
export interface InspectionOccurrencesEntity {
```

เริ่มประกาศ รูปร่างข้อมูล InspectionOccurrencesEntity (รูปร่างข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 13**

```ts
  id: string;
```

id — รหัส (ข้อความ)

**บรรทัด 14**

```ts
  maintenancePlanId: string;
```

maintenancePlanId — รหัสแผน (ข้อความ)

**บรรทัด 15**

```ts
  equipmentId: string;
```

equipmentId — รหัสอุปกรณ์ (ข้อความ)

**บรรทัด 16**

```ts
  scheduledAt: Date;
```

scheduledAt — วันเวลาที่กำหนดตรวจ (วันเวลา)

**บรรทัด 17**

```ts
  dueAt?: Date;
```

dueAt — กำหนดเสร็จ (วันเวลา, ไม่บังคับ)

**บรรทัด 18**

```ts
  status: string; // OccurrenceStatus
```

status — สถานะ (ข้อความ) — OccurrenceStatus

**บรรทัด 19**

```ts
  assignedTo?: string;
```

assignedTo — ผู้รับผิดชอบ (ข้อความ, ไม่บังคับ)

**บรรทัด 20**

```ts
  generatedAt: Date;
```

generatedAt — ช่อง generatedAt (วันเวลา)

**บรรทัด 21**

```ts
  completedAt?: Date;
```

completedAt — เวลาที่ตรวจเสร็จ (วันเวลา, ไม่บังคับ)

**บรรทัด 22**

```ts
  createdAt: Date;
```

createdAt — เวลาที่สร้าง (วันเวลา)

**บรรทัด 23**

```ts
  updatedAt: Date;
```

updatedAt — เวลาที่แก้ไขล่าสุด (วันเวลา)

**บรรทัด 24**

```ts
}
```

ปิด class / รูปร่างข้อมูล
