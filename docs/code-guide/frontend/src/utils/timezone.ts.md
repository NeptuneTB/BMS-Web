# `frontend/src/utils/timezone.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/utils/`](README.md) · ไฟล์จริง: [`frontend/src/utils/timezone.ts`](../../../../../frontend/src/utils/timezone.ts)

## ไฟล์นี้ทำอะไร

โครงตัวช่วยแปลงเวลา — ฐานข้อมูลจะเก็บเวลาเป็นเวลาสากล (UTC) แล้วแปลงเป็นเวลาไทยตอนแสดง ยังไม่ได้ทำและยังไม่มีใครเรียกใช้

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** แปลงเวลา UTC จาก API เป็น Asia/Bangkok สำหรับแสดงผล */
```

คอมเมนต์

**บรรทัด 2–4**

```ts
export function toLocal(isoUtc: string) {
  // TODO
}
```

toLocal — แปลงเวลา UTC จาก backend เป็นเวลาไทย: ยังไม่ได้ทำ

**บรรทัด 6**

```ts
/** แปลงเวลาที่ผู้ใช้เลือกเป็น UTC ISO ก่อนส่ง */
```

คอมเมนต์

**บรรทัด 7–9**

```ts
export function toUtcIso(local: Date) {
  // TODO
}
```

toUtcIso — แปลงเวลาที่ผู้ใช้เลือกเป็น UTC ก่อนส่งให้ backend: ยังไม่ได้ทำ

**บรรทัด 11**

```ts
/** แสดงวันเวลาแบบไทย */
```

คอมเมนต์

**บรรทัด 12–14**

```ts
export function formatThaiDateTime(isoUtc: string) {
  // TODO
}
```

formatThaiDateTime — แสดงวันเวลาแบบไทย: ยังไม่ได้ทำ
