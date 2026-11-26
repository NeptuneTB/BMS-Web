# `backend/`

[หน้ารวม](../README.md) · [โฟลเดอร์แม่](../README.md)

ระบบหลังบ้าน (NestJS) — มีสองโปรแกรมที่ใช้โค้ดชุดเดียวกัน: API (รับคำขอจากหน้าเว็บ, src/main.ts) และ Worker (งานเบื้องหลังตามเวลา / ตาม event, src/worker.ts)

## โฟลเดอร์ย่อย

| โฟลเดอร์ | จำนวนไฟล์ | มีอะไร |
|---|---|---|
| [`assets/`](assets/README.md) | 1 | ไฟล์ประกอบที่ backend ใช้ตอนรัน (ฟอนต์ภาษาไทยสำหรับรายงาน PDF) |
| [`prisma/`](prisma/README.md) | 5 | พิมพ์เขียวฐานข้อมูล (schema.prisma), ไฟล์ migration ที่สร้างตารางจริง และสคริปต์ใส่ข้อมูลตั้งต้น |
| [`src/`](src/README.md) | 126 | โค้ดของ backend: จุดเริ่มต้น API (main.ts) / Worker (worker.ts), ทะเบียนโมดูล (app.module.ts) และโฟลเดอร์ย่อยตามหน้าที่ |
| [`test/`](test/README.md) | 1 | ชุดทดสอบแบบ end-to-end (เรียก API จริงกับฐานข้อมูลจริง) |

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`.env.example`](.env.example.md) | ตัวอย่างค่าตั้งของ backend (คัดลอกเป็น .env สำหรับ dev — ระบบจริง bms.sh init สร้าง .env.production ให้): พอร์ต, ฐานข้อมูล, Redis, secret ของ token, cookie, ที่เก็บไฟล์, ชนิด/ขนาดไฟล์ที่อัปโหลดได้, ความยาวรหัสผ่าน |
| [`.gitattributes`](.gitattributes.md) | ให้ git เก็บไฟล์ใน backend แบบขึ้นบรรทัด LF |
| [`.gitignore`](.gitignore.md) | ไฟล์ของ backend ที่ไม่เก็บใน git (dist, .env, ไฟล์อัปโหลดตอน dev, Prisma Client ที่สร้างอัตโนมัติ) |
| [`.oxlintrc.json`](.oxlintrc.json.md) | ค่าตั้งตัวตรวจคุณภาพโค้ด oxlint ของ backend (npm run lint -w backend) |
| [`nest-cli.json`](nest-cli.json.md) | ค่าตั้ง Nest CLI: เปิด plugin ของ Swagger ให้อ่าน DTO / คอมเมนต์ แล้วสร้างเอกสาร API อัตโนมัติ |
| [`package.json`](package.json.md) | รายชื่อไลบรารีของ backend และคำสั่ง เช่น start:dev (API), start:worker:dev (Worker), prisma:migrate / deploy / seed, test, openapi:export |
| [`prisma.config.ts`](prisma.config.ts.md) | ค่าตั้งของ Prisma CLI: ที่อยู่ schema, โฟลเดอร์ migration, คำสั่ง seed และ DATABASE_URL จาก .env |
| [`tsconfig.build.json`](tsconfig.build.json.md) | ค่าตั้ง TypeScript ตอน build backend (ไม่รวมไฟล์ทดสอบ) |
| [`tsconfig.json`](tsconfig.json.md) | ค่าตั้ง TypeScript ของ backend |
| [`vitest.config.e2e.ts`](vitest.config.e2e.ts.md) | ค่าตั้งเครื่องมือทดสอบ Vitest สำหรับชุดทดสอบ e2e |
| [`vitest.config.ts`](vitest.config.ts.md) | ค่าตั้งเครื่องมือทดสอบ Vitest สำหรับ unit test (npm test) |
