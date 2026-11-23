# `backend/src/modules/audit-logs/entities/audit-logs.entity.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/audit-logs/entities/audit-logs.entity.ts`](../../../../../../../../backend/src/modules/audit-logs/entities/audit-logs.entity.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

รูปร่างข้อมูลของ "บันทึกการใช้งาน" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
/** Audit Log */
```

คอมเมนต์: Audit Log

**บรรทัด 12**

```ts
export interface AuditLogsEntity {
```

เริ่มประกาศ รูปร่างข้อมูล AuditLogsEntity (รูปร่างข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 13**

```ts
  id: string;
```

id — รหัส (ข้อความ)

**บรรทัด 14**

```ts
  actorId: string;
```

actorId — ผู้ที่ทำรายการ (ข้อความ)

**บรรทัด 15**

```ts
  action: string;
```

action — การกระทำ (เช่น สร้าง/แก้/ลบ) (ข้อความ)

**บรรทัด 16**

```ts
  entityType: string;
```

entityType — ชนิดข้อมูลที่ถูกกระทำ (ข้อความ)

**บรรทัด 17**

```ts
  entityId: string;
```

entityId — รหัสข้อมูลที่ถูกกระทำ (ข้อความ)

**บรรทัด 18**

```ts
  changes?: unknown;
```

changes — ช่อง changes (ข้อมูลใดก็ได้, ไม่บังคับ)

**บรรทัด 19**

```ts
  ip?: string;
```

ip — ที่อยู่ IP ของผู้ทำ (ข้อความ, ไม่บังคับ)

**บรรทัด 20**

```ts
  userAgent?: string;
```

userAgent — โปรแกรม/เบราว์เซอร์ที่ใช้ (ข้อความ, ไม่บังคับ)

**บรรทัด 21**

```ts
  requestId?: string;
```

requestId — เลขประจำคำขอ (ข้อความ, ไม่บังคับ)

**บรรทัด 22**

```ts
  createdAt: Date;
```

createdAt — เวลาที่สร้าง (วันเวลา)

**บรรทัด 23**

```ts
}
```

ปิด class / รูปร่างข้อมูล
