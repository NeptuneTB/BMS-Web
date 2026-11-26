# `frontend/src/`

[หน้ารวม](../../README.md) · [โฟลเดอร์แม่](../README.md)

โค้ดหน้าเว็บ: จุดเริ่มต้น (main.tsx → App.tsx) และโฟลเดอร์ย่อยตามหน้าที่

## โฟลเดอร์ย่อย

| โฟลเดอร์ | จำนวนไฟล์ | มีอะไร |
|---|---|---|
| [`api/`](api/README.md) | 16 | ฟังก์ชันเรียก backend — หนึ่งไฟล์ต่อหนึ่งโมดูลของ backend (ตอน VITE_USE_MOCK=true จะเรียกข้อมูลจำลองแทน) |
| [`app/`](app/README.md) | 7 | โครงของแอป: ตาราง URL → หน้า, ยามเฝ้าหน้า และบริการกลางที่ครอบทั้งแอป |
| [`components/`](components/README.md) | 47 | ชิ้นส่วนหน้าเว็บที่ใช้ซ้ำหลายหน้า |
| [`config/`](config/README.md) | 2 | ค่าตั้งของหน้าเว็บจาก .env และรายการ path ของทุกหน้า |
| [`constants/`](constants/README.md) | 5 | ค่าคงที่: หมวดอุปกรณ์, ชื่อเดือน/วัน, สถานะงานและสีป้าย, กลุ่มบัญชี |
| [`context/`](context/README.md) | 2 | กล่องข้อมูลกลาง: บัญชีที่ล็อกอินอยู่ (ทุกหน้าอ่านได้) |
| [`hooks/`](hooks/README.md) | 5 | ตัวช่วยที่หลายหน้าใช้: สิทธิ์ (usePermission), ล็อกอิน (useAuth), ข้อความแจ้ง (toast), ปุ่ม Esc, ค่าตั้งจาก backend |
| [`mocks/`](mocks/README.md) | 2 | backend จำลองในเบราว์เซอร์ (ใช้เมื่อ VITE_USE_MOCK=true) — ไว้ลองหน้าเว็บโดยไม่ต้องเปิด backend |
| [`pages/`](pages/README.md) | 29 | หน้าทั้งหมด — หนึ่งโฟลเดอร์ต่อหนึ่งหน้า (index.tsx คือตัวหน้า) |
| [`schemas/`](schemas/README.md) | 1 | กฎตรวจข้อมูลในฟอร์ม (Zod) |
| [`styles/`](styles/README.md) | 1 | ตัวแปรสี / ขนาดกลางของหน้าเว็บ |
| [`types/`](types/README.md) | 9 | นิยามรูปร่างข้อมูลฝั่งหน้าเว็บ (ผู้ใช้ อุปกรณ์ Request Work Order แจ้งเตือน) — สถานะเป็นข้อความไทย |
| [`utils/`](utils/README.md) | 4 | ตัวช่วยเล็ก ๆ: วันที่ ไฟล์ (ย่อรูป / ดาวน์โหลด) ชื่อแสดงผล และสร้างไฟล์ zip |

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`App.css`](App.css.md) | ไฟล์สไตล์ว่าง (สไตล์ทั้งหมดอยู่ใน index.css) |
| [`App.tsx`](App.tsx.md) | ชิ้นส่วนบนสุดของแอป: ครอบด้วยบริการกลาง (AppProviders) แล้วแสดงหน้าตาม URL (AppRoutes) |
| [`index.css`](index.css.md) | สไตล์ทั้งหมดของหน้าเว็บ: layout เมนู/แถบบน, ตาราง, ฟอร์ม, แผงรายละเอียด, ปฏิทิน, ป้ายสถานะ, modal, หน้าจอมือถือ และตอนพิมพ์ |
| [`main.tsx`](main.tsx.md) | จุดเริ่มต้นของหน้าเว็บ: โหลดสไตล์ แล้ววาด <App /> ลงในกล่อง root ของ index.html |
| [`vite-env.d.ts`](vite-env.d.ts.md) | บอก TypeScript ว่ามีค่าตั้ง VITE_* อะไรบ้างใน import.meta.env |
