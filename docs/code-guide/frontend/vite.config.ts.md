# `frontend/vite.config.ts`

> [หน้ารวม](../README.md) · [โฟลเดอร์ `frontend/`](README.md) · ไฟล์จริง: [`frontend/vite.config.ts`](../../../frontend/vite.config.ts)

## ไฟล์นี้ทำอะไร

ค่าตั้งของ Vite — เครื่องมือที่รันหน้าเว็บตอนพัฒนา (npm run dev) และแปลงโค้ดเป็นไฟล์พร้อมใช้งาน (npm run build)
สิ่งสำคัญในไฟล์นี้คือ "proxy": ส่งคำขอที่ขึ้นต้นด้วย /api ไปให้ backend

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import react from '@vitejs/plugin-react'
```

ดึงปลั๊กอิน React ของ Vite มาใช้ (ทำให้ Vite เข้าใจไฟล์ .tsx และรีเฟรชหน้าเว็บทันทีเมื่อแก้โค้ด)

**บรรทัด 2**

```ts
import { defineConfig, loadEnv } from 'vite'
```

ดึงฟังก์ชันของ Vite มาใช้: defineConfig (ช่วยเขียนค่าตั้งให้ถูกรูปแบบ) และ loadEnv (อ่านค่าจากไฟล์ .env)

**บรรทัด 4**

```ts
// https://vite.dev/config/
```

ลิงก์เอกสารของ Vite (คอมเมนต์ ไม่มีผลกับโปรแกรม)

**บรรทัด 5**

```ts
export default defineConfig(({ mode }) => {
```

เริ่มกำหนดค่าตั้ง โดยรับ "mode" มาด้วย (เช่น development ตอนพัฒนา หรือ production ตอน build)

**บรรทัด 6**

```ts
  const env = loadEnv(mode, process.cwd(), '')
```

อ่านค่าจากไฟล์ .env ของโฟลเดอร์ frontend มาเก็บไว้ในตัวแปร env

**บรรทัด 7**

```ts
  return {
```

เริ่มส่งค่าตั้งกลับให้ Vite

**บรรทัด 8**

```ts
    plugins: [react()],
```

เปิดใช้ปลั๊กอิน React

**บรรทัด 9**

```ts
    server: {
```

เริ่มค่าตั้งของเซิร์ฟเวอร์ตอนพัฒนา

**บรรทัด 10**

```ts
      port: Number(env.VITE_PORT ?? 5173),
```

พอร์ตของหน้าเว็บ ใช้ค่า VITE_PORT จาก .env ถ้าไม่มีใช้ 5173 (เปิดเว็บที่ http://localhost:5173)

**บรรทัด 11**

```ts
      proxy: {
```

เริ่มตั้ง proxy — ตัวส่งต่อคำขอ

**บรรทัด 12**

```ts
        // เรียก /api/* แล้วส่งต่อไป backend (NestJS)
```

คอมเมนต์อธิบายว่าคำขอ /api/* จะถูกส่งต่อไป backend

**บรรทัด 13**

```ts
        '/api': {
```

กำหนดว่าคำขอที่ URL ขึ้นต้นด้วย /api จะถูกส่งต่อ

**บรรทัด 14**

```ts
          target: env.VITE_BACKEND_URL ?? 'http://localhost:3000',
```

ส่งต่อไปที่ VITE_BACKEND_URL จาก .env ถ้าไม่มีใช้ http://localhost:3000 (ที่อยู่ของ backend)

**บรรทัด 15**

```ts
          changeOrigin: true,
```

ปรับหัวคำขอให้ดูเหมือนมาจาก backend เอง กัน backend ปฏิเสธคำขอที่มาจากพอร์ตอื่น

**บรรทัด 16–20**

```ts
        },
      },
    },
  }
})
```

ปิดวงเล็บของแต่ละส่วนตามลำดับ (proxy, server, ค่าตั้งทั้งหมด, ฟังก์ชัน)
