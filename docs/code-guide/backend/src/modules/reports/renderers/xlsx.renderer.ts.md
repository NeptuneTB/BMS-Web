# `backend/src/modules/reports/renderers/xlsx.renderer.ts`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/reports/renderers/`](README.md) · ไฟล์จริง: [`backend/src/modules/reports/renderers/xlsx.renderer.ts`](../../../../../../../backend/src/modules/reports/renderers/xlsx.renderer.ts) · 48 บรรทัด

## ไฟล์นี้ทำอะไร

แปลงรายงานเป็น Excel: sheet สรุป + หนึ่ง sheet ต่อหัวข้อ (ตรึงหัวตาราง + ตัวกรอง)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/modules/reports/report.labels.ts`](../report.labels.ts.md) — `fmtDateTime`
- [`backend/src/modules/reports/report.types.ts`](../report.types.ts.md) — `Report`

**ใช้ไลบรารีภายนอก:** `exceljs`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/reports/reports.service.ts`](../reports.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `sheetName`

ฟังก์ชัน · [บรรทัด 6](../../../../../../../backend/src/modules/reports/renderers/xlsx.renderer.ts#L6)

```ts
const sheetName = (s: string) => s.replace(/[:\\/?*[\]]/g, ' ').slice(0, 31);
```

ชื่อ sheet: ไม่เกิน 31 ตัวอักษร และห้าม : \ / ? * [ ]

### `renderXlsx`

ฟังก์ชัน · export · [บรรทัด 9](../../../../../../../backend/src/modules/reports/renderers/xlsx.renderer.ts#L9)

```ts
export async function renderXlsx(report: Report): Promise<Buffer>
```

รายงาน -> ไฟล์ .xlsx: sheet "สรุป" + หนึ่ง sheet ต่อหัวข้อ (หัวตาราง ตรึงไว้ + ตัวกรอง)
