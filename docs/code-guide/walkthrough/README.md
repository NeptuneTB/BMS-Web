# อธิบายโค้ดทีละบรรทัด — หน้ารวม

> สร้างโดย `node scripts/walkthrough.mjs` จากโน้ตใน `docs/code-guide/walkthrough-notes/` — อ่านภาพรวมก่อนที่ [../README.md](../README.md)

## `frontend/`

- [`.env.example`](frontend/.env.example.md) — ตัวอย่างไฟล์ค่าตั้งของหน้าเว็บ — คัดลอกเป็นไฟล์ .env แล้วแก้ค่าได้ (ไฟล์ .env จริงห้าม commit)
- [`eslint.config.js`](frontend/eslint.config.js.md) — กฎของ ESLint — เครื่องมือที่อ่านโค้ดแล้วเตือนเมื่อเขียนผิดรูปแบบหรือเสี่ยงบั๊ก (รันด้วย npm run lint)
- [`index.html`](frontend/index.html.md) — ไฟล์ HTML หน้าเดียวของทั้งเว็บ เบราว์เซอร์โหลดไฟล์นี้ก่อนเสมอ ข้างในเกือบว่าง มีแค่กล่องเปล่าให้ React เข้ามาวาดหน้าเว็บ
- [`vite.config.ts`](frontend/vite.config.ts.md) — ค่าตั้งของ Vite — เครื่องมือที่รันหน้าเว็บตอนพัฒนา (npm run dev) และแปลงโค้ดเป็นไฟล์พร้อมใช้งาน (npm run build)

## `frontend/src/`

- [`App.css`](frontend/src/App.css.md) — ไฟล์สไตล์ที่เหลือจากแม่แบบตอนสร้างโปรเจกต์ ปัจจุบันว่าง
- [`App.tsx`](frontend/src/App.tsx.md) — ตัวแอปในภาพใหญ่: ประกอบ 3 ชั้น — ระบบเปลี่ยนหน้า (BrowserRouter) → บริการกลาง (AppProviders) → ตารางเส้นทางของหน้าต่าง ๆ
- [`main.tsx`](frontend/src/main.tsx.md) — จุดเริ่มต้นของโปรแกรมหน้าเว็บ — index.html เรียกไฟล์นี้ ไฟล์นี้โหลดสไตล์ทั้งหมดแล้วสั่งให้ React วาดแอปลงในกล่อง "root"
- [`vite-env.d.ts`](frontend/src/vite-env.d.ts.md) — ไฟล์บอก TypeScript ว่ามีค่าตั้งจาก .env ชื่ออะไรบ้าง ไม่มีโค้ดที่ทำงานจริง มีแค่คำประกาศ (ไฟล์ .d.ts = declaration)

## `frontend/src/api/`

