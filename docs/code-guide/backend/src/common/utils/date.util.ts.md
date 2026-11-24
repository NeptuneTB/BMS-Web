# `backend/src/common/utils/date.util.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/utils/`](README.md) · ไฟล์จริง: [`backend/src/common/utils/date.util.ts`](../../../../../../backend/src/common/utils/date.util.ts)

## ไฟล์นี้ทำอะไร

ตัวช่วยเรื่องวันที่ฝั่ง backend (คู่กับ utils/date.ts ฝั่งหน้าเว็บ) — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–4**

```ts
/** เติม 0 ข้างหน้าให้ครบ 2 หลัก */
export function pad2(n: number) {
  // TODO
}
```

pad2 — เติม 0 ให้ครบ 2 หลัก (ยังไม่ได้ทำ)

**บรรทัด 6–9**

```ts
/** Date -> 'YYYY-MM-DD' */
export function ymd(d: Date) {
  // TODO
}
```

ymd — วันที่เป็น ปี-เดือน-วัน (ยังไม่ได้ทำ)

**บรรทัด 11–14**

```ts
/** วันนี้ในรูป 'YYYY-MM-DD' */
export function todayStr() {
  // TODO
}
```

todayStr — วันนี้ (ยังไม่ได้ทำ)

**บรรทัด 16–19**

```ts
/** 'YYYY-MM-DD' -> Date */
export function parseYmd(s: string) {
  // TODO
}
```

parseYmd — ข้อความวันที่เป็นวันที่ (ยังไม่ได้ทำ)

**บรรทัด 21–24**

```ts
/** จำนวนวันระหว่างวันนี้กับวันที่กำหนด (ลบ = ผ่านมาแล้ว) */
export function diffDaysFromToday(s: string) {
  // TODO
}
```

diffDaysFromToday — อีกกี่วันจากวันนี้ (ติดลบ = ผ่านมาแล้ว) (ยังไม่ได้ทำ)
