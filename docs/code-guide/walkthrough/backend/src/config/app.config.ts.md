# `backend/src/config/app.config.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/config/app.config.ts`](../../../../../../backend/src/config/app.config.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

อ่านค่าตั้งทั่วไปของ API จาก .env มาเก็บในตัวแปร appConfig (ถ้าไม่ได้ตั้ง ใช้ค่าเริ่มต้นหลัง ??)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (12 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 13**

```ts
/** ค่าตั้งระบบทั้งหมด อ่านจาก .env (ดู .env.example) */
```

คอมเมนต์

**บรรทัด 14**

```ts
export const appConfig = {
```

เริ่มตัวแปร appConfig

**บรรทัด 15**

```ts
  nodeEnv: process.env.NODE_ENV ?? 'development',
```

โหมดการทำงาน

**บรรทัด 16**

```ts
  port: Number(process.env.PORT ?? 3000),
```

พอร์ต (แปลงข้อความเป็นตัวเลข)

**บรรทัด 17**

```ts
  apiPrefix: process.env.API_PREFIX ?? 'api/v1',
```

คำนำหน้า URL

**บรรทัด 18**

```ts
  corsOrigin: (process.env.CORS_ORIGIN ?? 'http://localhost:5173').split(','),
```

หน้าเว็บที่อนุญาต — แยกด้วย , เป็นรายการ

**บรรทัด 19**

```ts
  timezone: process.env.APP_TIMEZONE ?? 'Asia/Bangkok',
```

โซนเวลา

**บรรทัด 20**

```ts
  jwtSecret: process.env.JWT_SECRET ?? 'change-me',
```

รหัสลับของ token

**บรรทัด 21**

```ts
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '1d',
```

อายุ token

**บรรทัด 22**

```ts
  uploadDir: process.env.UPLOAD_DIR ?? 'uploads',
```

โฟลเดอร์อัปโหลด

**บรรทัด 23**

```ts
  maxUploadMb: Number(process.env.MAX_UPLOAD_MB ?? 20),
```

ขนาดอัปโหลดสูงสุด

**บรรทัด 24**

```ts
  databaseUrl: process.env.DATABASE_URL ?? '',
```

ที่อยู่ฐานข้อมูล

**บรรทัด 25**

```ts
};
```

ปิดตัวแปร
