# `backend/src/modules/inspection-occurrences/entities/inspection-occurrences.entity.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/entities/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/entities/inspection-occurrences.entity.ts`](../../../../../../../backend/src/modules/inspection-occurrences/entities/inspection-occurrences.entity.ts)

## ไฟล์นี้ทำอะไร

รูปร่างข้อมูลของ "รอบตรวจ / Request / ปฏิทิน" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** รอบตรวจ */
```

คอมเมนต์: รอบตรวจ

**บรรทัด 2**

```ts
export interface InspectionOccurrencesEntity {
```

เริ่มประกาศ รูปร่างข้อมูล InspectionOccurrencesEntity (รูปร่างข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 3**

```ts
  id: string;
```

id — รหัส (ข้อความ)

**บรรทัด 4**

```ts
  maintenancePlanId: string;
```

maintenancePlanId — รหัสแผน (ข้อความ)

**บรรทัด 5**

```ts
  equipmentId: string;
```

equipmentId — รหัสอุปกรณ์ (ข้อความ)

**บรรทัด 6**

```ts
  scheduledAt: Date;
```

scheduledAt — วันเวลาที่กำหนดตรวจ (วันเวลา)

**บรรทัด 7**

```ts
  dueAt?: Date;
```

dueAt — กำหนดเสร็จ (วันเวลา, ไม่บังคับ)

**บรรทัด 8**

```ts
  status: string; // OccurrenceStatus
```

status — สถานะ (ข้อความ) — OccurrenceStatus

**บรรทัด 9**

```ts
  assignedTo?: string;
```

assignedTo — ผู้รับผิดชอบ (ข้อความ, ไม่บังคับ)

**บรรทัด 10**

```ts
  generatedAt: Date;
```

generatedAt — ช่อง generatedAt (วันเวลา)

**บรรทัด 11**

```ts
  completedAt?: Date;
```

completedAt — เวลาที่ตรวจเสร็จ (วันเวลา, ไม่บังคับ)

**บรรทัด 12**

```ts
  createdAt: Date;
```

createdAt — เวลาที่สร้าง (วันเวลา)

**บรรทัด 13**

```ts
  updatedAt: Date;
```

updatedAt — เวลาที่แก้ไขล่าสุด (วันเวลา)

**บรรทัด 14**

```ts
}
```

ปิด class / รูปร่างข้อมูล
