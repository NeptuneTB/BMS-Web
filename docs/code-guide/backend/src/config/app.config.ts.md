# `backend/src/config/app.config.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `backend/src/config/`](README.md) · ไฟล์จริง: [`backend/src/config/app.config.ts`](../../../../../backend/src/config/app.config.ts)

## ไฟล์นี้ทำอะไร

อ่านค่าตั้งทั่วไปของ API จาก .env มาเก็บในตัวแปร appConfig (ถ้าไม่ได้ตั้ง ใช้ค่าเริ่มต้นหลัง ??)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/config/index.ts`](index.ts.md)
- [`backend/src/main.ts`](../main.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** ค่าตั้งระบบทั้งหมด อ่านจาก .env (ดู .env.example) */
```

คอมเมนต์

**บรรทัด 2**

```ts
export const appConfig = {
```

เริ่มตัวแปร appConfig

**บรรทัด 3**

```ts
  nodeEnv: process.env.NODE_ENV ?? 'development',
```

โหมดการทำงาน

**บรรทัด 4**

```ts
  port: Number(process.env.PORT ?? 3000),
```

พอร์ต (แปลงข้อความเป็นตัวเลข)

**บรรทัด 5**

```ts
  apiPrefix: process.env.API_PREFIX ?? 'api/v1',
```

คำนำหน้า URL

**บรรทัด 6**

```ts
  corsOrigin: (process.env.CORS_ORIGIN ?? 'http://localhost:5173').split(','),
```

หน้าเว็บที่อนุญาต — แยกด้วย , เป็นรายการ

**บรรทัด 7**

```ts
  timezone: process.env.APP_TIMEZONE ?? 'Asia/Bangkok',
```

โซนเวลา

**บรรทัด 8**

```ts
  jwtSecret: process.env.JWT_SECRET ?? 'change-me',
```

รหัสลับของ token

**บรรทัด 9**

```ts
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '1d',
```

อายุ token

**บรรทัด 10**

```ts
  uploadDir: process.env.UPLOAD_DIR ?? 'uploads',
```

โฟลเดอร์อัปโหลด

**บรรทัด 11**

```ts
  maxUploadMb: Number(process.env.MAX_UPLOAD_MB ?? 20),
```

ขนาดอัปโหลดสูงสุด

**บรรทัด 12**

```ts
  databaseUrl: process.env.DATABASE_URL ?? '',
```

ที่อยู่ฐานข้อมูล

**บรรทัด 13**

```ts
};
```

ปิดตัวแปร
