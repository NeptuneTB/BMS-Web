# `backend/src/common/utils/password.util.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/utils/password.util.ts`](../../../../../../../backend/src/common/utils/password.util.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ตัวช่วยเรื่องรหัสผ่าน (ทำงานได้แล้ว): แปลงรหัสผ่านเป็น hash ด้วย bcrypt ก่อนเก็บ และตรวจรหัสตอนล็อกอิน
hash คือการแปลงทางเดียว — จาก hash ย้อนกลับเป็นรหัสผ่านไม่ได้ ระบบจึงไม่เคยเก็บรหัสผ่านจริง

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
import bycrpt from 'bcrypt';
```

ดึงไลบรารี bcrypt (ชื่อตัวแปรสะกดผิดเป็น bycrpt แต่ใช้งานได้ปกติ)

**บรรทัด 13**

```ts
/** แฮชรหัสผ่านก่อนเก็บ */
```

คอมเมนต์

**บรรทัด 14**

```ts
export async function hashPassword(plain: string) {
```

ฟังก์ชัน hashPassword รับรหัสผ่านจริง

**บรรทัด 15**

```ts
  const saltRounds = 10;
```

ความยากในการคำนวณ (10 รอบ) — ยิ่งมากยิ่งเดายาก แต่ช้าลง

**บรรทัด 16**

```ts
  const hash = await bycrpt.hash(plain, saltRounds);
```

แปลงเป็น hash (bcrypt ใส่ค่าสุ่ม salt ให้เอง รหัสเดียวกันจึงได้ hash ไม่ซ้ำกัน)

**บรรทัด 17**

```ts
  return hash;
```

ส่ง hash กลับ (นำไปเก็บในฐานข้อมูล)

**บรรทัด 18**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 20**

```ts
/** เทียบรหัสผ่านกับค่าแฮช */
```

คอมเมนต์

**บรรทัด 21**

```ts
export async function verifyPassword(plain: string, hash: string) {
```

ฟังก์ชัน verifyPassword รับรหัสที่พิมพ์มาและ hash ที่เก็บไว้

**บรรทัด 22**

```ts
  const isMatch = await bycrpt.compare(plain, hash);
```

ให้ bcrypt ตรวจว่าตรงกันไหม

**บรรทัด 23**

```ts
  return isMatch;
```

ส่งผล จริง/เท็จ กลับ

**บรรทัด 24**

```ts
}
```

ปิดฟังก์ชัน
