# `frontend/src/api/dashboard.api.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/dashboard.api.ts`](../../../../../frontend/src/api/dashboard.api.ts)

## ไฟล์นี้ทำอะไร

ฟังก์ชันดึงตัวเลขสำหรับหน้า Dashboard — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–4**

```ts
/** ตัวเลขสรุป */
export function getSummary() {
  // TODO
}
```

getSummary — ตัวเลขสรุป (จำนวนอุปกรณ์ งานครบกำหนด เลยกำหนด ฯลฯ)

**บรรทัด 6–9**

```ts
/** ผลงานแยกมิติ */
export function getPerformance(dimension: string) {
  // TODO
}
```

getPerformance — ผลงานแยกตามมิติที่เลือก (เช่น แยกตามช่าง)

**บรรทัด 11–14**

```ts
/** แนวโน้ม */
export function getTrend(metric: string, from: string, to: string) {
  // TODO
}
```

getTrend — แนวโน้มตัวเลขในช่วงวันที่กำหนด
