# `backend/src/common/utils/date.util.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/utils/date.util.ts`](../../../../../../../backend/src/common/utils/date.util.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ตัวช่วยเรื่องวันที่ฝั่ง backend (คู่กับ utils/date.ts ฝั่งหน้าเว็บ) — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10–13**

```ts
/** เติม 0 ข้างหน้าให้ครบ 2 หลัก */
export function pad2(n: number) {
  // TODO
}
```

pad2 — เติม 0 ให้ครบ 2 หลัก (ยังไม่ได้ทำ)

**บรรทัด 15–18**

```ts
/** Date -> 'YYYY-MM-DD' */
export function ymd(d: Date) {
  // TODO
}
```

ymd — วันที่เป็น ปี-เดือน-วัน (ยังไม่ได้ทำ)

**บรรทัด 20–23**

```ts
/** วันนี้ในรูป 'YYYY-MM-DD' */
export function todayStr() {
  // TODO
}
```

todayStr — วันนี้ (ยังไม่ได้ทำ)

**บรรทัด 25–28**

```ts
/** 'YYYY-MM-DD' -> Date */
export function parseYmd(s: string) {
  // TODO
}
```

parseYmd — ข้อความวันที่เป็นวันที่ (ยังไม่ได้ทำ)

**บรรทัด 30–33**

```ts
/** จำนวนวันระหว่างวันนี้กับวันที่กำหนด (ลบ = ผ่านมาแล้ว) */
export function diffDaysFromToday(s: string) {
  // TODO
}
```

diffDaysFromToday — อีกกี่วันจากวันนี้ (ติดลบ = ผ่านมาแล้ว) (ยังไม่ได้ทำ)
