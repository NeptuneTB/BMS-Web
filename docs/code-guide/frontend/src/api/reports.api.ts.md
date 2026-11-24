# `frontend/src/api/reports.api.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/reports.api.ts`](../../../../../frontend/src/api/reports.api.ts)

## ไฟล์นี้ทำอะไร

ฟังก์ชันเรื่องรายงานและการส่งออกเป็นไฟล์ — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–4**

```ts
/** ข้อมูลรายงาน */
export function getReport(type: string, query?: unknown) {
  // TODO
}
```

getReport — ข้อมูลรายงานตามชนิด

**บรรทัด 6–9**

```ts
/** สั่ง export */
export function requestExport(type: string, format: string, query?: unknown) {
  // TODO
}
```

requestExport — สั่งสร้างไฟล์รายงาน (ทำเบื้องหลังเพราะอาจนาน)

**บรรทัด 11–14**

```ts
/** สถานะ */
export function getExportStatus(jobId: string) {
  // TODO
}
```

getExportStatus — ถามว่าไฟล์ทำเสร็จหรือยัง

**บรรทัด 16–19**

```ts
/** ดาวน์โหลด */
export function downloadExport(jobId: string) {
  // TODO
}
```

downloadExport — ดาวน์โหลดไฟล์ที่ทำเสร็จ
