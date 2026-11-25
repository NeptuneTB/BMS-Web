# BMS Frontend

หน้าเว็บ Building management system (BMS) — React 19 + TypeScript + Vite, react-router-dom 7, TanStack Query 5

## คำสั่ง

```bash
npm run dev      # dev server
npm run build    # tsc -b && vite build
npm run lint     # eslint (มีกฎ react-hooks v7: ห้าม setState ตรง ๆ ใน useEffect)
```

## ที่มาของหน้าจอ

- หน้าทั้งหมดทำตาม mockup `~/Documents/Projects/BMS-mockup.zip` (HTML/JS ล้วน) — ดีไซน์ / ข้อความ / พฤติกรรม ให้ยึดตาม mockup
- CSS อยู่ใน `src/index.css` (ยกมาจาก style.css ของ mockup) ไม่ใช้ antd ในหน้าที่ทำตาม mockup
- สีหลักมาจาก `src/styles/variables.css` (`--blue: #a71489` สีม่วง, `--blue-dark`) แทนสีฟ้าของ mockup — ตัวอักษรบนปุ่มหลัก/หัวปฏิทินจึงเป็นสีขาว

## โครงสร้าง

- `src/api/*.api.ts` — ฟังก์ชันเรียก backend ผ่าน `client.ts` (fetch + cookie ล็อกอิน HttpOnly — หน้าเว็บไม่เก็บ token) หรือข้อมูลจำลองผ่าน `mock.ts`; สถานะจาก backend เป็นรหัสอังกฤษ แปลงเป็นไทยใน `status-codes.ts`
- `src/mocks/` — API จำลอง (`handlers.ts`), ข้อมูลตั้งต้นจาก mockup (`seed.ts`), รูป/เอกสารตัวอย่าง (`assets/`)
- `src/app/router/routes.tsx` — เส้นทางทั้งหมด (BrowserRouter, ไม่ใช้ hash route); แผงรายละเอียดอุปกรณ์เปิดด้วย query `?device=&record=` (`devicePath()` ใน `config/routes.ts`)
- `src/components/detail/` — แผงรายละเอียดด้านขวา (Request / Inspection / Service Person / Customer / Report)
- `src/components/layout/` — Sidebar, Topbar, NotificationBell, ProfileMenu
- `src/pages/` — home, category (UPS/Battery/Chiller/Electrical), my-request, my-account, manage, login + dashboard, work-orders, schedule-changes, reports, settings (ไม่มี mockup — ใช้ class ใน `index.css` ส่วน "หน้าใหม่": `tabs`, `stat-grid`, `simple-table`, `report-card`, `timeline`)
- อุปกรณ์ล็อกไว้ตายตัว (ไม่มีฟอร์มเพิ่ม/ลบ) แก้ได้แค่ Model / S/N / ตำแหน่ง — กฎตรวจอยู่ใน `schemas/equipment.schema.ts` (ขีดจำกัดจาก `@bms/shared`)
- ข้อมูลอุปกรณ์ / แบบฟอร์มตรวจ / ข้อความสถานะ / สิทธิ์ / บัญชีทดสอบของข้อมูลจำลอง มาจาก `@bms/shared` (ชุดเดียวกับ backend) — `mocks/seed.ts` มีแค่ข้อมูล Request ตัวอย่าง
- ยังไม่มีหน้า maintenance-plans / inspection-templates / ผลตรวจ checklist / audit-logs (รอยืนยัน — ไม่มีไฟล์โครง) และไม่มีหน้า buildings / locations (ตำแหน่งเป็นข้อความ), ไม่มีหน้าศูนย์แจ้งเตือน (ใช้กระดิ่ง)
- สิทธิ์: `usePermission()` อ่านจาก `user.permissions` ที่ backend ส่งมา (Super Admin ปรับได้ที่ ตั้งค่า > สิทธิ์ตามบทบาท) — ข้อมูลจำลองใช้ `DEFAULT_PERMISSIONS` ใน `types/permission.ts`; ห้ามเช็กบทบาทตรง ๆ เพื่อซ่อนปุ่ม
- ไฟล์แนบใช้ `components/detail/AttachmentsSection.tsx` ร่วมกัน (Request = ReportSection, Work Order)
- ฟีเจอร์ที่ไม่มีในข้อมูลจำลอง (Work Order / Dashboard / รายงาน / คำขอเลื่อน-ข้ามรอบ / Settings) เรียก `realBackendOnly()` ใน `api/mock.ts` — หน้าแสดงข้อความให้ต่อ backend จริง
- สถานะ "รอการยืนยัน": ช่างส่งงานผ่านเมนู More → Admin ยืนยัน / ส่งกลับ; ยืนยันอัตโนมัติตั้งในฟอร์มเพิ่ม Request (เก็บเป็น `autoConfirmHours`) — ข้อมูลจำลองตรวจครบเวลาทุกครั้งที่อ่านรายการ (`sweepAutoConfirm` ใน `mocks/handlers.ts`) ส่วนระบบจริงให้ Worker ทำ
- สถานะทุกตัวที่แสดงบนหน้าเว็บเป็นภาษาไทย: type ใน `src/types/` ใช้ค่าภาษาไทยโดยตรง (คอมเมนต์ท้ายบรรทัดคือรหัสภาษาอังกฤษของ backend) — แปลงที่ `api/status-codes.ts` (Request + Work Order สถานะ / ความเร่งด่วน)

