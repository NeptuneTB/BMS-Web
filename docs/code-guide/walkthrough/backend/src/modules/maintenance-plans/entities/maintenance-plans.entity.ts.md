# `backend/src/modules/maintenance-plans/entities/maintenance-plans.entity.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/maintenance-plans/entities/maintenance-plans.entity.ts`](../../../../../../../../backend/src/modules/maintenance-plans/entities/maintenance-plans.entity.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

รูปร่างข้อมูลของ "แผนบำรุงรักษา" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
/** แผนบำรุงรักษา */
```

คอมเมนต์: แผนบำรุงรักษา

**บรรทัด 11**

```ts
export interface MaintenancePlansEntity {
```

เริ่มประกาศ รูปร่างข้อมูล MaintenancePlansEntity (รูปร่างข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 12**

```ts
  id: string;
```

id — รหัส (ข้อความ)

**บรรทัด 13**

```ts
  equipmentId: string;
```

equipmentId — รหัสอุปกรณ์ (ข้อความ)

**บรรทัด 14**

```ts
  templateId: string;
```

templateId — รหัสแม่แบบ (ข้อความ)

**บรรทัด 15**

```ts
  recurrenceType: string;
```

recurrenceType — ชนิดรอบตรวจ (ข้อความ)

**บรรทัด 16**

```ts
  interval: number;
```

interval — ทุกกี่หน่วย (ตัวเลข)

**บรรทัด 17**

```ts
  basis: string; // FIXED | COMPLETION_BASED
```

basis — ช่อง basis (ข้อความ) — FIXED | COMPLETION_BASED

**บรรทัด 18**

```ts
  effectiveFrom: Date;
```

effectiveFrom — เริ่มใช้ตั้งแต่ (วันเวลา)

**บรรทัด 19**

```ts
  assignedTeamId?: string;
```

assignedTeamId — ทีมที่รับผิดชอบ (ข้อความ, ไม่บังคับ)

**บรรทัด 20**

```ts
  assignedUserId?: string;
```

assignedUserId — ผู้รับผิดชอบ (ข้อความ, ไม่บังคับ)

**บรรทัด 21**

```ts
  active: boolean;
```

active — ใช้งานได้ไหม (จริง/เท็จ)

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