- [`attachments.api.ts`](frontend/src/api/attachments.api.ts.md) — ฟังก์ชันเรื่องไฟล์แนบ (รูป/เอกสาร) ของ Request — รูปแบบเดียวกับ auth.api.ts
- [`audit-logs.api.ts`](frontend/src/api/audit-logs.api.ts.md) — ฟังก์ชันดูบันทึกการใช้งาน (ใครทำอะไรเมื่อไร) — ยังไม่ได้ทำ
- [`auth.api.ts`](frontend/src/api/auth.api.ts.md) — ฟังก์ชันเรื่องเข้าสู่ระบบ 3 ตัว: login (เข้าสู่ระบบ), logout (ออกจากระบบ), me (ถามว่าใครล็อกอินอยู่)
- [`client.ts`](frontend/src/api/client.ts.md) — ตัวส่งคำขอไปหา backend กลาง — ตั้งใจให้ทุกไฟล์ใน api/ ส่งคำขอผ่านตัวนี้เมื่อมี backend จริง (แนบ token ล็อกอินให้อัตโนมั
- [`dashboard.api.ts`](frontend/src/api/dashboard.api.ts.md) — ฟังก์ชันดึงตัวเลขสำหรับหน้า Dashboard — ยังไม่ได้ทำ
- [`equipment.api.ts`](frontend/src/api/equipment.api.ts.md) — ฟังก์ชันเรื่องอุปกรณ์ — ตรงกับโมดูล equipment ของ backend รูปแบบเดียวกับ auth.api.ts
- [`inspection-templates.api.ts`](frontend/src/api/inspection-templates.api.ts.md) — ฟังก์ชันเรื่องแม่แบบ Checklist — ยังไม่ได้ทำทุกฟังก์ชัน
- [`inspections.api.ts`](frontend/src/api/inspections.api.ts.md) — ฟังก์ชันเรื่องงานตรวจทั้งหมด แบ่ง 4 กลุ่ม: Request / My Request / ปฏิทิน / รอบตรวจ (ยังไม่ทำ)
- [`maintenance-plans.api.ts`](frontend/src/api/maintenance-plans.api.ts.md) — ฟังก์ชันเรื่องแผนบำรุงรักษา (อุปกรณ์ไหนตรวจทุกกี่วัน/เดือน) — ยังไม่ได้ทำทุกฟังก์ชัน
- [`notifications.api.ts`](frontend/src/api/notifications.api.ts.md) — ฟังก์ชันดึงรายการแจ้งเตือนสำหรับกระดิ่งด้านบน — รูปแบบเดียวกับ auth.api.ts
- [`profile.api.ts`](frontend/src/api/profile.api.ts.md) — ฟังก์ชันของหน้า My Account (ข้อมูลของตัวเอง) — รูปแบบเดียวกับ auth.api.ts
- [`query-keys.ts`](frontend/src/api/query-keys.ts.md) — ชื่อเรียกกลางของข้อมูลแต่ละชุด ใช้กับ TanStack Query
- [`reports.api.ts`](frontend/src/api/reports.api.ts.md) — ฟังก์ชันเรื่องรายงานและการส่งออกเป็นไฟล์ — ยังไม่ได้ทำ
- [`seed.api.ts`](frontend/src/api/seed.api.ts.md) — ฟังก์ชันล้างข้อมูลกลับเป็นค่าเริ่มต้น — ยังไม่ได้ทำ (ปุ่มนี้ถูกตัดออกจากหน้าเว็บแล้ว)
- [`settings.api.ts`](frontend/src/api/settings.api.ts.md) — ฟังก์ชันเรื่องค่าตั้งระบบและบทบาท/สิทธิ์ — ยังไม่ได้ทำ
- [`users.api.ts`](frontend/src/api/users.api.ts.md) — ฟังก์ชันจัดการบัญชีผู้ใช้ (ใช้ในหน้าจัดการบัญชี) — ทุกฟังก์ชันใช้รูปแบบเดียวกับ auth.api.ts
- [`work-orders.api.ts`](frontend/src/api/work-orders.api.ts.md) — ฟังก์ชันเรื่องงานซ่อม (Work Order) — ยังไม่ได้ทำทุกฟังก์ชัน (มีแค่ชื่อกับ TODO) และยังไม่มีหน้าไหนเรียกใช้

## `frontend/src/app/layouts/`

- [`AdminLayout.tsx`](frontend/src/app/layouts/AdminLayout.tsx.md) — โครงหน้าสำหรับส่วนตั้งค่าระบบ — ยังเป็นโครงว่าง ยังไม่มีไฟล์ไหนเรียกใช้
- [`AuthLayout.tsx`](frontend/src/app/layouts/AuthLayout.tsx.md) — โครงหน้าสำหรับหน้าเข้าสู่ระบบ — ยังเป็นโครงว่าง ยังไม่มีไฟล์ไหนเรียกใช้ (หน้า Login จัดหน้าตาเอง)

## `frontend/src/app/providers/`

- [`AppProviders.tsx`](frontend/src/app/providers/AppProviders.tsx.md) — รวมบริการกลางที่ทุกหน้าต้องใช้ไว้ครอบทั้งแอป
- [`QueryProvider.tsx`](frontend/src/app/providers/QueryProvider.tsx.md) — ตั้งค่า TanStack Query — ตัวช่วยโหลดข้อมูลจาก API ที่จำข้อมูลไว้ (cache) ไม่ต้องโหลดซ้ำทุกครั้งที่เปิดหน้า
- [`ThemeProvider.tsx`](frontend/src/app/providers/ThemeProvider.tsx.md) — โครงสำหรับตั้งธีมของ Ant Design (ชุดปุ่ม/ฟอร์มสำเร็จรูป) — ยังไม่ได้ใช้ เพราะหน้าตาม mockup ใช้ CSS ของตัวเอง

## `frontend/src/app/router/`

- [`ProtectedRoute.tsx`](frontend/src/app/router/ProtectedRoute.tsx.md) — "ยามเฝ้าหน้า" — ครอบหน้าที่ต้องล็อกอินหรือต้องมีสิทธิ์ ถ้าไม่ผ่านจะพาไปหน้าอื่น
- [`routes.tsx`](frontend/src/app/router/routes.tsx.md) — ตารางเส้นทาง: บอกว่าที่อยู่ (URL) แต่ละอันแสดงหน้าไหน

## `frontend/src/config/`

- [`env.ts`](frontend/src/config/env.ts.md) — อ่านค่าตั้งจาก .env มาเก็บในตัวแปร env ตัวเดียว ไฟล์อื่นเรียก env.useMock, env.authEnabled ฯลฯ ได้เลย
- [`routes.ts`](frontend/src/config/routes.ts.md) — รายชื่อที่อยู่ (URL) ของทุกหน้า และฟังก์ชันสร้างที่อยู่ของแผงรายละเอียดอุปกรณ์

## `frontend/src/context/`

- [`auth-context.ts`](frontend/src/context/auth-context.ts.md) — สร้าง "กล่องข้อมูลกลาง" ของการล็อกอิน (AuthContext) — หน้าไหนก็หยิบไปถามได้ว่าใครล็อกอินอยู่
- [`AuthContext.tsx`](frontend/src/context/AuthContext.tsx.md) — ตัวจัดการการล็อกอินจริง (AuthProvider) — ตอนเปิดเว็บจะถาม backend ว่าใครล็อกอินอยู่ แล้วใส่ข้อมูลผู้ใช้

## `frontend/src/hooks/`

- [`useAuth.ts`](frontend/src/hooks/useAuth.ts.md) — ทางลัดให้หน้าไหนก็ได้ถามว่า "ตอนนี้ใครล็อกอินอยู่" และเรียก login / logout ได้ — หยิบของจากกล่องข้อมูลกลาง AuthContext
- [`useDebounce.ts`](frontend/src/hooks/useDebounce.ts.md) — ตัวหน่วงค่า — ตั้งใจใช้รอให้ผู้ใช้หยุดพิมพ์ก่อนค่อยค้นหา ตอนนี้ยังเป็นโครง (ส่งค่ากลับทันทีโดยไม่หน่วง) และยังไม่มีใครเร
- [`useEscape.ts`](frontend/src/hooks/useEscape.ts.md) — ทำให้กดปุ่ม Esc แล้วปิดกล่องที่เปิดอยู่ (แผงขวา ปฏิทิน หน้าต่าง เมนู) ได้ โดยปิดเฉพาะกล่องที่เปิดล่าสุด
- [`useHashRoute.ts`](frontend/src/hooks/useHashRoute.ts.md) — โครงเดิมสำหรับเปลี่ยนหน้าแบบใช้เครื่องหมาย # ใน URL — ไม่ได้ใช้แล้ว เพราะเว็บเปลี่ยนไปใช้ BrowserRouter (ลบได้)
- [`useModal.ts`](frontend/src/hooks/useModal.ts.md) — โครงสำหรับเปิด/ปิดหน้าต่าง modal — ยังไม่ได้ทำ และยังไม่มีใครเรียกใช้
- [`usePagination.ts`](frontend/src/hooks/usePagination.ts.md) — โครงสำหรับจำหน้าที่ / จำนวนแถวต่อหน้า / การเรียงของตารางขนาดใหญ่ — ยังไม่ได้ทำ
- [`usePermission.ts`](frontend/src/hooks/usePermission.ts.md) — ตารางสิทธิ์ตามบทบาท — ตอบคำถามว่าผู้ใช้ที่ล็อกอินอยู่ทำสิ่งต่าง ๆ ได้ไหม ใช้ซ่อน/แสดงปุ่มและเมนู
- [`useToast.ts`](frontend/src/hooks/useToast.ts.md) — ระบบข้อความแจ้งเตือนชั่วคราวมุมขวาล่าง (toast) — เรียก toast('ข้อความ') จากที่ไหนก็ได้ ข้อความจะโผล่แล้วหายเองใน 3 วินาท

## `frontend/src/styles/`

- [`variables.css`](frontend/src/styles/variables.css.md) — ค่าสีและขนาดหลักของทั้งเว็บ (CSS variables) — ไฟล์อื่นเรียกใช้ด้วย var(--ชื่อ) แก้ที่นี่ที่เดียวแล้วทุกหน้าเปลี่ยนตาม
