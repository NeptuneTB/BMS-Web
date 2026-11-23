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
- [`index.css`](frontend/src/index.css.md) — สไตล์ (หน้าตา) ของทุกหน้าในเว็บ ยกมาจาก mockup — สี ขนาดตัวอักษร ระยะห่าง ตาราง ปุ่ม แผง ปฏิทิน ฯลฯ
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

## `frontend/src/components/calendar/`

- [`CalendarModal.tsx`](frontend/src/components/calendar/CalendarModal.tsx.md) — ปฏิทินรายเดือนเต็มจอ (ด้านขวาของเมนูซ้าย) — วันไหนมีงานจะมีป้าย "มีการตรวจสอบ" กดวันนั้นแล้วเห็นรายการงาน
- [`DayPopup.tsx`](frontend/src/components/calendar/DayPopup.tsx.md) — กล่องรายการงานในวันที่กดจากปฏิทิน — แต่ละงานแสดงอุปกรณ์ หมวด สถานะ Model/S/N บริการ ตำแหน่ง และปุ่ม "เปิดรายละเอียด"

## `frontend/src/components/charts/`

- [`EChart.tsx`](frontend/src/components/charts/EChart.tsx.md) — โครงกล่องกราฟสำหรับหน้า Dashboard (จะใช้ Apache ECharts) — ยังไม่ได้ทำ

## `frontend/src/components/common/`

- [`EmptyState.tsx`](frontend/src/components/common/EmptyState.tsx.md) — ข้อความกลางกล่องเมื่อไม่มีข้อมูลหรือกำลังโหลด (ใช้ในแผงรายละเอียดและแผงจัดการบัญชี)
- [`ErrorBoundary.tsx`](frontend/src/components/common/ErrorBoundary.tsx.md) — โครงตัวกันหน้าเว็บพังทั้งหน้าเมื่อชิ้นส่วนใดเกิดข้อผิดพลาด — ยังไม่ได้ทำ ยังไม่มีใครเรียกใช้
- [`PageHeader.tsx`](frontend/src/components/common/PageHeader.tsx.md) — โครงหัวหน้าเพจ (ชื่อหน้า + ปุ่ม) สำหรับหน้าตาม architecture — ยังไม่ได้ทำ
- [`PermissionGate.tsx`](frontend/src/components/common/PermissionGate.tsx.md) — โครงตัวแสดงเนื้อหาเฉพาะเมื่อผู้ใช้มีสิทธิ์ — ยังไม่ได้ทำ (ปัจจุบันแต่ละหน้าใช้ usePermission ตรง ๆ)

## `frontend/src/components/detail/`

