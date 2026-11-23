# `backend/vitest.config.e2e.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/vitest.config.e2e.ts`](../../../../backend/vitest.config.e2e.ts) · [กลับหน้ารวม](../README.md)

## ภาพรวม

ค่าตั้งของ Vitest สำหรับเทสต์ครบวงจร (e2e)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
import { defineConfig } from 'vitest/config';
```

ดึงตัวช่วยเขียนค่าตั้ง

**บรรทัด 12**

```ts
export default defineConfig({
```

เริ่มค่าตั้ง

**บรรทัด 13**

```ts
  resolve: { tsconfigPaths: true },
```

เข้าใจทางลัด path ของ tsconfig

**บรรทัด 14**

```ts
  test: {
```

เริ่มค่าตั้งเทสต์

**บรรทัด 15**

```ts
    globals: true,
```

ใช้ describe / it / expect ได้โดยไม่ต้อง import

**บรรทัด 16**

```ts
    root: './',
```

โฟลเดอร์ราก

**บรรทัด 17**

```ts
    include: ['**/*.e2e-spec.ts'],
```

รันเฉพาะไฟล์ที่ลงท้ายด้วย .e2e-spec.ts

**บรรทัด 18–19**

```ts
  },
});
```

ปิดค่าตั้ง
