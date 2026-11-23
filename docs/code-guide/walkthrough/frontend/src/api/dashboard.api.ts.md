# `frontend/src/api/dashboard.api.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/api/dashboard.api.ts`](../../../../../../frontend/src/api/dashboard.api.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

ฟังก์ชันดึงตัวเลขสำหรับหน้า Dashboard — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10–13**

```ts
/** ตัวเลขสรุป */
export function getSummary() {
  // TODO
}
```

getSummary — ตัวเลขสรุป (จำนวนอุปกรณ์ งานครบกำหนด เลยกำหนด ฯลฯ)

**บรรทัด 15–18**

```ts
/** ผลงานแยกมิติ */
export function getPerformance(dimension: string) {
  // TODO
}
```

getPerformance — ผลงานแยกตามมิติที่เลือก (เช่น แยกตามช่าง)

**บรรทัด 20–23**

```ts
/** แนวโน้ม */
export function getTrend(metric: string, from: string, to: string) {
  // TODO
}
```

getTrend — แนวโน้มตัวเลขในช่วงวันที่กำหนด
