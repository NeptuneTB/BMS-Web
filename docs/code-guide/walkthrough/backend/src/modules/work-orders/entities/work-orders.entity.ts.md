# `backend/src/modules/work-orders/entities/work-orders.entity.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/work-orders/entities/work-orders.entity.ts`](../../../../../../../../backend/src/modules/work-orders/entities/work-orders.entity.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

รูปร่างข้อมูลของ "งานซ่อม (Work Order)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
/** Work Order */
```

คอมเมนต์: Work Order

**บรรทัด 11**

```ts
export interface WorkOrdersEntity {
```

เริ่มประกาศ รูปร่างข้อมูล WorkOrdersEntity (รูปร่างข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 12**

```ts
  id: string;
```

id — รหัส (ข้อความ)

**บรรทัด 13**

```ts
  code: string;
```

code — รหัสที่คนใช้เรียก (ข้อความ)

**บรรทัด 14**

```ts
  equipmentId: string;
```

equipmentId — รหัสอุปกรณ์ (ข้อความ)

**บรรทัด 15**

```ts
  occurrenceId?: string;
```

occurrenceId — รหัสรอบตรวจ (ข้อความ, ไม่บังคับ)

**บรรทัด 16**

```ts
  title: string;
```

title — หัวเรื่อง (ข้อความ)

**บรรทัด 17**

```ts
  description: string;
```

description — รายละเอียด (ข้อความ)

**บรรทัด 18**

```ts
  priority: string; // WorkOrderPriority
```

priority — ความเร่งด่วน (ข้อความ) — WorkOrderPriority

**บรรทัด 19**

```ts
  status: string; // WorkOrderStatus
```

status — สถานะ (ข้อความ) — WorkOrderStatus

**บรรทัด 20**

```ts
  assignedTo?: string;
```

assignedTo — ผู้รับผิดชอบ (ข้อความ, ไม่บังคับ)

**บรรทัด 21**

```ts
  requestedBy: string;
```

requestedBy — ผู้แจ้ง (ข้อความ)

**บรรทัด 22**

```ts
  dueAt?: Date;
```

dueAt — กำหนดเสร็จ (วันเวลา, ไม่บังคับ)

**บรรทัด 23**

```ts
  closedAt?: Date;
```

closedAt — เวลาที่ปิดงาน (วันเวลา, ไม่บังคับ)

**บรรทัด 24**

```ts
  createdAt: Date;
```

createdAt — เวลาที่สร้าง (วันเวลา)

**บรรทัด 25**

```ts
  updatedAt: Date;
```

updatedAt — เวลาที่แก้ไขล่าสุด (วันเวลา)

**บรรทัด 26**

```ts
}
```

ปิด class / รูปร่างข้อมูล
