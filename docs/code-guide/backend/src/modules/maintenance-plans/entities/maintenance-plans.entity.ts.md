# `backend/src/modules/maintenance-plans/entities/maintenance-plans.entity.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/maintenance-plans/entities/`](README.md) · ไฟล์จริง: [`backend/src/modules/maintenance-plans/entities/maintenance-plans.entity.ts`](../../../../../../../backend/src/modules/maintenance-plans/entities/maintenance-plans.entity.ts)

## ไฟล์นี้ทำอะไร

รูปร่างข้อมูลของ "แผนบำรุงรักษา" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** แผนบำรุงรักษา */
```

คอมเมนต์: แผนบำรุงรักษา

**บรรทัด 2**

```ts
export interface MaintenancePlansEntity {
```

เริ่มประกาศ รูปร่างข้อมูล MaintenancePlansEntity (รูปร่างข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 3**

```ts
  id: string;
```

id — รหัส (ข้อความ)

**บรรทัด 4**

```ts
  equipmentId: string;
```

equipmentId — รหัสอุปกรณ์ (ข้อความ)

**บรรทัด 5**

```ts
  templateId: string;
```

templateId — รหัสแม่แบบ (ข้อความ)

**บรรทัด 6**

```ts
  recurrenceType: string;
```

recurrenceType — ชนิดรอบตรวจ (ข้อความ)

**บรรทัด 7**

```ts
  interval: number;
```

interval — ทุกกี่หน่วย (ตัวเลข)

**บรรทัด 8**

```ts
  basis: string; // FIXED | COMPLETION_BASED
```

basis — ช่อง basis (ข้อความ) — FIXED | COMPLETION_BASED

**บรรทัด 9**

```ts
  effectiveFrom: Date;
```

effectiveFrom — เริ่มใช้ตั้งแต่ (วันเวลา)

**บรรทัด 10**

```ts
  assignedTeamId?: string;
```

assignedTeamId — ทีมที่รับผิดชอบ (ข้อความ, ไม่บังคับ)

**บรรทัด 11**

```ts
  assignedUserId?: string;
```

assignedUserId — ผู้รับผิดชอบ (ข้อความ, ไม่บังคับ)

**บรรทัด 12**

```ts
  active: boolean;
```

active — ใช้งานได้ไหม (จริง/เท็จ)

**บรรทัด 13**

```ts
  createdAt: Date;
```

createdAt — เวลาที่สร้าง (วันเวลา)

**บรรทัด 14**

```ts
  updatedAt: Date;
```

updatedAt — เวลาที่แก้ไขล่าสุด (วันเวลา)

**บรรทัด 15**

```ts
}
```

ปิด class / รูปร่างข้อมูล
