# `backend/src/modules/work-orders/entities/work-orders.entity.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/work-orders/entities/`](README.md) · ไฟล์จริง: [`backend/src/modules/work-orders/entities/work-orders.entity.ts`](../../../../../../../backend/src/modules/work-orders/entities/work-orders.entity.ts)

## ไฟล์นี้ทำอะไร

รูปร่างข้อมูลของ "งานซ่อม (Work Order)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** Work Order */
```

คอมเมนต์: Work Order

**บรรทัด 2**

```ts
export interface WorkOrdersEntity {
```

เริ่มประกาศ รูปร่างข้อมูล WorkOrdersEntity (รูปร่างข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 3**

```ts
  id: string;
```

id — รหัส (ข้อความ)

**บรรทัด 4**

```ts
  code: string;
```

code — รหัสที่คนใช้เรียก (ข้อความ)

**บรรทัด 5**

```ts
  equipmentId: string;
```

equipmentId — รหัสอุปกรณ์ (ข้อความ)

**บรรทัด 6**

```ts
  occurrenceId?: string;
```

occurrenceId — รหัสรอบตรวจ (ข้อความ, ไม่บังคับ)

**บรรทัด 7**

```ts
  title: string;
```

title — หัวเรื่อง (ข้อความ)

**บรรทัด 8**

```ts
  description: string;
```

description — รายละเอียด (ข้อความ)

**บรรทัด 9**

```ts
  priority: string; // WorkOrderPriority
```

priority — ความเร่งด่วน (ข้อความ) — WorkOrderPriority

**บรรทัด 10**

```ts
  status: string; // WorkOrderStatus
```

status — สถานะ (ข้อความ) — WorkOrderStatus

**บรรทัด 11**

```ts
  assignedTo?: string;
```

assignedTo — ผู้รับผิดชอบ (ข้อความ, ไม่บังคับ)

**บรรทัด 12**

```ts
  requestedBy: string;
```

requestedBy — ผู้แจ้ง (ข้อความ)

**บรรทัด 13**

```ts
  dueAt?: Date;
```

dueAt — กำหนดเสร็จ (วันเวลา, ไม่บังคับ)

**บรรทัด 14**

```ts
  closedAt?: Date;
```

closedAt — เวลาที่ปิดงาน (วันเวลา, ไม่บังคับ)

**บรรทัด 15**

```ts
  createdAt: Date;
```

createdAt — เวลาที่สร้าง (วันเวลา)

**บรรทัด 16**

```ts
  updatedAt: Date;
```

updatedAt — เวลาที่แก้ไขล่าสุด (วันเวลา)

**บรรทัด 17**

```ts
}
```

ปิด class / รูปร่างข้อมูล
