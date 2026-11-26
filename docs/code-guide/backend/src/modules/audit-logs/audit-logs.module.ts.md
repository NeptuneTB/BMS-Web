# `backend/src/modules/audit-logs/audit-logs.module.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/audit-logs/`](README.md) · ไฟล์จริง: [`backend/src/modules/audit-logs/audit-logs.module.ts`](../../../../../../backend/src/modules/audit-logs/audit-logs.module.ts) · 11 บรรทัด

## ไฟล์นี้ทำอะไร

ทะเบียนโมดูลบันทึกการใช้งาน (ใช้ได้ทุกโมดูล)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/modules/audit-logs/audit-logs.service.ts`](audit-logs.service.ts.md) — `AuditLogsService`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/app.module.ts`](../../app.module.ts.md)
- [`backend/src/worker/worker.module.ts`](../../worker/worker.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `AuditLogsModule`

Module (ทะเบียนโมดูล) · export · [บรรทัด 5](../../../../../../backend/src/modules/audit-logs/audit-logs.module.ts#L5)

```ts
export class AuditLogsModule {}
```

บันทึกการใช้งาน — ใช้ได้ทุกโมดูล (หน้าค้นหา audit log ยังไม่ได้ออกแบบ จึงยังไม่มี controller)
