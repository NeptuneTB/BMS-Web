# `backend/vitest.config.e2e.ts`

> [หน้ารวม](../README.md) · [โฟลเดอร์ `backend/`](README.md) · ไฟล์จริง: [`backend/vitest.config.e2e.ts`](../../../backend/vitest.config.e2e.ts)

## ไฟล์นี้ทำอะไร

ค่าตั้งของ Vitest สำหรับเทสต์ครบวงจร (e2e)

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

**บรรทัด 4**

```ts
  resolve: { tsconfigPaths: true },
```

เข้าใจทางลัด path ของ tsconfig

**บรรทัด 5**

```ts
  test: {
```

เริ่มค่าตั้งเทสต์

**บรรทัด 6**

```ts
    globals: true,
```

ใช้ describe / it / expect ได้โดยไม่ต้อง import

**บรรทัด 7**

```ts
    root: './',
```

โฟลเดอร์ราก

**บรรทัด 8**

```ts
    include: ['**/*.e2e-spec.ts'],
```

รันเฉพาะไฟล์ที่ลงท้ายด้วย .e2e-spec.ts

**บรรทัด 9–10**

```ts
  },
});
```

ปิดค่าตั้ง
