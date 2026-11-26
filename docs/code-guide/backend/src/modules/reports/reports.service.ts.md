# `backend/src/modules/reports/reports.service.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/reports/`](README.md) · ไฟล์จริง: [`backend/src/modules/reports/reports.service.ts`](../../../../../../backend/src/modules/reports/reports.service.ts) · 277 บรรทัด

## ไฟล์นี้ทำอะไร

ดึงข้อมูลจากฐานข้อมูลแล้วจัดเป็นรายงาน: สรุปประจำเดือน (Request / Work Order / รายหมวด) และประวัติของอุปกรณ์ (Request / Work Order / คำขอเลื่อน-ข้ามรอบ)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../../common/auth/auth-user.ts.md) — `AuthUser`
- [`backend/src/common/utils/date.util.ts`](../../common/utils/date.util.ts.md) — `isYmd`, `parseYmd`, `todayStr`
- [`backend/src/database/prisma.service.ts`](../../database/prisma.service.ts.md) — `PrismaService`
- [`backend/src/modules/audit-logs/audit-logs.service.ts`](../audit-logs/audit-logs.service.ts.md) — `AuditLogsService`
- [`backend/src/modules/reports/report.labels.ts`](report.labels.ts.md) — `catLabel`, `devLabel`, `fmtDate`, `fmtDateTime`, `MONTH_TH`, `PRIORITY_TH`, `RECORD_STATUS_TH`, `RECURRENCE_TH`, `WO_STATUS_TH`
- [`backend/src/modules/reports/report.types.ts`](report.types.ts.md) — `Report`, `ReportFormat`, `ReportSection`
- [`backend/src/modules/reports/renderers/pdf.renderer.ts`](renderers/pdf.renderer.ts.md) — `renderPdf`
- [`backend/src/modules/reports/renderers/xlsx.renderer.ts`](renderers/xlsx.renderer.ts.md) — `renderXlsx`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/reports/reports.controller.ts`](reports.controller.ts.md)
- [`backend/src/modules/reports/reports.module.ts`](reports.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ReportsService`

Service / Provider · export · [บรรทัด 38](../../../../../../backend/src/modules/reports/reports.service.ts#L38)

```ts
export class ReportsService
```

ออกรายงาน (open-questions ข้อ 16: Export เป็นไฟล์เก็บไว้เปิดดู ไม่มี Template เฉพาะองค์กร)
1. สรุปงานประจำเดือน — Request ทุกอุปกรณ์ที่วันที่อยู่ในเดือน + Work Order ที่เปิดในเดือน
2. ประวัติบำรุงรักษาของอุปกรณ์ — Request + Work Order ของอุปกรณ์ในช่วงวันที่
แต่ละรายงานออกได้ทั้ง PDF และ Excel (.xlsx)

#### `ReportsService.render`

method · [บรรทัด 45](../../../../../../backend/src/modules/reports/reports.service.ts#L45)

```ts
async render(report: Report, format: ReportFormat, actor: AuthUser)
```

#### `ReportsService.monthly`

method · [บรรทัด 66](../../../../../../backend/src/modules/reports/reports.service.ts#L66)

```ts
async monthly(year: number, month: number, actor: AuthUser): Promise<Report>
```

สรุปงานประจำเดือน

#### `ReportsService.equipmentHistory`

method · [บรรทัด 140](../../../../../../backend/src/modules/reports/reports.service.ts#L140)

```ts
async equipmentHistory( deviceId: string, fromStr: string | undefined, toStr: string | undefined, actor: AuthUser, ): Promise<Report>
```

ประวัติบำรุงรักษาของอุปกรณ์ในช่วงวันที่ (ไม่ระบุ = ย้อนหลัง 1 ปีถึงวันนี้)