- [`DetailHeader.tsx`](frontend/src/components/detail/DetailHeader.tsx.md) — หัวแผงรายละเอียด: วันที่ของงาน + ปุ่มเปิดปฏิทินอุปกรณ์ + ปุ่ม Duplicate + เมนู More
- [`DetailPanel.tsx`](frontend/src/components/detail/DetailPanel.tsx.md) — แผงรายละเอียดที่เลื่อนออกมาด้านขวาเมื่อกดอุปกรณ์หรือ Request — เป็น "ศูนย์กลาง" ของแผง:
- [`DuplicateDialog.tsx`](frontend/src/components/detail/DuplicateDialog.tsx.md) — หน้าต่างคัดลอกงาน: เลือกวันที่ใหม่ แล้วสร้างงานใหม่ที่มีหัวข้อ Request เดิม (ส่วนข้อมูลช่างและลายเซ็นเว้นว่างให้กรอกใหม่
- [`KvRow.tsx`](frontend/src/components/detail/KvRow.tsx.md) — แถวตาราง "ชื่อหัวข้อ (ช่องซ้ายสีเทา) : ค่า (ช่องขวาสีขาว)" ใช้ซ้ำทั่วแผงรายละเอียดและแผงจัดการบัญชี
- [`MoreMenu.tsx`](frontend/src/components/detail/MoreMenu.tsx.md) — ปุ่ม More ในหัวแผง: Print (พิมพ์แผง), Export (.json), Mark as Completed (ทำเครื่องหมายเสร็จ), Delete (ลบ — มีหน้าต่างยืน
- [`SectionHeader.tsx`](frontend/src/components/detail/SectionHeader.tsx.md) — หัวข้อของแต่ละส่วนในแผง พร้อมปุ่ม Edit (ก่อนแก้) หรือ Cancel / Save (ระหว่างแก้) — ถ้าไม่มีสิทธิ์แก้ จะไม่แสดงปุ่ม
- [`SlidePanel.tsx`](frontend/src/components/detail/SlidePanel.tsx.md) — กรอบแผงที่เลื่อนออกมาจากด้านขวา (มีหัวแผง ปุ่มปิด และเนื้อหา) ใช้ร่วมกันทั้งแผงรายละเอียด ฟอร์มเพิ่ม Request และแผงจัดกา

## `frontend/src/components/detail/report/`

- [`DocCard.tsx`](frontend/src/components/detail/report/DocCard.tsx.md) — แถวเอกสาร 1 ไฟล์: ป้ายชนิดไฟล์ (PDF/XLSX ฯลฯ) ชื่อไฟล์ ชนิด·ขนาด และปุ่ม Open / Download / ลบ
- [`DocList.tsx`](frontend/src/components/detail/report/DocList.tsx.md) — การ์ด Documents: หัวการ์ด (จำนวนไฟล์ + ปุ่ม Download all files) และรายการเอกสาร
- [`ImageCard.tsx`](frontend/src/components/detail/report/ImageCard.tsx.md) — รูป 1 รูปในการ์ด Images: รูปย่อ (กดดูได้) ปุ่มลบ ชื่อไฟล์ ชนิด·ขนาด และลิงก์ View
- [`ImageGrid.tsx`](frontend/src/components/detail/report/ImageGrid.tsx.md) — การ์ด Images: หัวการ์ด (จำนวนรูป + ปุ่ม Download all images) และตารางรูปย่อ
- [`ImageViewer.tsx`](frontend/src/components/detail/report/ImageViewer.tsx.md) — หน้าต่างดูรูปขนาดใหญ่ เลื่อนดูรูปก่อนหน้า/ถัดไปได้ (วนรอบ) พร้อมปุ่ม Download และ Close

## `frontend/src/components/detail/sections/`

- [`InspectionSection.tsx`](frontend/src/components/detail/sections/InspectionSection.tsx.md) — ส่วน Inspection Details — แบบฟอร์มตรวจไฟฟ้า (หม้อแปลง / แผงแรงต่ำ / แรงสูง) วาดตามรายการหัวข้อที่โหลดมา
- [`PersonSection.tsx`](frontend/src/components/detail/sections/PersonSection.tsx.md) — ส่วนผู้ลงนาม ใช้ 2 ครั้งในแผง: Service Person (ฝั่งช่าง) และ Customer (ฝั่งลูกค้า) — บริษัท ชื่อ ลายเซ็น วันที่
- [`ReportSection.tsx`](frontend/src/components/detail/sections/ReportSection.tsx.md) — ส่วน Report ในแผง: แสดงรูปและเอกสารของงาน, ปุ่ม + Image / + File อัปโหลด, เปิดดู, ดาวน์โหลดทีละไฟล์หรือทั้งหมด (.zip), แ
- [`RequestSection.tsx`](frontend/src/components/detail/sections/RequestSection.tsx.md) — ส่วน Request ในแผง: วันที่, Model / S/N (เฉพาะอุปกรณ์ที่มี Detail), บริการ, รายละเอียด, ตำแหน่ง, สถานะงาน

## `frontend/src/components/forms/`

- [`EquipmentSelect.tsx`](frontend/src/components/forms/EquipmentSelect.tsx.md) — โครงช่องค้นหาและเลือกอุปกรณ์ — ยังไม่ได้ทำ
- [`FileUploader.tsx`](frontend/src/components/forms/FileUploader.tsx.md) — โครงช่องอัปโหลดไฟล์ที่ตรวจชนิดและขนาดก่อนส่ง — ยังไม่ได้ทำ
- [`FormField.tsx`](frontend/src/components/forms/FormField.tsx.md) — โครงช่องกรอกฟอร์มที่แสดงข้อความผิดพลาดใต้ช่อง — ยังไม่ได้ทำ
- [`RecurrenceInput.tsx`](frontend/src/components/forms/RecurrenceInput.tsx.md) — โครงช่องกำหนดรอบตรวจ — ยังไม่ได้ทำ
- [`UserSelect.tsx`](frontend/src/components/forms/UserSelect.tsx.md) — โครงช่องเลือกผู้รับผิดชอบ — ยังไม่ได้ทำ

## `frontend/src/components/layout/`

- [`AppLayout.tsx`](frontend/src/components/layout/AppLayout.tsx.md) — โครงหน้าหลักของทุกหน้า (ยกเว้น Login): เมนูซ้าย + แถบบน + พื้นที่เนื้อหา และตั้งชื่อแท็บเบราว์เซอร์ตามหน้า
- [`NotificationBell.tsx`](frontend/src/components/layout/NotificationBell.tsx.md) — กระดิ่งแจ้งเตือนมุมบน: แสดงตัวเลขจำนวนงานที่ใกล้ถึงกำหนด/เลยกำหนด กดแล้วเห็นรายการ กดรายการแล้วไปเปิดงานนั้น
- [`ProfileMenu.tsx`](frontend/src/components/layout/ProfileMenu.tsx.md) — เมนูไอคอนคนมุมขวาบน: แสดงชื่อและบทบาท, ไปหน้า My Account, เข้าสู่ระบบบัญชีอื่น (สลับบัญชี), ออกจากระบบ
- [`Sidebar.tsx`](frontend/src/components/layout/Sidebar.tsx.md) — เมนูซ้าย — แสดงเมนูตามสิทธิ์ของผู้ใช้ เมนูของหน้าที่เปิดอยู่จะถูกไฮไลต์
- [`Topbar.tsx`](frontend/src/components/layout/Topbar.tsx.md) — แถบสีม่วงด้านบน: ปุ่มเมนู (แสดงเฉพาะจอเล็ก), กระดิ่งแจ้งเตือน, เมนูโปรไฟล์ — ไอคอนเป็นสีขาวทุกหน้า

## `frontend/src/components/tables/`

- [`DataTable.tsx`](frontend/src/components/tables/DataTable.tsx.md) — โครงตารางขนาดใหญ่ที่แบ่งหน้า/เรียง/กรองที่ backend — ยังไม่ได้ทำ
- [`TableToolbar.tsx`](frontend/src/components/tables/TableToolbar.tsx.md) — โครงแถบค้นหาและปุ่มเหนือตาราง — ยังไม่ได้ทำ

## `frontend/src/components/ui/`

- [`Avatar.tsx`](frontend/src/components/ui/Avatar.tsx.md) — รูปโปรไฟล์วงกลม — ถ้าผู้ใช้ไม่มีรูป จะแสดงไอคอนคนแทน
- [`Button.tsx`](frontend/src/components/ui/Button.tsx.md) — ปุ่มมาตรฐานของเว็บ — มีไอคอนและข้อความ เลือกสีได้ (หลัก / ฟ้า / อันตราย / เล็ก)
- [`ConfirmDialog.tsx`](frontend/src/components/ui/ConfirmDialog.tsx.md) — หน้าต่างถามยืนยันก่อนทำสิ่งที่ย้อนกลับไม่ได้ (เช่น ลบ) — มีปุ่ม Cancel กับปุ่มยืนยัน สร้างจาก Modal
- [`Icon.tsx`](frontend/src/components/ui/Icon.tsx.md) — คลังไอคอนทั้งหมดของเว็บ (วาดด้วย SVG — ภาพเวกเตอร์ที่ขยายแล้วไม่แตก) เรียกใช้ด้วยชื่อ เช่น <Icon name="bell" />
- [`ListTable.tsx`](frontend/src/components/ui/ListTable.tsx.md) — ตารางรายการมาตรฐาน — ใช้ในทุกหน้าที่มีตาราง (Home, หมวดอุปกรณ์, My Request, จัดการบัญชี)
- [`MenuItem.tsx`](frontend/src/components/ui/MenuItem.tsx.md) — รายการ 1 บรรทัดในเมนูเด้ง (เช่น "Delete account" ในเมนู More)
- [`Modal.tsx`](frontend/src/components/ui/Modal.tsx.md) — หน้าต่างกลางจอ (modal) — มีหัวเรื่อง ปุ่มปิด เนื้อหา และปุ่มด้านล่าง ปิดได้ด้วยการคลิกพื้นหลังหรือกด Esc
- [`PopupMenu.tsx`](frontend/src/components/ui/PopupMenu.tsx.md) — เมนูเล็กที่เด้งออกมาใต้ปุ่ม (เมนู More, เมนูโปรไฟล์, รายการกระดิ่ง) — ปิดเมื่อคลิกนอกเมนู กด Esc หรือกดรายการในเมนู
- [`SignaturePad.tsx`](frontend/src/components/ui/SignaturePad.tsx.md) — ช่องเซ็นชื่อด้วยเมาส์หรือนิ้ว — วาดบนผืน canvas แล้วส่งลายเซ็นออกเป็นรูป (ข้อความ data URL) ทุกครั้งที่ยกปากกา
- [`StatusBadge.tsx`](frontend/src/components/ui/StatusBadge.tsx.md) — ป้ายสีแสดงสถานะงาน (เช่น รอดำเนินการ / เสร็จสิ้น)
- [`Toast.tsx`](frontend/src/components/ui/Toast.tsx.md) — กล่องแสดงข้อความแจ้งเตือนชั่วคราวมุมขวาล่าง — วางไว้ครั้งเดียวใน AppProviders ข้อความมาจาก toast() ใน hooks/useToast.ts

## `frontend/src/config/`

- [`env.ts`](frontend/src/config/env.ts.md) — อ่านค่าตั้งจาก .env มาเก็บในตัวแปร env ตัวเดียว ไฟล์อื่นเรียก env.useMock, env.authEnabled ฯลฯ ได้เลย
- [`routes.ts`](frontend/src/config/routes.ts.md) — รายชื่อที่อยู่ (URL) ของทุกหน้า และฟังก์ชันสร้างที่อยู่ของแผงรายละเอียดอุปกรณ์

## `frontend/src/constants/`

- [`categories.ts`](frontend/src/constants/categories.ts.md) — รายชื่อหมวดอุปกรณ์ที่แสดงในเมนูซ้าย
- [`date.ts`](frontend/src/constants/date.ts.md) — ชื่อเดือนและชื่อวันแบบย่อ ทั้งภาษาไทยและภาษาอังกฤษ สำหรับแสดงในปฏิทิน
- [`manage.ts`](frontend/src/constants/manage.ts.md) — ข้อมูลของหน้าจัดการบัญชีแต่ละกลุ่ม และชื่อบทบาทสำหรับแสดงผล
- [`status.ts`](frontend/src/constants/status.ts.md) — รายชื่อสถานะงานทั้งหมด และสีของป้ายสถานะแต่ละแบบ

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

## `frontend/src/mocks/`

- [`handlers.ts`](frontend/src/mocks/handlers.ts.md) — "backend ปลอม" ที่ทำงานในเบราว์เซอร์ทั้งหมด ใช้ระหว่างที่ยังไม่มี backend จริง (เปิดด้วย VITE_USE_MOCK=true)
- [`seed.ts`](frontend/src/mocks/seed.ts.md) — ข้อมูลตั้งต้นของ backend ปลอม (ยกมาจาก mockup): รายชื่ออุปกรณ์ 17 ตัว, แบบฟอร์มตรวจไฟฟ้า 3 แบบ, บัญชีทดสอบ 11 บัญชี,

## `frontend/src/pages/audit-logs/`

- [`index.tsx`](frontend/src/pages/audit-logs/index.tsx.md) — หน้าดูบันทึกการใช้งาน (ใครทำอะไรเมื่อไร) — ยังเป็นโครงว่าง

## `frontend/src/pages/battery/`

- [`index.tsx`](frontend/src/pages/battery/index.tsx.md) — หน้า Battery — เรียก CategoryPage พร้อมบอกว่าเป็นหมวด battery

## `frontend/src/pages/category/`

- [`CategoryPage.tsx`](frontend/src/pages/category/CategoryPage.tsx.md) — หน้ารายการอุปกรณ์ของแต่ละหมวด (ใช้ร่วมกันทั้ง UPS / Battery / Chiller / Electrical)

## `frontend/src/pages/chiller/`

- [`index.tsx`](frontend/src/pages/chiller/index.tsx.md) — หน้า Chiller — เรียก CategoryPage พร้อมบอกว่าเป็นหมวด chiller

## `frontend/src/pages/dashboard/`

- [`index.tsx`](frontend/src/pages/dashboard/index.tsx.md) — หน้า Dashboard (สรุปตัวเลขและกราฟ) — ยังเป็นโครงว่าง

## `frontend/src/pages/electrical-system/`

- [`index.tsx`](frontend/src/pages/electrical-system/index.tsx.md) — หน้า Electrical System — เรียก CategoryPage พร้อมบอกว่าเป็นหมวด electrical

## `frontend/src/pages/equipment/`

- [`EquipmentDetail.tsx`](frontend/src/pages/equipment/EquipmentDetail.tsx.md) — หน้ารายละเอียดอุปกรณ์ (ข้อมูล เอกสาร แผนตรวจ ประวัติตรวจ ประวัติซ่อม) — ยังเป็นโครงว่าง
- [`EquipmentForm.tsx`](frontend/src/pages/equipment/EquipmentForm.tsx.md) — ฟอร์มเพิ่ม/แก้อุปกรณ์ — ยังเป็นโครงว่าง
- [`index.tsx`](frontend/src/pages/equipment/index.tsx.md) — หน้าทะเบียนอุปกรณ์ทั้งหมด — ยังเป็นโครงว่าง (ฟังก์ชัน Import จาก Excel จะไม่ทำ เพราะตกลงว่าไม่ต้องนำเข้าข้อมูล)

## `frontend/src/pages/home/`

- [`index.tsx`](frontend/src/pages/home/index.tsx.md) — หน้าแรก (Home): รูปอาคาร, ปุ่ม "ปฏิทินรวม" (ปฏิทินทุกอุปกรณ์), และตารางงานตรวจที่กำลังจะถึง 6 รายการ
- [`UpcomingList.tsx`](frontend/src/pages/home/UpcomingList.tsx.md) — ตารางงานที่กำลังจะถึงในหน้า Home: วันที่ | อุปกรณ์ | หมวด | สถานะ — สร้างจากตารางมาตรฐาน ListTable

## `frontend/src/pages/inspection-templates/`

- [`index.tsx`](frontend/src/pages/inspection-templates/index.tsx.md) — หน้าแม่แบบ Checklist — ยังเป็นโครงว่าง
- [`TemplateEditor.tsx`](frontend/src/pages/inspection-templates/TemplateEditor.tsx.md) — หน้าแก้หัวข้อใน Checklist — ยังเป็นโครงว่าง (คำตอบทุกหัวข้อจะเป็น ผ่าน/ไม่ผ่าน ตามที่ตกลง)

## `frontend/src/pages/inspections/`

- [`index.tsx`](frontend/src/pages/inspections/index.tsx.md) — หน้ารอบตรวจทั้งหมด / งานที่ได้รับมอบหมาย — ยังเป็นโครงว่าง
- [`InspectionRun.tsx`](frontend/src/pages/inspections/InspectionRun.tsx.md) — หน้าบันทึกผลตรวจ — ยังเป็นโครงว่าง

## `frontend/src/pages/login/`

- [`index.tsx`](frontend/src/pages/login/index.tsx.md) — หน้าเข้าสู่ระบบ: กรอก Username / Password แล้วกด Login → ส่งให้ระบบล็อกอิน (useAuth) ตรวจ

## `frontend/src/pages/maintenance-plans/`

- [`index.tsx`](frontend/src/pages/maintenance-plans/index.tsx.md) — หน้าแผนบำรุงรักษา — ยังเป็นโครงว่าง
- [`PlanForm.tsx`](frontend/src/pages/maintenance-plans/PlanForm.tsx.md) — ฟอร์มแผนบำรุงรักษา (อุปกรณ์ แม่แบบ รอบตรวจ ผู้รับผิดชอบ) — ยังเป็นโครงว่าง

## `frontend/src/pages/manage/`

- [`AccountForm.tsx`](frontend/src/pages/manage/AccountForm.tsx.md) — ฟอร์มเพิ่มบัญชีใหม่ (แผงด้านขวา): ชื่อ นามสกุล รหัสพนักงาน ตำแหน่ง บริษัท Username Password
- [`ManageAccountsPage.tsx`](frontend/src/pages/manage/ManageAccountsPage.tsx.md) — หน้าจัดการบัญชี (ใช้ร่วมกันทั้ง 3 กลุ่ม: ช่าง / ผู้ใช้ทั่วไป / Admin) — ตารางรายชื่อ ปุ่ม Add และแผงจัดการด้านขวา
- [`ManagePanel.tsx`](frontend/src/pages/manage/ManagePanel.tsx.md) — แผงจัดการบัญชี 1 คน (ด้านขวา): ดู/แก้ข้อมูลส่วนตัว, แก้ Username และบทบาท (เฉพาะกลุ่ม Admin),

## `frontend/src/pages/manage-admin/`

- [`index.tsx`](frontend/src/pages/manage-admin/index.tsx.md) — หน้าจัดการบัญชีกลุ่ม Admin (Super Admin + Admin) — เรียกหน้าจัดการบัญชีกลาง

## `frontend/src/pages/manage-tech/`

- [`index.tsx`](frontend/src/pages/manage-tech/index.tsx.md) — หน้าจัดการบัญชีช่าง (Technician) — เรียกหน้าจัดการบัญชีกลาง

## `frontend/src/pages/manage-user/`

- [`index.tsx`](frontend/src/pages/manage-user/index.tsx.md) — หน้าจัดการบัญชีผู้ใช้ทั่วไป (Viewer) — เรียกหน้าจัดการบัญชีกลาง

## `frontend/src/pages/my-account/`

- [`AccountHead.tsx`](frontend/src/pages/my-account/AccountHead.tsx.md) — หัวของหน้า My Account และฟอร์มย่อย: ชื่อหน้า + คำอธิบาย + เส้นคั่น
- [`ChangePasswordForm.tsx`](frontend/src/pages/my-account/ChangePasswordForm.tsx.md) — ฟอร์มเปลี่ยนรหัสผ่าน: รหัสเดิม, รหัสใหม่, ยืนยันรหัสใหม่ — ตรวจว่ากรอกครบ ตรงกัน และไม่ซ้ำรหัสเดิม
- [`EditProfileForm.tsx`](frontend/src/pages/my-account/EditProfileForm.tsx.md) — ฟอร์มแก้ข้อมูลส่วนตัว (ชื่อ นามสกุล รหัสพนักงาน ตำแหน่ง) และเปลี่ยนรูปโปรไฟล์ (กดที่รูป)
- [`index.tsx`](frontend/src/pages/my-account/index.tsx.md) — หน้า My Account: แสดงข้อมูลส่วนตัวและบทบาท ปุ่ม Edit profile และ Change password

## `frontend/src/pages/my-request/`

- [`AddRequestForm.tsx`](frontend/src/pages/my-request/AddRequestForm.tsx.md) — ฟอร์มแจ้ง Request ใหม่ (แผงด้านขวา): วันที่, หมวด, ชื่ออุปกรณ์, บริการ, ตำแหน่ง, รายละเอียด
- [`index.tsx`](frontend/src/pages/my-request/index.tsx.md) — หน้า My Request: ตารางงานที่ผู้ใช้คนนี้แจ้งเอง, ปุ่ม Add เปิดฟอร์มแจ้งงานใหม่, กดแถวเปิดแผงรายละเอียด

## `frontend/src/pages/notifications/`

- [`index.tsx`](frontend/src/pages/notifications/index.tsx.md) — หน้ารวมแจ้งเตือนทั้งหมด — ยังเป็นโครงว่าง (ตอนนี้ดูแจ้งเตือนผ่านกระดิ่งด้านบน)

## `frontend/src/pages/reports/`

- [`index.tsx`](frontend/src/pages/reports/index.tsx.md) — หน้ารายงานและ Export เป็นไฟล์ — ยังเป็นโครงว่าง

## `frontend/src/pages/settings/`

- [`index.tsx`](frontend/src/pages/settings/index.tsx.md) — หน้าค่าตั้งระบบ — ยังเป็นโครงว่าง
- [`RolesPermissions.tsx`](frontend/src/pages/settings/RolesPermissions.tsx.md) — หน้ากำหนดบทบาทและสิทธิ์ — ยังเป็นโครงว่าง

## `frontend/src/pages/ups/`

- [`index.tsx`](frontend/src/pages/ups/index.tsx.md) — หน้า UPS — แค่เรียกหน้ารายการหมวด (CategoryPage) พร้อมบอกว่าเป็นหมวด ups

## `frontend/src/pages/work-orders/`

- [`index.tsx`](frontend/src/pages/work-orders/index.tsx.md) — หน้ารายการงานซ่อม (Work Order) — ยังเป็นโครงว่าง
- [`WorkOrderDetail.tsx`](frontend/src/pages/work-orders/WorkOrderDetail.tsx.md) — หน้ารายละเอียดงานซ่อม — ยังเป็นโครงว่าง

## `frontend/src/schemas/`

- [`building.schema.ts`](frontend/src/schemas/building.schema.ts.md) — ไฟล์ว่างที่เตรียมไว้เขียนกฎตรวจฟอร์มอาคาร — ไม่ได้ใช้แล้ว เพราะระบบไม่มีข้อมูลอาคาร ลบได้
- [`equipment.schema.ts`](frontend/src/schemas/equipment.schema.ts.md) — ไฟล์ว่างที่เตรียมไว้เขียนกฎตรวจฟอร์มอุปกรณ์ (เช่น ช่องไหนบังคับกรอก)
- [`inspection-result.schema.ts`](frontend/src/schemas/inspection-result.schema.ts.md) — ไฟล์ว่างที่เตรียมไว้เขียนกฎตรวจฟอร์มบันทึกผลตรวจ
- [`maintenance-plan.schema.ts`](frontend/src/schemas/maintenance-plan.schema.ts.md) — ไฟล์ว่างที่เตรียมไว้เขียนกฎตรวจฟอร์มแผนบำรุงรักษา
- [`work-order.schema.ts`](frontend/src/schemas/work-order.schema.ts.md) — ไฟล์ว่างที่เตรียมไว้เขียนกฎตรวจฟอร์มงานซ่อม

## `frontend/src/styles/`

- [`variables.css`](frontend/src/styles/variables.css.md) — ค่าสีและขนาดหลักของทั้งเว็บ (CSS variables) — ไฟล์อื่นเรียกใช้ด้วย var(--ชื่อ) แก้ที่นี่ที่เดียวแล้วทุกหน้าเปลี่ยนตาม

## `frontend/src/types/`

- [`api.ts`](frontend/src/types/api.ts.md) — นิยามรูปแบบคำตอบกลางจาก backend (เตรียมไว้สำหรับ backend จริง)
- [`attachment.ts`](frontend/src/types/attachment.ts.md) — นิยามไฟล์แนบ (รูป / เอกสาร)
- [`device.ts`](frontend/src/types/device.ts.md) — นิยามอุปกรณ์ตาม mockup และหัวข้อในแบบฟอร์มตรวจไฟฟ้า
- [`equipment.ts`](frontend/src/types/equipment.ts.md) — นิยามอุปกรณ์แบบทะเบียนเต็ม (ตาม architecture — ยังไม่มีหน้าที่ใช้จริง) และสถานะอุปกรณ์ภาษาไทย
- [`inspection.ts`](frontend/src/types/inspection.ts.md) — นิยามรอบตรวจ ผลตรวจ การอนุมัติ และคำขอเปลี่ยนกำหนด (ตาม architecture — ยังไม่มีหน้าที่ใช้จริง) ค่าที่แสดงเป็นภาษาไทย
- [`maintenance-plan.ts`](frontend/src/types/maintenance-plan.ts.md) — นิยามแผนบำรุงรักษาและชนิดรอบตรวจ (ยังไม่มีหน้าที่ใช้จริง)
- [`notification.ts`](frontend/src/types/notification.ts.md) — นิยามรายการแจ้งเตือน 1 รายการ (ใช้ทั้งในกระดิ่งและตารางงานที่กำลังจะถึงในหน้า Home)
- [`record.ts`](frontend/src/types/record.ts.md) — นิยาม Request / งานตรวจ 1 รายการ (ตาม mockup) และสถานะงานภาษาไทย
- [`user.ts`](frontend/src/types/user.ts.md) — นิยามบัญชีผู้ใช้และบทบาท (ตรงกับ backend)
- [`work-order.ts`](frontend/src/types/work-order.ts.md) — นิยามงานซ่อม (Work Order) สถานะ และความเร่งด่วน — ค่าที่แสดงเป็นภาษาไทย (ยังไม่มีหน้าที่ใช้จริง)

## `frontend/src/utils/`

- [`date.ts`](frontend/src/utils/date.ts.md) — ตัวช่วยเรื่องวันที่ — ในระบบนี้เก็บวันที่เป็นข้อความรูปแบบ ปี-เดือน-วัน (เช่น 2026-11-24) และแสดงบนจอเป็น วัน-เดือน-ปี (
- [`file.ts`](frontend/src/utils/file.ts.md) — ตัวช่วยเรื่องไฟล์: แสดงขนาดไฟล์, หานามสกุล, ดาวน์โหลดไฟล์, แปลงไฟล์เป็นข้อความ, และย่อรูปก่อนอัปโหลด
- [`labels.ts`](frontend/src/utils/labels.ts.md) — ตัวช่วยสร้างข้อความแสดงผล: ชื่อหมวด, ชื่ออุปกรณ์, คำอธิบายบทบาท, ชื่อ-นามสกุล
- [`timezone.ts`](frontend/src/utils/timezone.ts.md) — โครงตัวช่วยแปลงเวลา — ฐานข้อมูลจะเก็บเวลาเป็นเวลาสากล (UTC) แล้วแปลงเป็นเวลาไทยตอนแสดง ยังไม่ได้ทำและยังไม่มีใครเรียกใช้
- [`zip.ts`](frontend/src/utils/zip.ts.md) — ตัวสร้างไฟล์ .zip ในเบราว์เซอร์ (ไม่ต้องพึ่งเครื่องมือภายนอก) ใช้กับปุ่ม "ดาวน์โหลดทั้งหมด" ของรูปและเอกสาร
