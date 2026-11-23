# `frontend/src/api/reports.api.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/api/reports.api.ts`](../../../../../../frontend/src/api/reports.api.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

ฟังก์ชันเรื่องรายงานและการส่งออกเป็นไฟล์ — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10–13**

```ts
/** ข้อมูลรายงาน */
export function getReport(type: string, query?: unknown) {
  // TODO
}
```

getReport — ข้อมูลรายงานตามชนิด

**บรรทัด 15–18**

```ts
/** สั่ง export */
export function requestExport(type: string, format: string, query?: unknown) {
  // TODO
}
```

requestExport — สั่งสร้างไฟล์รายงาน (ทำเบื้องหลังเพราะอาจนาน)

**บรรทัด 20–23**

```ts
/** สถานะ */
export function getExportStatus(jobId: string) {
  // TODO
}
```

getExportStatus — ถามว่าไฟล์ทำเสร็จหรือยัง

**บรรทัด 25–28**

```ts
/** ดาวน์โหลด */
export function downloadExport(jobId: string) {
  // TODO
}
```

downloadExport — ดาวน์โหลดไฟล์ที่ทำเสร็จ
