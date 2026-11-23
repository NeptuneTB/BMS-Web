# `frontend/src/api/client.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/api/client.ts`](../../../../../../frontend/src/api/client.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

ตัวส่งคำขอไปหา backend กลาง — ตั้งใจให้ทุกไฟล์ใน api/ ส่งคำขอผ่านตัวนี้เมื่อมี backend จริง (แนบ token ล็อกอินให้อัตโนมัติ)
ตอนนี้ทุกฟังก์ชันยังว่าง (TODO) และยังไม่มีไฟล์ไหนเรียกใช้

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (11 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 12**

```ts
import { env } from '../config/env'
```

ดึงค่าตั้ง (จะใช้ที่อยู่ API)

**บรรทัด 14**

```ts
void env
```

แตะค่าไว้กันเครื่องมือตรวจโค้ดเตือนว่าไม่ได้ใช้

**บรรทัด 16–19**

```ts
/** เรียก API (แนบ token อัตโนมัติ) */
export function request(method: string, path: string, body?: unknown) {
  // TODO
}
```

request — ส่งคำขอทั่วไป ระบุชนิด (GET/POST/...) ที่อยู่ และข้อมูลที่ส่ง: ยังไม่ได้ทำ

**บรรทัด 21–24**

```ts
/** GET */
export function get(path: string) {
  // TODO
}
```

get — ขอดูข้อมูล: ยังไม่ได้ทำ

**บรรทัด 26–29**

```ts
/** POST */
export function post(path: string, body?: unknown) {
  // TODO
}
```

post — ขอสร้างข้อมูล: ยังไม่ได้ทำ

**บรรทัด 31–34**

```ts
/** PATCH */
export function patch(path: string, body?: unknown) {
  // TODO
}
```

patch — ขอแก้ข้อมูล: ยังไม่ได้ทำ

**บรรทัด 36–39**

```ts
/** DELETE */
export function del(path: string) {
  // TODO
}
```

del — ขอลบข้อมูล: ยังไม่ได้ทำ

**บรรทัด 41–44**

```ts
/** อัปโหลดไฟล์ (multipart) */
export function upload(path: string, file: File) {
  // TODO
}
```

upload — อัปโหลดไฟล์: ยังไม่ได้ทำ

**บรรทัด 46–49**

```ts
/** ดาวน์โหลดไฟล์เป็น Blob */
export function download(path: string) {
  // TODO
}
```

download — ดาวน์โหลดไฟล์: ยังไม่ได้ทำ

**บรรทัด 51–54**

```ts
/** อ่าน token ที่เก็บไว้ */
export function getToken() {
  // TODO
}
```

getToken — อ่าน token (บัตรผ่านหลังล็อกอิน) ที่เก็บไว้: ยังไม่ได้ทำ

**บรรทัด 56–59**

```ts
/** เก็บ / ลบ token */
export function setToken(token: string | null) {
  // TODO
}
```

setToken — เก็บหรือลบ token: ยังไม่ได้ทำ
