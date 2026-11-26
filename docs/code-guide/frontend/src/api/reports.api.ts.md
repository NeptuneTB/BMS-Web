# `frontend/src/api/reports.api.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/reports.api.ts`](../../../../../frontend/src/api/reports.api.ts) · 22 บรรทัด

## ไฟล์นี้ทำอะไร

ดาวน์โหลดรายงาน PDF / Excel จาก backend

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/config/env.ts`](../config/env.ts.md) — `env`
- [`frontend/src/api/mock.ts`](mock.ts.md) — `realBackendOnly`
- [`frontend/src/api/client.ts`](client.ts.md) — `download`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/reports/index.tsx`](../pages/reports/index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ReportFormat`

ชนิดข้อมูล (type) · export · [บรรทัด 5](../../../../../frontend/src/api/reports.api.ts#L5)

```ts
export type ReportFormat = 'pdf' | 'xlsx'
```

### `fetchReport`

ฟังก์ชัน · [บรรทัด 8](../../../../../frontend/src/api/reports.api.ts#L8)

```ts
async function fetchReport(path: string, query: Record<string, string | number | undefined>)
```

ดาวน์โหลดไฟล์รายงาน (ชื่อไฟล์จาก header ของ backend)

### `exportMonthlyReport`

ฟังก์ชัน · export · [บรรทัด 16](../../../../../frontend/src/api/reports.api.ts#L16)

```ts
export const exportMonthlyReport = (year: number, month: number, format: ReportFormat) =>
```

สรุปงานประจำเดือน (month = 1-12)

### `exportEquipmentReport`

ฟังก์ชัน · export · [บรรทัด 20](../../../../../frontend/src/api/reports.api.ts#L20)

```ts
export const exportEquipmentReport = (deviceId: string, from: string, to: string, format: ReportFormat) =>
```

ประวัติบำรุงรักษาของอุปกรณ์ (from / to = YYYY-MM-DD, ไม่ระบุ = ย้อนหลัง 1 ปี)
