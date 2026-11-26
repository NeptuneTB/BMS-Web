# `backend/src/modules/reports/report.labels.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/reports/`](README.md) · ไฟล์จริง: [`backend/src/modules/reports/report.labels.ts`](../../../../../../backend/src/modules/reports/report.labels.ts) · 30 บรรทัด

## ไฟล์นี้ทำอะไร

ข้อความไทยของสถานะ / ความเร่งด่วน / รอบตรวจ และรูปแบบวันที่ที่ใช้ในรายงาน (ชุดเดียวกับหน้าเว็บ)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`packages/shared/src/index.ts`](../../../../packages/shared/src/index.ts.md) — `* as S`
- [`backend/src/common/utils/date.util.ts`](../../common/utils/date.util.ts.md) — `ymd`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/reports/renderers/pdf.renderer.ts`](renderers/pdf.renderer.ts.md)
- [`backend/src/modules/reports/renderers/xlsx.renderer.ts`](renderers/xlsx.renderer.ts.md)
- [`backend/src/modules/reports/reports.service.ts`](reports.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `RECORD_STATUS_TH`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 5](../../../../../../backend/src/modules/reports/report.labels.ts#L5)

```ts
export const RECORD_STATUS_TH: Record<string, string> = S.RECORD_STATUS_TH;
```

ข้อความไทยชุดเดียวกับหน้าเว็บ (@bms/shared) — พิมพ์เป็น Record<string, string> เพื่อใช้กับค่าจากฐานข้อมูลตรง ๆ

### `WO_STATUS_TH`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 6](../../../../../../backend/src/modules/reports/report.labels.ts#L6)

```ts
export const WO_STATUS_TH: Record<string, string> = S.WO_STATUS_TH;
```

### `PRIORITY_TH`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 7](../../../../../../backend/src/modules/reports/report.labels.ts#L7)

```ts
export const PRIORITY_TH: Record<string, string> = S.WO_PRIORITY_TH;
```

### `RECURRENCE_TH`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 8](../../../../../../backend/src/modules/reports/report.labels.ts#L8)

```ts
export const RECURRENCE_TH: Record<string, string> = S.RECURRENCE_UNIT_TH;
```

### `fmtDate`

ฟังก์ชัน · export · [บรรทัด 12](../../../../../../backend/src/modules/reports/report.labels.ts#L12)

```ts
export const fmtDate = (d: Date | null | undefined) =>
```

วันที่แบบเดียวกับหน้าเว็บ: DD-MM-YYYY

### `fmtDateTime`

ฟังก์ชัน · export · [บรรทัด 16](../../../../../../backend/src/modules/reports/report.labels.ts#L16)

```ts
export function fmtDateTime(d: Date | null | undefined)
```

วันเวลาไทย DD-MM-YYYY HH:mm

#### `fmtDateTime › v`

ฟังก์ชันย่อย · [บรรทัด 27](../../../../../../backend/src/modules/reports/report.labels.ts#L27)

```ts
const v = (t: string) => p.find((x) => x.type === t)?.value ?? '';
```
