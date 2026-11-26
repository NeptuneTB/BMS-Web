# `backend/src/modules/inspection-occurrences/auto-confirm.service.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/auto-confirm.service.ts`](../../../../../../backend/src/modules/inspection-occurrences/auto-confirm.service.ts) · 63 บรรทัด

## ไฟล์นี้ทำอะไร

ยืนยันงานอัตโนมัติ: งานที่ "รอการยืนยัน" ซึ่งตั้งเวลายืนยันอัตโนมัติไว้และครบเวลาแล้ว → เปลี่ยนเป็น "เสร็จสิ้น" (Worker เรียกทุก 5 นาที)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/database/prisma.service.ts`](../../database/prisma.service.ts.md) — `PrismaService`
- [`backend/src/modules/audit-logs/audit-logs.service.ts`](../audit-logs/audit-logs.service.ts.md) — `AuditLogsService`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/dashboard/dashboard.service.ts`](../dashboard/dashboard.service.ts.md)
- [`backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`](inspection-occurrences.module.ts.md)
- [`backend/src/modules/inspection-occurrences/records.service.ts`](records.service.ts.md)
- [`backend/src/worker/scheduler.service.ts`](../../worker/scheduler.service.ts.md)
- [`backend/src/worker/worker.module.ts`](../../worker/worker.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `AutoConfirmService`

Service / Provider · export · [บรรทัด 11](../../../../../../backend/src/modules/inspection-occurrences/auto-confirm.service.ts#L11)

```ts
export class AutoConfirmService
```

ยืนยันอัตโนมัติ: งาน "รอการยืนยัน" ที่ตั้งเวลายืนยันอัตโนมัติไว้ และส่งงานมาครบเวลาแล้ว -> "เสร็จสิ้น" (confirmedBy = 'auto')
- Worker เรียกทุก 5 นาที (worker/scheduler.service.ts)
- API เรียกก่อนอ่านรายการด้วย (เว้นอย่างน้อย 30 วินาที) — สถานะบนหน้าเว็บตรงเวลาแม้ Worker หยุดอยู่
เวลายืนยัน (confirmed_at) = เวลาส่งงาน + ชั่วโมงที่ตั้งไว้ (ไม่ใช่เวลาที่ระบบมาตรวจเจอ)

#### `AutoConfirmService.confirmDue`

method · [บรรทัด 22](../../../../../../backend/src/modules/inspection-occurrences/auto-confirm.service.ts#L22)

```ts
async confirmDue(): Promise<number>
```

ยืนยันงานที่ครบเวลา — คืนจำนวนที่ยืนยัน

#### `AutoConfirmService.sweep`

method · [บรรทัด 54](../../../../../../backend/src/modules/inspection-occurrences/auto-confirm.service.ts#L54)

```ts
async sweep()
```

เรียกก่อนอ่านข้อมูล — ทำจริงไม่บ่อยกว่าทุก 30 วินาที และไม่ทำให้การอ่านล้มถ้าพลาด