## ตัวแปร .env

- `VITE_USE_MOCK` — ค่าเริ่มต้น `true`: ทุกฟังก์ชันใน `src/api` เรียก `src/mocks/handlers.ts` แทน (ข้อมูลเก็บใน localStorage `bms.mock.db`, ไฟล์อัปโหลดใน IndexedDB). ตั้ง `false` = ต่อ backend จริง (build ด้วย `false` จะตัดโค้ดข้อมูลจำลองออกจากไฟล์ที่ deploy)
- `VITE_AUTH_ENABLED` — ใช้เฉพาะตอนข้อมูลจำลอง: ค่าเริ่มต้น `false` ไม่บังคับล็อกอิน/ไม่ตรวจสิทธิ์ (ใช้ admin1 ซึ่งเป็น Super Admin เป็นผู้ใช้ปัจจุบัน). ต่อ backend จริงบังคับล็อกอินเสมอ
- รหัสผ่านขั้นต่ำ / ขนาดและนามสกุลไฟล์แนบ ตั้งที่ `.env` ของ backend (`PASSWORD_MIN_LENGTH`, `MAX_UPLOAD_MB`, `UPLOAD_FILE_EXTENSIONS`) — หน้าเว็บอ่านผ่าน `useClientConfig()` (`GET /client-config`); ข้อมูลจำลองใช้ค่าเริ่มต้นใน `api/client-config.api.ts` (รหัสผ่าน 6 ตัวอักษร)
- บัญชีทดสอบ (mock และ backend ที่ seed ด้วย `SEED_DEMO_USERS=true`): `admin1` (Super Admin), `admin2`–`admin3` (Admin) / `admin1234`, `tech1`–`tech4` (Technician) / `tech1234`, `user1`–`user4` (Viewer) / `user1234`
- ข้อมูลจำลองอยู่ใน localStorage `bms.mock.db.v3` — ถ้าเจอ `v2` เดิมจะย้ายข้อมูลและแปลงบทบาทให้อัตโนมัติ

## ข้อตกลงที่ตกลงกับผู้ใช้แล้ว

- ห้ามใส่ข้อมูลจำลองไว้ในหน้า/คอมโพเนนต์ — ข้อมูลทั้งหมดมาจาก `src/api` (ซึ่งสลับไป mock ได้)
- กระดิ่งแจ้งเตือนอยู่ทุกหน้า (รวม Home) และแสดงแจ้งเตือนรวมทั้งหมด ไม่กรองตามหน้า
- ไอคอนบนแถบบน (กระดิ่ง / user / เมนู) เป็นสีขาวทุกหน้า
- หน้าจัดการบัญชี (ช่าง / ผู้ใช้ทั่วไป / Admin) ไม่แสดง Status ทั้งในตารางและในแผงรายละเอียด
- ตัดส่วนที่มีเฉพาะใน demo ของ mockup ออก: กล่องบัญชีตัวอย่างหน้า Login, ปุ่ม Reset demo data
- คอมเมนต์ในโค้ดเขียนเป็นภาษาไทย
