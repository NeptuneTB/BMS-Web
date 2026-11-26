# `frontend/`

[หน้ารวม](../README.md) · [โฟลเดอร์แม่](../README.md)

หน้าเว็บ (React + Vite) — build เป็นไฟล์ HTML/JS/CSS แล้วให้ Nginx ส่งให้เบราว์เซอร์

## โฟลเดอร์ย่อย

| โฟลเดอร์ | จำนวนไฟล์ | มีอะไร |
|---|---|---|
| [`src/`](src/README.md) | 135 | โค้ดหน้าเว็บ: จุดเริ่มต้น (main.tsx → App.tsx) และโฟลเดอร์ย่อยตามหน้าที่ |

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`.env.example`](.env.example.md) | ตัวอย่างค่าตั้งของหน้าเว็บ (คัดลอกเป็น .env): path ของ API, ใช้ข้อมูลจำลองหรือไม่, บังคับล็อกอินในโหมดจำลอง |
| [`.gitignore`](.gitignore.md) | ไฟล์ของหน้าเว็บที่ไม่เก็บใน git (node_modules, dist, .env) |
| [`eslint.config.js`](eslint.config.js.md) | กฎตรวจคุณภาพโค้ดหน้าเว็บ (ESLint) — รันด้วย npm run lint -w frontend |
| [`index.html`](index.html.md) | หน้า HTML หน้าเดียวที่เบราว์เซอร์โหลดก่อน มีกล่อง <div id="root"> ให้ React วาดทั้งแอป แล้วโหลด src/main.tsx |
| [`package.json`](package.json.md) | รายชื่อไลบรารีของหน้าเว็บ และคำสั่ง dev / build / lint / preview |
| [`tsconfig.app.json`](tsconfig.app.json.md) | ค่าตั้ง TypeScript ของโค้ดหน้าเว็บ (src/) |
| [`tsconfig.json`](tsconfig.json.md) | ไฟล์รวมค่าตั้ง TypeScript ของหน้าเว็บ (ชี้ไป tsconfig.app.json และ tsconfig.node.json) |
| [`tsconfig.node.json`](tsconfig.node.json.md) | ค่าตั้ง TypeScript ของไฟล์ที่รันบน Node (vite.config.ts) |
| [`vite.config.ts`](vite.config.ts.md) | ค่าตั้ง Vite: ปลั๊กอิน React และส่งต่อคำขอ /api ไปที่ backend พอร์ต 3000 ตอนพัฒนา |
