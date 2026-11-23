# `backend/vitest.config.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/vitest.config.ts`](../../../../backend/vitest.config.ts) · [กลับหน้ารวม](../README.md)

## ภาพรวม

ค่าตั้งของ Vitest (เครื่องมือรันเทสต์) สำหรับเทสต์ทีละส่วน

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

**บรรทัด 13–15**

```ts
  // Resolves the path aliases declared in tsconfig.json, including the ones
  // added by `nest g library`. Requires Vite 8, which ships this option.
  resolve: { tsconfigPaths: true },
```

ให้เข้าใจทางลัด path ที่ตั้งไว้ใน tsconfig.json (คอมเมนต์อธิบายมาจากแม่แบบ)

**บรรทัด 16**

```ts
  test: {
```

เริ่มค่าตั้งเทสต์

**บรรทัด 17**

```ts
    globals: true,
```

ให้ใช้ describe / it / expect ได้โดยไม่ต้อง import

**บรรทัด 18**

```ts
    root: './',
```

โฟลเดอร์รากของเทสต์

**บรรทัด 19**

```ts
    include: ['**/*.spec.ts'],
```

รันเฉพาะไฟล์ที่ลงท้ายด้วย .spec.ts

**บรรทัด 20–21**

```ts
  },
});
```

ปิดค่าตั้ง
