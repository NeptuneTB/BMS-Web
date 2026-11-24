# `backend/src/common/utils/password.util.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/utils/`](README.md) · ไฟล์จริง: [`backend/src/common/utils/password.util.ts`](../../../../../../backend/src/common/utils/password.util.ts)

## ไฟล์นี้ทำอะไร

ตัวช่วยเรื่องรหัสผ่าน (ทำงานได้แล้ว): แปลงรหัสผ่านเป็น hash ด้วย bcrypt ก่อนเก็บ และตรวจรหัสตอนล็อกอิน
hash คือการแปลงทางเดียว — จาก hash ย้อนกลับเป็นรหัสผ่านไม่ได้ ระบบจึงไม่เคยเก็บรหัสผ่านจริง

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import bycrpt from 'bcrypt';
```

ดึงไลบรารี bcrypt (ชื่อตัวแปรสะกดผิดเป็น bycrpt แต่ใช้งานได้ปกติ)

**บรรทัด 3**

```ts
/** แฮชรหัสผ่านก่อนเก็บ */
```

คอมเมนต์

**บรรทัด 4**

```ts
export async function hashPassword(plain: string) {
```

ฟังก์ชัน hashPassword รับรหัสผ่านจริง

**บรรทัด 5**

```ts
  const saltRounds = 10;
```

ความยากในการคำนวณ (10 รอบ) — ยิ่งมากยิ่งเดายาก แต่ช้าลง

**บรรทัด 6**

```ts
  const hash = await bycrpt.hash(plain, saltRounds);
```

แปลงเป็น hash (bcrypt ใส่ค่าสุ่ม salt ให้เอง รหัสเดียวกันจึงได้ hash ไม่ซ้ำกัน)

**บรรทัด 7**

```ts
  return hash;
```

ส่ง hash กลับ (นำไปเก็บในฐานข้อมูล)

**บรรทัด 8**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 10**

```ts
/** เทียบรหัสผ่านกับค่าแฮช */
```

คอมเมนต์

**บรรทัด 11**

```ts
export async function verifyPassword(plain: string, hash: string) {
```

ฟังก์ชัน verifyPassword รับรหัสที่พิมพ์มาและ hash ที่เก็บไว้

**บรรทัด 12**

```ts
  const isMatch = await bycrpt.compare(plain, hash);
```

ให้ bcrypt ตรวจว่าตรงกันไหม

**บรรทัด 13**

```ts
  return isMatch;
```

ส่งผล จริง/เท็จ กลับ

**บรรทัด 14**

```ts
}
```

ปิดฟังก์ชัน
