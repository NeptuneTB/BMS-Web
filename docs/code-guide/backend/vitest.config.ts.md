# `backend/vitest.config.ts`

> [หน้ารวม](../README.md) · [โฟลเดอร์ `backend/`](README.md) · ไฟล์จริง: [`backend/vitest.config.ts`](../../../backend/vitest.config.ts)

## ไฟล์นี้ทำอะไร

ค่าตั้งของ Vitest (เครื่องมือรันเทสต์) สำหรับเทสต์ทีละส่วน

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { defineConfig } from 'vitest/config';
```

ดึงตัวช่วยเขียนค่าตั้ง

**บรรทัด 3**

```ts
export default defineConfig({
```

เริ่มค่าตั้ง

**บรรทัด 4–6**

```ts
  // Resolves the path aliases declared in tsconfig.json, including the ones
  // added by `nest g library`. Requires Vite 8, which ships this option.
  resolve: { tsconfigPaths: true },
```

ให้เข้าใจทางลัด path ที่ตั้งไว้ใน tsconfig.json (คอมเมนต์อธิบายมาจากแม่แบบ)

**บรรทัด 7**

```ts
  test: {
```

เริ่มค่าตั้งเทสต์

**บรรทัด 8**

```ts
    globals: true,
```

ให้ใช้ describe / it / expect ได้โดยไม่ต้อง import

**บรรทัด 9**

```ts
    root: './',
```

โฟลเดอร์รากของเทสต์

**บรรทัด 10**

```ts
    include: ['**/*.spec.ts'],
```

รันเฉพาะไฟล์ที่ลงท้ายด้วย .spec.ts

**บรรทัด 11–12**

```ts
  },
});
```

ปิดค่าตั้ง
