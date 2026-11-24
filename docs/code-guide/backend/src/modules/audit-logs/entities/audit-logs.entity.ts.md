# `backend/src/modules/audit-logs/entities/audit-logs.entity.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/audit-logs/entities/`](README.md) · ไฟล์จริง: [`backend/src/modules/audit-logs/entities/audit-logs.entity.ts`](../../../../../../../backend/src/modules/audit-logs/entities/audit-logs.entity.ts)

## ไฟล์นี้ทำอะไร

รูปร่างข้อมูลของ "บันทึกการใช้งาน" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** Audit Log */
```

คอมเมนต์: Audit Log

**บรรทัด 2**

```ts
export interface AuditLogsEntity {
```

เริ่มประกาศ รูปร่างข้อมูล AuditLogsEntity (รูปร่างข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 3**

```ts
  id: string;
```

id — รหัส (ข้อความ)

**บรรทัด 4**

```ts
  actorId: string;
```

actorId — ผู้ที่ทำรายการ (ข้อความ)

**บรรทัด 5**

```ts
  action: string;
```

action — การกระทำ (เช่น สร้าง/แก้/ลบ) (ข้อความ)

**บรรทัด 6**

```ts
  entityType: string;
```

entityType — ชนิดข้อมูลที่ถูกกระทำ (ข้อความ)

**บรรทัด 7**

```ts
  entityId: string;
```

entityId — รหัสข้อมูลที่ถูกกระทำ (ข้อความ)

**บรรทัด 8**

```ts
  changes?: unknown;
```

changes — ช่อง changes (ข้อมูลใดก็ได้, ไม่บังคับ)

**บรรทัด 9**

```ts
  ip?: string;
```

ip — ที่อยู่ IP ของผู้ทำ (ข้อความ, ไม่บังคับ)

**บรรทัด 10**

```ts
  userAgent?: string;
```

userAgent — โปรแกรม/เบราว์เซอร์ที่ใช้ (ข้อความ, ไม่บังคับ)

**บรรทัด 11**

```ts
  requestId?: string;
```

requestId — เลขประจำคำขอ (ข้อความ, ไม่บังคับ)

**บรรทัด 12**

```ts
  createdAt: Date;
```

createdAt — เวลาที่สร้าง (วันเวลา)

**บรรทัด 13**

```ts
}
```

ปิด class / รูปร่างข้อมูล
