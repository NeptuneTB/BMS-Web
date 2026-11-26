# `backend/src/modules/inspection-occurrences/recurrence.service.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/recurrence.service.ts`](../../../../../../backend/src/modules/inspection-occurrences/recurrence.service.ts) · 101 บรรทัด

## ไฟล์นี้ทำอะไร

รอบตรวจซ้ำ: เมื่อรายการที่ตั้งรอบไว้ปิดรอบ (เสร็จสิ้น / ข้ามรอบ) → สร้างรายการของรอบถัดไป โดยนับจากวันที่กำหนดของรอบแรก (Worker เรียก)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/enums/record-status.enum.ts`](../../common/enums/record-status.enum.ts.md) — `CLOSED_ROUND_STATUSES`
- [`backend/src/common/utils/date.util.ts`](../../common/utils/date.util.ts.md) — `addInterval`
- [`backend/src/database/prisma.service.ts`](../../database/prisma.service.ts.md) — `PrismaService`
- `../../generated/prisma/client.ts` — Prisma Client ที่สร้างอัตโนมัติจาก [`backend/prisma/schema.prisma`](../../../prisma/schema.prisma.md) — `Prisma`
- [`backend/src/modules/audit-logs/audit-logs.service.ts`](../audit-logs/audit-logs.service.ts.md) — `AuditLogsService`
- [`backend/src/modules/inspection-occurrences/record.mapper.ts`](record.mapper.ts.md) — `emptySig`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`](inspection-occurrences.module.ts.md)
- [`backend/src/worker/outbox-dispatcher.service.ts`](../../worker/outbox-dispatcher.service.ts.md)
- [`backend/src/worker/worker.module.ts`](../../worker/worker.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `RecurrenceService`

Service / Provider · export · [บรรทัด 15](../../../../../../backend/src/modules/inspection-occurrences/recurrence.service.ts#L15)

```ts
export class RecurrenceService
```

รอบตรวจ: เมื่อรายการที่ตั้งรอบไว้ เสร็จสิ้น / ข้ามรอบ → สร้างรายการของรอบถัดไป (Worker เรียกจาก outbox event)
- วันที่ = วันแรกของชุด + (รอบที่ × ระยะ) — นับจากวันที่กำหนด ไม่ใช่วันที่ทำเสร็จ และไม่ไหลตามการเลื่อน
- กันซ้ำด้วย unique (series_id, series_seq): เรียกซ้ำกี่ครั้งก็ได้รายการเดียว (idempotent)
- คัดลอกเฉพาะข้อมูลส่วน Request (ไม่คัดลอกผลตรวจ / ลายเซ็น / ไฟล์แนบ)

#### `RecurrenceService.createNextRound`

method · [บรรทัด 25](../../../../../../backend/src/modules/inspection-occurrences/recurrence.service.ts#L25)

```ts
async createNextRound(requestId: string): Promise<string | null>
```

คืน id ของรอบถัดไป (สร้างใหม่ หรือมีอยู่แล้ว) — null = ไม่ต้องสร้าง
