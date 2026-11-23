# แผนที่ไฟล์ (สร้างอัตโนมัติ)

> ไฟล์นี้สร้างโดย `node scripts/code-guide.mjs` — ห้ามแก้เอง แก้คำอธิบายที่ `docs/code-guide/descriptions.json`
> อ่านภาพรวมก่อนที่ [README.md](README.md)

- **ใช้** = ไฟล์นี้ดึงไฟล์ไหนมาใช้
- **ถูกใช้โดย** = ไฟล์ไหนเรียกใช้ไฟล์นี้

## `backend/.env.example/`

### `backend/.env.example`

ตัวอย่างค่าตั้งของ backend (คัดลอกเป็น .env แล้วใส่ค่าจริง) เช่น ที่อยู่ฐานข้อมูล รหัส Redis รหัสลับสำหรับสร้าง token ที่เก็บไฟล์

## `backend/prisma/`

### `backend/prisma/schema.prisma`

พิมพ์เขียวของฐานข้อมูล — จะกำหนดว่ามีตารางอะไร แต่ละตารางมีช่องอะไร ตอนนี้ยังเป็นรายการตารางที่ต้องสร้าง (TODO)

### `backend/prisma/seed.ts`

สคริปต์ใส่ข้อมูลตั้งต้นลงฐานข้อมูล (บทบาท สิทธิ์ ข้อมูลตัวอย่าง) — ยังเป็น TODO

## `backend/prisma.config.ts/`

### `backend/prisma.config.ts`

ตั้งค่า Prisma (เครื่องมือคุยกับฐานข้อมูล): บอกว่า schema อยู่ไหน และต่อฐานข้อมูลที่ที่อยู่ใด

## `backend/src/`

### `backend/src/app.controller.spec.ts`

เทสต์ตัวอย่างของ app.controller

- **ใช้:** `app.controller.ts`, `app.service.ts`

### `backend/src/app.controller.ts`

ตัวรับคำขอที่หน้าแรกของ API (GET /api/v1) — มาจากแม่แบบ NestJS ใช้ทดสอบว่า server เปิดอยู่

- **ใช้:** `app.service.ts`
- **ถูกใช้โดย:** `app.controller.spec.ts`, `app.module.ts`

### `backend/src/app.module.ts`

ศูนย์รวมของ backend — ลงทะเบียนทุกโมดูล (users, equipment, inspection-occurrences, work-orders ฯลฯ) ให้ NestJS รู้จัก ถ้าโมดูลไม่ได้อยู่ที่นี่ API ของโมดูลนั้นจะใช้ไม่ได้

- **ใช้:** `app.controller.ts`, `app.service.ts`, `database/database.module.ts`, `integrations/file-storage/file-storage.module.ts`, `modules/attachments/attachments.module.ts`, `modules/audit-logs/audit-logs.module.ts`, `modules/auth/auth.module.ts`, `modules/dashboard/dashboard.module.ts`, `modules/equipment-catalog/equipment-catalog.module.ts`, `modules/equipment/equipment.module.ts`, `modules/health/health.module.ts`, `modules/inspection-occurrences/inspection-occurrences.module.ts`, `modules/inspection-templates/inspection-templates.module.ts`, `modules/maintenance-plans/maintenance-plans.module.ts`, `modules/notifications/notifications.module.ts`, `modules/outbox/outbox.module.ts`, `modules/reports/reports.module.ts`, `modules/roles-permissions/roles-permissions.module.ts`, `modules/seed/seed.module.ts`, `modules/settings/settings.module.ts`, `modules/users/users.module.ts`, `modules/work-orders/work-orders.module.ts`
- **ถูกใช้โดย:** `main.ts`, `backend/test/app.e2e-spec.ts`

### `backend/src/app.service.ts`

ข้อความตอบกลับของหน้าแรก API (มาจากแม่แบบ NestJS)

- **ถูกใช้โดย:** `app.controller.spec.ts`, `app.controller.ts`, `app.module.ts`

### `backend/src/main.ts`

จุดเริ่มต้นของ API — สั่งเปิด NestJS server ที่พอร์ต 3000 ตั้งให้ทุก URL ขึ้นต้นด้วย /api/v1 และติดตัวจัดการ error กลาง

- **ใช้:** `app.module.ts`, `common/filters/http-exception.filter.ts`, `config/app.config.ts`

### `backend/src/worker.ts`

จุดเริ่มต้นของ Worker (โปรแกรมทำงานเบื้องหลัง แยกจาก API) — ใช้สร้างรอบตรวจตามแผนและส่งแจ้งเตือนโดยไม่ต้องรอคนกด

- **ใช้:** `worker/worker.module.ts`

## `backend/src/common/`

### `backend/src/common/constants/permissions.ts`

รายชื่อสิทธิ์ทั้งหมดในระบบ (เช่น ดูอุปกรณ์ แก้อุปกรณ์) ใช้ร่วมกับตัวตรวจสิทธิ์

### `backend/src/common/constants/queues.ts`

ชื่อคิวงานเบื้องหลังที่ Worker ใช้ (สร้างรอบตรวจ / แจ้งเตือน / รายงาน / ไฟล์)

### `backend/src/common/decorators/audit.decorator.ts`

ป้ายติด endpoint ที่ต้องบันทึกลง audit log (ใครทำอะไรเมื่อไร)

### `backend/src/common/decorators/current-user.decorator.ts`

ทางลัดให้ controller รู้ว่าใครเป็นคนส่งคำขอนี้

### `backend/src/common/decorators/permissions.decorator.ts`

ป้ายติด endpoint ว่าต้องมีสิทธิ์อะไร — permissions.guard อ่านป้ายนี้

### `backend/src/common/decorators/public.decorator.ts`

ป้ายติด endpoint ที่ไม่ต้องล็อกอิน (เช่น หน้า login)

### `backend/src/common/decorators/roles.decorator.ts`

ป้ายติด endpoint ว่าบทบาทไหนเข้าได้ เช่น @Roles(Role.Admin) — roles.guard อ่านป้ายนี้

- **ใช้:** `common/enums/role.enum.ts`

### `backend/src/common/dto/error-response.dto.ts`

รูปแบบ error กลางที่ตอบกลับหน้าเว็บ

### `backend/src/common/dto/pagination.dto.ts`

แบบฟอร์มข้อมูลการแบ่งหน้าที่ใช้ร่วมกันทุก endpoint

- **ถูกใช้โดย:** `modules/audit-logs/dto/query-audit-logs.dto.ts`, `modules/equipment-catalog/dto/query-equipment-catalog.dto.ts`, `modules/inspection-occurrences/dto/query-inspection-occurrences.dto.ts`, `modules/inspection-templates/dto/query-inspection-templates.dto.ts`, `modules/maintenance-plans/dto/query-maintenance-plans.dto.ts`, `modules/reports/reports.controller.ts`, `modules/roles-permissions/dto/query-roles-permissions.dto.ts`, `modules/settings/dto/query-settings.dto.ts`, `modules/work-orders/dto/query-work-orders.dto.ts`

### `backend/src/common/enums/approval.enum.ts`

สถานะการอนุมัติ (รออนุมัติ / อนุมัติ / ไม่อนุมัติ) และชนิดคำขอเปลี่ยนกำหนด (เลื่อน / ข้ามรอบ)

### `backend/src/common/enums/device-category.enum.ts`

หมวดอุปกรณ์ (UPS / Battery / Chiller / ไฟฟ้า) และชนิดแบบฟอร์มตรวจ

- **ถูกใช้โดย:** `modules/equipment/data/categories.data.ts`, `modules/equipment/entities/equipment.entity.ts`

### `backend/src/common/enums/equipment-status.enum.ts`

สถานะอุปกรณ์ (ใช้งาน / ไม่ใช้งาน / อยู่ระหว่างซ่อม / ปลดระวาง)

### `backend/src/common/enums/occurrence-status.enum.ts`

สถานะของรอบตรวจ (วางแผนแล้ว / กำลังทำ / รออนุมัติ / เสร็จ / เลยกำหนด ฯลฯ)

### `backend/src/common/enums/record-status.enum.ts`

สถานะของ Request ตาม mockup (รอดำเนินการ / กำลังทำ / เสร็จ / ยกเลิก)

- **ถูกใช้โดย:** `modules/inspection-occurrences/entities/record.entity.ts`

### `backend/src/common/enums/recurrence.enum.ts`

ชนิดรอบตรวจ (ทุก N วัน / รายสัปดาห์ / รายเดือน / รายปี) — รอบถัดไปนับจากวันที่กำหนดเสมอ

### `backend/src/common/enums/role.enum.ts`

รายชื่อบทบาทผู้ใช้ 4 แบบ: SUPER_ADMIN / ADMIN / TECHNICIAN / VIEWER พร้อมคำอธิบายว่าแต่ละบทบาททำอะไรได้

- **ถูกใช้โดย:** `common/decorators/roles.decorator.ts`, `modules/users/dto/create-user.dto.ts`, `modules/users/dto/update-user.dto.ts`, `modules/users/entities/user.entity.ts`

### `backend/src/common/enums/work-order-status.enum.ts`

สถานะและความเร่งด่วนของงานซ่อม (Work Order)

### `backend/src/common/filters/http-exception.filter.ts`

ตัวจัดรูปแบบ error กลาง — เมื่อเกิดข้อผิดพลาด จะตอบกลับหน้าเว็บด้วยรูปแบบเดียวกันเสมอ

- **ถูกใช้โดย:** `main.ts`

### `backend/src/common/filters/prisma-exception.filter.ts`

แปลง error จากฐานข้อมูล (เช่น ข้อมูลซ้ำ) เป็นข้อความที่หน้าเว็บเข้าใจ

### `backend/src/common/guards/auth.guard.ts`

ยามหน้าประตู API: ตรวจว่าคำขอมาจากคนที่ล็อกอินแล้ว (token ถูกต้อง) ก่อนให้ผ่าน

### `backend/src/common/guards/data-scope.guard.ts`

ยามตรวจขอบเขตข้อมูล: กันไม่ให้ดู/แก้ข้อมูลที่ไม่ใช่ของตัวเอง (เช่น งานที่ไม่ได้รับมอบหมาย)

### `backend/src/common/guards/permissions.guard.ts`

ยามตรวจสิทธิ์รายข้อ (เช่น ต้องมีสิทธิ์แก้อุปกรณ์) ก่อนให้ผ่าน

### `backend/src/common/guards/roles.guard.ts`

ยามตรวจบทบาท: ให้ผ่านเฉพาะบทบาทที่ endpoint นั้นอนุญาต

### `backend/src/common/interceptors/audit-log.interceptor.ts`

ตัวดักคำขอเพื่อบันทึกลง audit log อัตโนมัติ

### `backend/src/common/interceptors/logging.interceptor.ts`

ตัวดักคำขอเพื่อเขียน log (เวลาที่ใช้ ผลลัพธ์) ไว้ตรวจปัญหา

### `backend/src/common/interceptors/request-id.interceptor.ts`

ติดเลขประจำคำขอทุกครั้ง เพื่อตามรอยปัญหาใน log ได้

### `backend/src/common/interceptors/transform-response.interceptor.ts`

จัดรูปแบบคำตอบทุกครั้งให้เหมือนกัน

### `backend/src/common/permissions/permissions.ts`

ตารางสิทธิ์ตามบทบาทฝั่ง backend (ใครแก้ได้ ใครลบได้ ใครอนุมัติได้) — ใช้ตัดสินจริงว่าคำขอนั้นทำได้หรือไม่

- **ใช้:** `modules/users/entities/user.entity.ts`

### `backend/src/common/pipes/file-validation.pipe.ts`

ตรวจไฟล์ที่อัปโหลด (ชนิด ขนาด) ก่อนรับ

### `backend/src/common/pipes/pagination.pipe.ts`

ตรวจและแปลงค่าแบ่งหน้า (หน้าที่ / จำนวนต่อหน้า) จาก URL

### `backend/src/common/pipes/parse-date-range.pipe.ts`

ตรวจและแปลงช่วงวันที่จาก URL

### `backend/src/common/utils/date.util.ts`

ตัวช่วยเรื่องวันที่ฝั่ง backend (แปลงโซนเวลา คำนวณรอบถัดไป)

### `backend/src/common/utils/password.util.ts`

ตัวช่วยเรื่องรหัสผ่าน: แปลงรหัสผ่านเป็น hash (bcrypt) ก่อนเก็บ และตรวจรหัสผ่านตอนล็อกอิน — ระบบไม่เก็บรหัสผ่านจริง

### `backend/src/common/validators/file-type.validator.ts`

ตรวจว่าไฟล์เป็นชนิดที่อนุญาตจริง (ดูจากเนื้อไฟล์ ไม่ใช่แค่นามสกุล)

### `backend/src/common/validators/status-transition.validator.ts`

ตรวจว่าการเปลี่ยนสถานะถูกลำดับ (เช่น ห้ามข้ามจาก 'เปิดงาน' ไป 'ปิดงาน' โดยไม่ผ่านการอนุมัติ)

## `backend/src/config/`

### `backend/src/config/app.config.ts`

ค่าตั้งทั่วไปของ API: พอร์ต (3000) คำนำหน้า URL (/api/v1) เว็บที่อนุญาตให้เรียก (CORS) โซนเวลา รหัสลับและอายุของ token ล็อกอิน ขนาดไฟล์อัปโหลดสูงสุด และที่อยู่ฐานข้อมูล

- **ถูกใช้โดย:** `config/index.ts`, `main.ts`

### `backend/src/config/index.ts`

รวมค่าตั้งทุกหมวดไว้ที่เดียว (app / redis / storage) ให้ไฟล์อื่น import ง่าย

- **ใช้:** `config/app.config.ts`, `config/redis.config.ts`, `config/storage.config.ts`

### `backend/src/config/redis.config.ts`

ค่าตั้งการเชื่อม Redis (ที่พักคิวงานเบื้องหลังของ Worker)

- **ถูกใช้โดย:** `config/index.ts`

### `backend/src/config/storage.config.ts`

ค่าตั้งที่เก็บไฟล์แนบ (ยังไม่เลือกผู้ให้บริการ — Cloudflare R2 รออนุมัติ)

- **ถูกใช้โดย:** `config/index.ts`

## `backend/src/database/`

### `backend/src/database/database.module.ts`

ประกอบโมดูลฐานข้อมูล เพื่อให้ทุกโมดูลหยิบ PrismaService ไปใช้ได้

- **ใช้:** `database/prisma.service.ts`
- **ถูกใช้โดย:** `app.module.ts`, `worker/worker.module.ts`

### `backend/src/database/prisma.service.ts`

ตัวเชื่อมต่อฐานข้อมูล PostgreSQL กลาง — ทุก repository จะอ่าน/เขียนฐานข้อมูลผ่านตัวนี้

- **ถูกใช้โดย:** `database/database.module.ts`

## `backend/src/integrations/`

### `backend/src/integrations/file-storage/file-storage.interface.ts`

ข้อตกลงกลางของที่เก็บไฟล์ (บันทึก / อ่าน / ลบ / ขอลิงก์) — ทำให้เปลี่ยนผู้ให้บริการที่เก็บไฟล์ได้โดยไม่ต้องแก้ส่วนอื่น

- **ถูกใช้โดย:** `integrations/file-storage/nfs-storage.service.ts`, `integrations/file-storage/s3-storage.service.ts`

### `backend/src/integrations/file-storage/file-storage.module.ts`

ประกอบโมดูลที่เก็บไฟล์ และเลือกว่าจะใช้ที่เก็บแบบไหนตามค่าตั้ง

- **ใช้:** `integrations/file-storage/nfs-storage.service.ts`, `integrations/file-storage/s3-storage.service.ts`
- **ถูกใช้โดย:** `app.module.ts`, `worker/worker.module.ts`

### `backend/src/integrations/file-storage/nfs-storage.service.ts`

ที่เก็บไฟล์แบบโฟลเดอร์บนเครื่อง/NAS — ยังเป็น TODO

- **ใช้:** `integrations/file-storage/file-storage.interface.ts`
- **ถูกใช้โดย:** `integrations/file-storage/file-storage.module.ts`

### `backend/src/integrations/file-storage/s3-storage.service.ts`

ที่เก็บไฟล์แบบ S3 (เช่น Cloudflare R2 — รออนุมัติ) — ยังเป็น TODO

- **ใช้:** `integrations/file-storage/file-storage.interface.ts`
- **ถูกใช้โดย:** `integrations/file-storage/file-storage.module.ts`

### `backend/src/integrations/file-storage/storage-key.util.ts`

สร้างชื่อเก็บไฟล์ (storage key) ที่ไม่ซ้ำกัน

## `backend/src/modules/attachments/`

### `backend/src/modules/attachments/attachments.controller.ts`

ประตูรับคำขอจากหน้าเว็บของ "ไฟล์แนบ (รูป/เอกสาร)" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง

- **ใช้:** `modules/attachments/attachments.service.ts`
- **ถูกใช้โดย:** `modules/attachments/attachments.module.ts`

### `backend/src/modules/attachments/attachments.module.ts`

ประกอบร่างโมดูล "ไฟล์แนบ (รูป/เอกสาร)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

- **ใช้:** `modules/attachments/attachments.controller.ts`, `modules/attachments/attachments.service.ts`
- **ถูกใช้โดย:** `app.module.ts`

### `backend/src/modules/attachments/attachments.repository.ts`

ตัวติดต่อฐานข้อมูลของ "ไฟล์แนบ (รูป/เอกสาร)" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้โดยไม่ต้องรู้รายละเอียดของฐานข้อมูล ตอนนี้ยังเป็น TODO

### `backend/src/modules/attachments/attachments.service.ts`

ตัวทำงานหลักของ "ไฟล์แนบ (รูป/เอกสาร)" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/attachments/attachments.controller.ts`, `modules/attachments/attachments.module.ts`

### `backend/src/modules/attachments/entities/attachment.entity.ts`

รูปร่างข้อมูลของ "ไฟล์แนบ (รูป/เอกสาร)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ใช้ร่วมกันในโมดูล

- **ถูกใช้โดย:** `modules/inspection-occurrences/entities/record.entity.ts`

## `backend/src/modules/audit-logs/`

### `backend/src/modules/audit-logs/audit-logs.controller.ts`

ประตูรับคำขอจากหน้าเว็บของ "บันทึกการใช้งาน (ใครทำอะไรเมื่อไร)" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง

- **ใช้:** `modules/audit-logs/audit-logs.service.ts`, `modules/audit-logs/dto/create-audit-logs.dto.ts`, `modules/audit-logs/dto/query-audit-logs.dto.ts`, `modules/audit-logs/dto/update-audit-logs.dto.ts`
- **ถูกใช้โดย:** `modules/audit-logs/audit-logs.module.ts`

### `backend/src/modules/audit-logs/audit-logs.module.ts`

ประกอบร่างโมดูล "บันทึกการใช้งาน (ใครทำอะไรเมื่อไร)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

- **ใช้:** `modules/audit-logs/audit-logs.controller.ts`, `modules/audit-logs/audit-logs.repository.ts`, `modules/audit-logs/audit-logs.service.ts`
- **ถูกใช้โดย:** `app.module.ts`

### `backend/src/modules/audit-logs/audit-logs.repository.ts`

ตัวติดต่อฐานข้อมูลของ "บันทึกการใช้งาน (ใครทำอะไรเมื่อไร)" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้โดยไม่ต้องรู้รายละเอียดของฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/audit-logs/audit-logs.module.ts`

### `backend/src/modules/audit-logs/audit-logs.service.ts`

ตัวทำงานหลักของ "บันทึกการใช้งาน (ใครทำอะไรเมื่อไร)" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/audit-logs/audit-logs.controller.ts`, `modules/audit-logs/audit-logs.module.ts`

### `backend/src/modules/audit-logs/dto/create-audit-logs.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "บันทึกการใช้งาน (ใครทำอะไรเมื่อไร)" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ถูกใช้โดย:** `modules/audit-logs/audit-logs.controller.ts`

### `backend/src/modules/audit-logs/dto/query-audit-logs.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "บันทึกการใช้งาน (ใครทำอะไรเมื่อไร)" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ใช้:** `common/dto/pagination.dto.ts`
- **ถูกใช้โดย:** `modules/audit-logs/audit-logs.controller.ts`

### `backend/src/modules/audit-logs/dto/update-audit-logs.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "บันทึกการใช้งาน (ใครทำอะไรเมื่อไร)" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ถูกใช้โดย:** `modules/audit-logs/audit-logs.controller.ts`

### `backend/src/modules/audit-logs/entities/audit-logs.entity.ts`

รูปร่างข้อมูลของ "บันทึกการใช้งาน (ใครทำอะไรเมื่อไร)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ใช้ร่วมกันในโมดูล

### `backend/src/modules/audit-logs/tests/audit-logs.service.spec.ts`

ไฟล์ทดสอบอัตโนมัติของ "บันทึกการใช้งาน (ใครทำอะไรเมื่อไร)" — ตรวจว่า service ทำงานถูกต้อง (ตอนนี้มีแค่หัวข้อที่ต้องทดสอบ)

## `backend/src/modules/auth/`

### `backend/src/modules/auth/auth.controller.ts`

ประตูรับคำขอจากหน้าเว็บของ "การเข้าสู่ระบบ" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง

- **ใช้:** `modules/auth/auth.service.ts`, `modules/auth/dto/login.dto.ts`
- **ถูกใช้โดย:** `modules/auth/auth.module.ts`

### `backend/src/modules/auth/auth.module.ts`

ประกอบร่างโมดูล "การเข้าสู่ระบบ" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

- **ใช้:** `modules/auth/auth.controller.ts`, `modules/auth/auth.service.ts`
- **ถูกใช้โดย:** `app.module.ts`

### `backend/src/modules/auth/auth.service.ts`

ตัวทำงานหลักของ "การเข้าสู่ระบบ" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/auth/auth.controller.ts`, `modules/auth/auth.module.ts`

### `backend/src/modules/auth/dto/login.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "การเข้าสู่ระบบ" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ถูกใช้โดย:** `modules/auth/auth.controller.ts`

## `backend/src/modules/dashboard/`

### `backend/src/modules/dashboard/dashboard.controller.ts`

ประตูรับคำขอจากหน้าเว็บของ "หน้าสรุปตัวเลข (Dashboard)" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง

- **ใช้:** `modules/dashboard/dashboard.service.ts`
- **ถูกใช้โดย:** `modules/dashboard/dashboard.module.ts`

### `backend/src/modules/dashboard/dashboard.module.ts`

ประกอบร่างโมดูล "หน้าสรุปตัวเลข (Dashboard)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

- **ใช้:** `modules/dashboard/dashboard.controller.ts`, `modules/dashboard/dashboard.service.ts`
- **ถูกใช้โดย:** `app.module.ts`

### `backend/src/modules/dashboard/dashboard.service.ts`

ตัวทำงานหลักของ "หน้าสรุปตัวเลข (Dashboard)" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/dashboard/dashboard.controller.ts`, `modules/dashboard/dashboard.module.ts`

## `backend/src/modules/equipment/`

### `backend/src/modules/equipment/data/categories.data.ts`

รายชื่อหมวดอุปกรณ์ตั้งต้น (ยกมาจาก mockup)

- **ใช้:** `common/enums/device-category.enum.ts`

### `backend/src/modules/equipment/data/equipment.data.ts`

รายชื่ออุปกรณ์ตั้งต้น (ยกมาจาก mockup) — ยังเป็น TODO

- **ใช้:** `modules/equipment/entities/equipment.entity.ts`

### `backend/src/modules/equipment/data/forms/form-hv.data.ts`

หัวข้อแบบฟอร์มตรวจระบบไฟแรงสูง

- **ใช้:** `modules/equipment/entities/inspection-form.entity.ts`
- **ถูกใช้โดย:** `modules/equipment/data/forms/index.ts`

### `backend/src/modules/equipment/data/forms/form-mdb.data.ts`

หัวข้อแบบฟอร์มตรวจแผงไฟแรงต่ำ (MDB)

- **ใช้:** `modules/equipment/entities/inspection-form.entity.ts`
- **ถูกใช้โดย:** `modules/equipment/data/forms/index.ts`

### `backend/src/modules/equipment/data/forms/form-trafo.data.ts`

หัวข้อแบบฟอร์มตรวจหม้อแปลง

- **ใช้:** `modules/equipment/entities/inspection-form.entity.ts`
- **ถูกใช้โดย:** `modules/equipment/data/forms/index.ts`

### `backend/src/modules/equipment/data/forms/index.ts`

รวมแบบฟอร์มตรวจไฟฟ้าทั้ง 3 แบบไว้ที่เดียว

- **ใช้:** `modules/equipment/data/forms/form-hv.data.ts`, `modules/equipment/data/forms/form-mdb.data.ts`, `modules/equipment/data/forms/form-trafo.data.ts`

### `backend/src/modules/equipment/dto/update-equipment.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "อุปกรณ์" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ถูกใช้โดย:** `modules/equipment/equipment.controller.ts`

### `backend/src/modules/equipment/entities/equipment.entity.ts`

รูปร่างข้อมูลของ "อุปกรณ์" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ใช้ร่วมกันในโมดูล

- **ใช้:** `common/enums/device-category.enum.ts`
- **ถูกใช้โดย:** `modules/equipment/data/equipment.data.ts`

### `backend/src/modules/equipment/entities/inspection-form.entity.ts`

รูปร่างข้อมูลหัวข้อในแบบฟอร์มตรวจไฟฟ้า

- **ถูกใช้โดย:** `modules/equipment/data/forms/form-hv.data.ts`, `modules/equipment/data/forms/form-mdb.data.ts`, `modules/equipment/data/forms/form-trafo.data.ts`

### `backend/src/modules/equipment/equipment.controller.ts`

ประตูรับคำขอจากหน้าเว็บของ "อุปกรณ์" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง

- **ใช้:** `modules/equipment/dto/update-equipment.dto.ts`, `modules/equipment/equipment.service.ts`
- **ถูกใช้โดย:** `modules/equipment/equipment.module.ts`

### `backend/src/modules/equipment/equipment.module.ts`

ประกอบร่างโมดูล "อุปกรณ์" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

- **ใช้:** `modules/equipment/equipment.controller.ts`, `modules/equipment/equipment.service.ts`
- **ถูกใช้โดย:** `app.module.ts`

### `backend/src/modules/equipment/equipment.repository.ts`

ตัวติดต่อฐานข้อมูลของ "อุปกรณ์" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้โดยไม่ต้องรู้รายละเอียดของฐานข้อมูล ตอนนี้ยังเป็น TODO

### `backend/src/modules/equipment/equipment.service.ts`

ตัวทำงานหลักของ "อุปกรณ์" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/equipment/equipment.controller.ts`, `modules/equipment/equipment.module.ts`

## `backend/src/modules/equipment-catalog/`

### `backend/src/modules/equipment-catalog/dto/create-equipment-catalog.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ถูกใช้โดย:** `modules/equipment-catalog/equipment-catalog.controller.ts`

### `backend/src/modules/equipment-catalog/dto/query-equipment-catalog.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ใช้:** `common/dto/pagination.dto.ts`
- **ถูกใช้โดย:** `modules/equipment-catalog/equipment-catalog.controller.ts`

### `backend/src/modules/equipment-catalog/dto/update-equipment-catalog.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ถูกใช้โดย:** `modules/equipment-catalog/equipment-catalog.controller.ts`

### `backend/src/modules/equipment-catalog/entities/equipment-catalog.entity.ts`

รูปร่างข้อมูลของ "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ใช้ร่วมกันในโมดูล

### `backend/src/modules/equipment-catalog/equipment-catalog.controller.ts`

ประตูรับคำขอจากหน้าเว็บของ "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง

- **ใช้:** `modules/equipment-catalog/dto/create-equipment-catalog.dto.ts`, `modules/equipment-catalog/dto/query-equipment-catalog.dto.ts`, `modules/equipment-catalog/dto/update-equipment-catalog.dto.ts`, `modules/equipment-catalog/equipment-catalog.service.ts`
- **ถูกใช้โดย:** `modules/equipment-catalog/equipment-catalog.module.ts`

### `backend/src/modules/equipment-catalog/equipment-catalog.module.ts`

ประกอบร่างโมดูล "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

- **ใช้:** `modules/equipment-catalog/equipment-catalog.controller.ts`, `modules/equipment-catalog/equipment-catalog.repository.ts`, `modules/equipment-catalog/equipment-catalog.service.ts`
- **ถูกใช้โดย:** `app.module.ts`

### `backend/src/modules/equipment-catalog/equipment-catalog.repository.ts`

ตัวติดต่อฐานข้อมูลของ "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้โดยไม่ต้องรู้รายละเอียดของฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/equipment-catalog/equipment-catalog.module.ts`

### `backend/src/modules/equipment-catalog/equipment-catalog.service.ts`

ตัวทำงานหลักของ "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/equipment-catalog/equipment-catalog.controller.ts`, `modules/equipment-catalog/equipment-catalog.module.ts`

### `backend/src/modules/equipment-catalog/tests/equipment-catalog.service.spec.ts`

ไฟล์ทดสอบอัตโนมัติของ "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — ตรวจว่า service ทำงานถูกต้อง (ตอนนี้มีแค่หัวข้อที่ต้องทดสอบ)

## `backend/src/modules/health/`

### `backend/src/modules/health/health.controller.ts`

ประตูรับคำขอจากหน้าเว็บของ "การตรวจว่าระบบยังทำงานปกติ" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง

- **ใช้:** `modules/health/health.service.ts`
- **ถูกใช้โดย:** `modules/health/health.module.ts`

### `backend/src/modules/health/health.module.ts`

ประกอบร่างโมดูล "การตรวจว่าระบบยังทำงานปกติ" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

- **ใช้:** `modules/health/health.controller.ts`, `modules/health/health.service.ts`
- **ถูกใช้โดย:** `app.module.ts`

### `backend/src/modules/health/health.service.ts`

ตัวทำงานหลักของ "การตรวจว่าระบบยังทำงานปกติ" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/health/health.controller.ts`, `modules/health/health.module.ts`

## `backend/src/modules/inspection-occurrences/`

### `backend/src/modules/inspection-occurrences/calendar.controller.ts`

ประตูรับคำขอของปฏิทิน (/calendar): งานรายเดือน/รายวัน

- **ใช้:** `modules/inspection-occurrences/calendar.service.ts`
- **ถูกใช้โดย:** `modules/inspection-occurrences/inspection-occurrences.module.ts`

### `backend/src/modules/inspection-occurrences/calendar.service.ts`

ตัวทำงานของปฏิทิน (รวมงานตามวัน) — ยังเป็น TODO

- **ถูกใช้โดย:** `modules/inspection-occurrences/calendar.controller.ts`, `modules/inspection-occurrences/inspection-occurrences.module.ts`

### `backend/src/modules/inspection-occurrences/dto/create-inspection-occurrences.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "รอบตรวจ / Request / ปฏิทิน" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ถูกใช้โดย:** `modules/inspection-occurrences/inspection-occurrences.controller.ts`

### `backend/src/modules/inspection-occurrences/dto/create-record.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "รอบตรวจ / Request / ปฏิทิน" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ถูกใช้โดย:** `modules/inspection-occurrences/my-requests.controller.ts`, `modules/inspection-occurrences/records.controller.ts`

### `backend/src/modules/inspection-occurrences/dto/query-inspection-occurrences.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "รอบตรวจ / Request / ปฏิทิน" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ใช้:** `common/dto/pagination.dto.ts`
- **ถูกใช้โดย:** `modules/inspection-occurrences/inspection-occurrences.controller.ts`

### `backend/src/modules/inspection-occurrences/dto/record-filter.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "รอบตรวจ / Request / ปฏิทิน" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ถูกใช้โดย:** `modules/inspection-occurrences/records.controller.ts`

### `backend/src/modules/inspection-occurrences/dto/update-inspection-occurrences.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "รอบตรวจ / Request / ปฏิทิน" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ถูกใช้โดย:** `modules/inspection-occurrences/inspection-occurrences.controller.ts`

### `backend/src/modules/inspection-occurrences/dto/update-record.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "รอบตรวจ / Request / ปฏิทิน" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ถูกใช้โดย:** `modules/inspection-occurrences/records.controller.ts`

### `backend/src/modules/inspection-occurrences/entities/inspection-occurrences.entity.ts`

รูปร่างข้อมูลของ "รอบตรวจ / Request / ปฏิทิน" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ใช้ร่วมกันในโมดูล

### `backend/src/modules/inspection-occurrences/entities/record.entity.ts`

รูปร่างข้อมูลของ "รอบตรวจ / Request / ปฏิทิน" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ใช้ร่วมกันในโมดูล

- **ใช้:** `common/enums/record-status.enum.ts`, `modules/attachments/entities/attachment.entity.ts`

### `backend/src/modules/inspection-occurrences/inspection-occurrences.controller.ts`

ประตูรับคำขอจากหน้าเว็บของ "รอบตรวจ / Request / ปฏิทิน" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง

- **ใช้:** `modules/inspection-occurrences/dto/create-inspection-occurrences.dto.ts`, `modules/inspection-occurrences/dto/query-inspection-occurrences.dto.ts`, `modules/inspection-occurrences/dto/update-inspection-occurrences.dto.ts`, `modules/inspection-occurrences/inspection-occurrences.service.ts`
- **ถูกใช้โดย:** `modules/inspection-occurrences/inspection-occurrences.module.ts`

### `backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`

ประกอบร่างโมดูล "รอบตรวจ / Request / ปฏิทิน" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

- **ใช้:** `modules/inspection-occurrences/calendar.controller.ts`, `modules/inspection-occurrences/calendar.service.ts`, `modules/inspection-occurrences/inspection-occurrences.controller.ts`, `modules/inspection-occurrences/inspection-occurrences.repository.ts`, `modules/inspection-occurrences/inspection-occurrences.service.ts`, `modules/inspection-occurrences/my-requests.controller.ts`, `modules/inspection-occurrences/records.controller.ts`, `modules/inspection-occurrences/records.service.ts`
- **ถูกใช้โดย:** `app.module.ts`

### `backend/src/modules/inspection-occurrences/inspection-occurrences.repository.ts`

ตัวติดต่อฐานข้อมูลของ "รอบตรวจ / Request / ปฏิทิน" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้โดยไม่ต้องรู้รายละเอียดของฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/inspection-occurrences/inspection-occurrences.module.ts`

### `backend/src/modules/inspection-occurrences/inspection-occurrences.service.ts`

ตัวทำงานหลักของ "รอบตรวจ / Request / ปฏิทิน" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/inspection-occurrences/inspection-occurrences.controller.ts`, `modules/inspection-occurrences/inspection-occurrences.module.ts`

### `backend/src/modules/inspection-occurrences/my-requests.controller.ts`

ประตูรับคำขอของ My Request (/my-requests): ดูและแจ้งงานของตัวเอง

- **ใช้:** `modules/inspection-occurrences/dto/create-record.dto.ts`, `modules/inspection-occurrences/records.service.ts`
- **ถูกใช้โดย:** `modules/inspection-occurrences/inspection-occurrences.module.ts`

### `backend/src/modules/inspection-occurrences/records.controller.ts`

ประตูรับคำขอของ Request (/records): สร้าง ดู แก้ คัดลอก ลบ งานตรวจตาม mockup

- **ใช้:** `modules/inspection-occurrences/dto/create-record.dto.ts`, `modules/inspection-occurrences/dto/record-filter.dto.ts`, `modules/inspection-occurrences/dto/update-record.dto.ts`, `modules/inspection-occurrences/records.service.ts`
- **ถูกใช้โดย:** `modules/inspection-occurrences/inspection-occurrences.module.ts`

### `backend/src/modules/inspection-occurrences/records.repository.ts`

ตัวติดต่อฐานข้อมูลของ Request — ยังเป็น TODO

### `backend/src/modules/inspection-occurrences/records.service.ts`

ตัวทำงานของ Request ตาม mockup (สร้าง แก้ คัดลอก เปลี่ยนสถานะ) — ยังเป็น TODO

- **ถูกใช้โดย:** `modules/inspection-occurrences/inspection-occurrences.module.ts`, `modules/inspection-occurrences/my-requests.controller.ts`, `modules/inspection-occurrences/records.controller.ts`

### `backend/src/modules/inspection-occurrences/tests/inspection-occurrences.service.spec.ts`

ไฟล์ทดสอบอัตโนมัติของ "รอบตรวจ / Request / ปฏิทิน" — ตรวจว่า service ทำงานถูกต้อง (ตอนนี้มีแค่หัวข้อที่ต้องทดสอบ)

## `backend/src/modules/inspection-templates/`

### `backend/src/modules/inspection-templates/dto/create-inspection-templates.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "แม่แบบ Checklist" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ถูกใช้โดย:** `modules/inspection-templates/inspection-templates.controller.ts`

### `backend/src/modules/inspection-templates/dto/query-inspection-templates.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "แม่แบบ Checklist" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ใช้:** `common/dto/pagination.dto.ts`
- **ถูกใช้โดย:** `modules/inspection-templates/inspection-templates.controller.ts`

### `backend/src/modules/inspection-templates/dto/update-inspection-templates.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "แม่แบบ Checklist" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ถูกใช้โดย:** `modules/inspection-templates/inspection-templates.controller.ts`

### `backend/src/modules/inspection-templates/entities/inspection-templates.entity.ts`

รูปร่างข้อมูลของ "แม่แบบ Checklist" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ใช้ร่วมกันในโมดูล

### `backend/src/modules/inspection-templates/inspection-templates.controller.ts`

ประตูรับคำขอจากหน้าเว็บของ "แม่แบบ Checklist" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง

- **ใช้:** `modules/inspection-templates/dto/create-inspection-templates.dto.ts`, `modules/inspection-templates/dto/query-inspection-templates.dto.ts`, `modules/inspection-templates/dto/update-inspection-templates.dto.ts`, `modules/inspection-templates/inspection-templates.service.ts`
- **ถูกใช้โดย:** `modules/inspection-templates/inspection-templates.module.ts`

### `backend/src/modules/inspection-templates/inspection-templates.module.ts`

ประกอบร่างโมดูล "แม่แบบ Checklist" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

- **ใช้:** `modules/inspection-templates/inspection-templates.controller.ts`, `modules/inspection-templates/inspection-templates.repository.ts`, `modules/inspection-templates/inspection-templates.service.ts`
- **ถูกใช้โดย:** `app.module.ts`

### `backend/src/modules/inspection-templates/inspection-templates.repository.ts`

ตัวติดต่อฐานข้อมูลของ "แม่แบบ Checklist" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้โดยไม่ต้องรู้รายละเอียดของฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/inspection-templates/inspection-templates.module.ts`

### `backend/src/modules/inspection-templates/inspection-templates.service.ts`

ตัวทำงานหลักของ "แม่แบบ Checklist" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/inspection-templates/inspection-templates.controller.ts`, `modules/inspection-templates/inspection-templates.module.ts`

### `backend/src/modules/inspection-templates/tests/inspection-templates.service.spec.ts`

ไฟล์ทดสอบอัตโนมัติของ "แม่แบบ Checklist" — ตรวจว่า service ทำงานถูกต้อง (ตอนนี้มีแค่หัวข้อที่ต้องทดสอบ)

## `backend/src/modules/maintenance-plans/`

### `backend/src/modules/maintenance-plans/dto/create-maintenance-plans.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "แผนบำรุงรักษา" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ถูกใช้โดย:** `modules/maintenance-plans/maintenance-plans.controller.ts`

### `backend/src/modules/maintenance-plans/dto/query-maintenance-plans.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "แผนบำรุงรักษา" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ใช้:** `common/dto/pagination.dto.ts`
- **ถูกใช้โดย:** `modules/maintenance-plans/maintenance-plans.controller.ts`

### `backend/src/modules/maintenance-plans/dto/update-maintenance-plans.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "แผนบำรุงรักษา" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ถูกใช้โดย:** `modules/maintenance-plans/maintenance-plans.controller.ts`

### `backend/src/modules/maintenance-plans/entities/maintenance-plans.entity.ts`

รูปร่างข้อมูลของ "แผนบำรุงรักษา" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ใช้ร่วมกันในโมดูล

### `backend/src/modules/maintenance-plans/maintenance-plans.controller.ts`

ประตูรับคำขอจากหน้าเว็บของ "แผนบำรุงรักษา" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง

- **ใช้:** `modules/maintenance-plans/dto/create-maintenance-plans.dto.ts`, `modules/maintenance-plans/dto/query-maintenance-plans.dto.ts`, `modules/maintenance-plans/dto/update-maintenance-plans.dto.ts`, `modules/maintenance-plans/maintenance-plans.service.ts`
- **ถูกใช้โดย:** `modules/maintenance-plans/maintenance-plans.module.ts`

### `backend/src/modules/maintenance-plans/maintenance-plans.module.ts`

ประกอบร่างโมดูล "แผนบำรุงรักษา" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

- **ใช้:** `modules/maintenance-plans/maintenance-plans.controller.ts`, `modules/maintenance-plans/maintenance-plans.repository.ts`, `modules/maintenance-plans/maintenance-plans.service.ts`
- **ถูกใช้โดย:** `app.module.ts`

### `backend/src/modules/maintenance-plans/maintenance-plans.repository.ts`

ตัวติดต่อฐานข้อมูลของ "แผนบำรุงรักษา" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้โดยไม่ต้องรู้รายละเอียดของฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/maintenance-plans/maintenance-plans.module.ts`

### `backend/src/modules/maintenance-plans/maintenance-plans.service.ts`

ตัวทำงานหลักของ "แผนบำรุงรักษา" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/maintenance-plans/maintenance-plans.controller.ts`, `modules/maintenance-plans/maintenance-plans.module.ts`

### `backend/src/modules/maintenance-plans/tests/maintenance-plans.service.spec.ts`

ไฟล์ทดสอบอัตโนมัติของ "แผนบำรุงรักษา" — ตรวจว่า service ทำงานถูกต้อง (ตอนนี้มีแค่หัวข้อที่ต้องทดสอบ)

## `backend/src/modules/notifications/`

### `backend/src/modules/notifications/entities/notification-log.entity.ts`

รูปร่างข้อมูลของ "การแจ้งเตือน (กระดิ่ง)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ใช้ร่วมกันในโมดูล

### `backend/src/modules/notifications/entities/notification.entity.ts`

รูปร่างข้อมูลของ "การแจ้งเตือน (กระดิ่ง)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ใช้ร่วมกันในโมดูล

### `backend/src/modules/notifications/notification-delivery.service.ts`

ตัวส่งแจ้งเตือนเข้ากระดิ่งบนเว็บ และบันทึกว่าส่งแล้ว/อ่านแล้ว

- **ถูกใช้โดย:** `modules/notifications/notifications.module.ts`

### `backend/src/modules/notifications/notification-rules.service.ts`

กฎการแจ้งเตือน: แจ้งล่วงหน้ากี่วัน แจ้งใครบ้าง

- **ถูกใช้โดย:** `modules/notifications/notifications.module.ts`

### `backend/src/modules/notifications/notifications.controller.ts`

ประตูรับคำขอจากหน้าเว็บของ "การแจ้งเตือน (กระดิ่ง)" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง

- **ใช้:** `modules/notifications/notifications.service.ts`
- **ถูกใช้โดย:** `modules/notifications/notifications.module.ts`

### `backend/src/modules/notifications/notifications.module.ts`

ประกอบร่างโมดูล "การแจ้งเตือน (กระดิ่ง)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

- **ใช้:** `modules/notifications/notification-delivery.service.ts`, `modules/notifications/notification-rules.service.ts`, `modules/notifications/notifications.controller.ts`, `modules/notifications/notifications.repository.ts`, `modules/notifications/notifications.service.ts`
- **ถูกใช้โดย:** `app.module.ts`, `worker/worker.module.ts`

### `backend/src/modules/notifications/notifications.repository.ts`

ตัวติดต่อฐานข้อมูลของ "การแจ้งเตือน (กระดิ่ง)" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้โดยไม่ต้องรู้รายละเอียดของฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/notifications/notifications.module.ts`

### `backend/src/modules/notifications/notifications.service.ts`

ตัวทำงานหลักของ "การแจ้งเตือน (กระดิ่ง)" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/notifications/notifications.controller.ts`, `modules/notifications/notifications.module.ts`

## `backend/src/modules/outbox/`

### `backend/src/modules/outbox/entities/outbox-event.entity.ts`

รูปร่างข้อมูลของ "คิวงานเบื้องหลัง (Outbox)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ใช้ร่วมกันในโมดูล

### `backend/src/modules/outbox/outbox.module.ts`

ประกอบร่างโมดูล "คิวงานเบื้องหลัง (Outbox)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

- **ใช้:** `modules/outbox/outbox.service.ts`
- **ถูกใช้โดย:** `app.module.ts`, `worker/worker.module.ts`

### `backend/src/modules/outbox/outbox.service.ts`

ตัวทำงานหลักของ "คิวงานเบื้องหลัง (Outbox)" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/outbox/outbox.module.ts`

## `backend/src/modules/reports/`

### `backend/src/modules/reports/reports.controller.ts`

ประตูรับคำขอจากหน้าเว็บของ "รายงาน" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง

- **ใช้:** `common/dto/pagination.dto.ts`, `modules/reports/reports.service.ts`
- **ถูกใช้โดย:** `modules/reports/reports.module.ts`

### `backend/src/modules/reports/reports.module.ts`

ประกอบร่างโมดูล "รายงาน" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

- **ใช้:** `modules/reports/reports.controller.ts`, `modules/reports/reports.service.ts`
- **ถูกใช้โดย:** `app.module.ts`

### `backend/src/modules/reports/reports.service.ts`

ตัวทำงานหลักของ "รายงาน" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/reports/reports.controller.ts`, `modules/reports/reports.module.ts`

## `backend/src/modules/roles-permissions/`

### `backend/src/modules/roles-permissions/dto/create-roles-permissions.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "บทบาทและสิทธิ์" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ถูกใช้โดย:** `modules/roles-permissions/roles-permissions.controller.ts`

### `backend/src/modules/roles-permissions/dto/query-roles-permissions.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "บทบาทและสิทธิ์" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ใช้:** `common/dto/pagination.dto.ts`
- **ถูกใช้โดย:** `modules/roles-permissions/roles-permissions.controller.ts`

### `backend/src/modules/roles-permissions/dto/update-roles-permissions.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "บทบาทและสิทธิ์" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ถูกใช้โดย:** `modules/roles-permissions/roles-permissions.controller.ts`

### `backend/src/modules/roles-permissions/entities/roles-permissions.entity.ts`

รูปร่างข้อมูลของ "บทบาทและสิทธิ์" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ใช้ร่วมกันในโมดูล

### `backend/src/modules/roles-permissions/roles-permissions.controller.ts`

ประตูรับคำขอจากหน้าเว็บของ "บทบาทและสิทธิ์" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง

- **ใช้:** `modules/roles-permissions/dto/create-roles-permissions.dto.ts`, `modules/roles-permissions/dto/query-roles-permissions.dto.ts`, `modules/roles-permissions/dto/update-roles-permissions.dto.ts`, `modules/roles-permissions/roles-permissions.service.ts`
- **ถูกใช้โดย:** `modules/roles-permissions/roles-permissions.module.ts`

### `backend/src/modules/roles-permissions/roles-permissions.module.ts`

ประกอบร่างโมดูล "บทบาทและสิทธิ์" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

- **ใช้:** `modules/roles-permissions/roles-permissions.controller.ts`, `modules/roles-permissions/roles-permissions.repository.ts`, `modules/roles-permissions/roles-permissions.service.ts`
- **ถูกใช้โดย:** `app.module.ts`

### `backend/src/modules/roles-permissions/roles-permissions.repository.ts`

ตัวติดต่อฐานข้อมูลของ "บทบาทและสิทธิ์" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้โดยไม่ต้องรู้รายละเอียดของฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/roles-permissions/roles-permissions.module.ts`

### `backend/src/modules/roles-permissions/roles-permissions.service.ts`

ตัวทำงานหลักของ "บทบาทและสิทธิ์" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/roles-permissions/roles-permissions.controller.ts`, `modules/roles-permissions/roles-permissions.module.ts`

### `backend/src/modules/roles-permissions/tests/roles-permissions.service.spec.ts`

ไฟล์ทดสอบอัตโนมัติของ "บทบาทและสิทธิ์" — ตรวจว่า service ทำงานถูกต้อง (ตอนนี้มีแค่หัวข้อที่ต้องทดสอบ)

## `backend/src/modules/seed/`

### `backend/src/modules/seed/data/seed-accounts.data.ts`

บัญชีตั้งต้นสำหรับทดสอบ (ยกมาจาก mockup)

### `backend/src/modules/seed/data/seed-plan.data.ts`

ตารางวันตรวจตัวอย่าง (ยกมาจาก mockup) — ยังเป็น TODO

### `backend/src/modules/seed/seed.controller.ts`

ประตูรับคำขอจากหน้าเว็บของ "ข้อมูลตั้งต้น" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง

- **ใช้:** `modules/seed/seed.service.ts`
- **ถูกใช้โดย:** `modules/seed/seed.module.ts`

### `backend/src/modules/seed/seed.module.ts`

ประกอบร่างโมดูล "ข้อมูลตั้งต้น" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

- **ใช้:** `modules/seed/seed.controller.ts`, `modules/seed/seed.service.ts`
- **ถูกใช้โดย:** `app.module.ts`

### `backend/src/modules/seed/seed.service.ts`

ตัวทำงานหลักของ "ข้อมูลตั้งต้น" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/seed/seed.controller.ts`, `modules/seed/seed.module.ts`

## `backend/src/modules/settings/`

### `backend/src/modules/settings/dto/create-settings.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "ค่าตั้งระบบ" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ถูกใช้โดย:** `modules/settings/settings.controller.ts`

### `backend/src/modules/settings/dto/query-settings.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "ค่าตั้งระบบ" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ใช้:** `common/dto/pagination.dto.ts`
- **ถูกใช้โดย:** `modules/settings/settings.controller.ts`

### `backend/src/modules/settings/dto/update-settings.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "ค่าตั้งระบบ" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ถูกใช้โดย:** `modules/settings/settings.controller.ts`

### `backend/src/modules/settings/entities/settings.entity.ts`

รูปร่างข้อมูลของ "ค่าตั้งระบบ" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ใช้ร่วมกันในโมดูล

### `backend/src/modules/settings/settings.controller.ts`

ประตูรับคำขอจากหน้าเว็บของ "ค่าตั้งระบบ" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง

- **ใช้:** `modules/settings/dto/create-settings.dto.ts`, `modules/settings/dto/query-settings.dto.ts`, `modules/settings/dto/update-settings.dto.ts`, `modules/settings/settings.service.ts`
- **ถูกใช้โดย:** `modules/settings/settings.module.ts`

### `backend/src/modules/settings/settings.module.ts`

ประกอบร่างโมดูล "ค่าตั้งระบบ" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

- **ใช้:** `modules/settings/settings.controller.ts`, `modules/settings/settings.repository.ts`, `modules/settings/settings.service.ts`
- **ถูกใช้โดย:** `app.module.ts`

### `backend/src/modules/settings/settings.repository.ts`

ตัวติดต่อฐานข้อมูลของ "ค่าตั้งระบบ" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้โดยไม่ต้องรู้รายละเอียดของฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/settings/settings.module.ts`

### `backend/src/modules/settings/settings.service.ts`

ตัวทำงานหลักของ "ค่าตั้งระบบ" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/settings/settings.controller.ts`, `modules/settings/settings.module.ts`

### `backend/src/modules/settings/tests/settings.service.spec.ts`

ไฟล์ทดสอบอัตโนมัติของ "ค่าตั้งระบบ" — ตรวจว่า service ทำงานถูกต้อง (ตอนนี้มีแค่หัวข้อที่ต้องทดสอบ)

## `backend/src/modules/users/`

### `backend/src/modules/users/dto/change-password.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "บัญชีผู้ใช้" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ถูกใช้โดย:** `modules/users/profile.controller.ts`, `modules/users/users.controller.ts`

### `backend/src/modules/users/dto/create-user.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "บัญชีผู้ใช้" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ใช้:** `common/enums/role.enum.ts`
- **ถูกใช้โดย:** `modules/users/users.controller.ts`

### `backend/src/modules/users/dto/update-user.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "บัญชีผู้ใช้" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ใช้:** `common/enums/role.enum.ts`
- **ถูกใช้โดย:** `modules/users/profile.controller.ts`, `modules/users/users.controller.ts`

### `backend/src/modules/users/entities/user.entity.ts`

รูปร่างข้อมูลของ "บัญชีผู้ใช้" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ใช้ร่วมกันในโมดูล

- **ใช้:** `common/enums/role.enum.ts`
- **ถูกใช้โดย:** `common/permissions/permissions.ts`

### `backend/src/modules/users/profile.controller.ts`

ประตูรับคำขอของหน้า My Account (/profile): ดู/แก้ข้อมูลตัวเอง เปลี่ยนรหัสผ่าน

- **ใช้:** `modules/users/dto/change-password.dto.ts`, `modules/users/dto/update-user.dto.ts`, `modules/users/users.service.ts`
- **ถูกใช้โดย:** `modules/users/users.module.ts`

### `backend/src/modules/users/users.controller.ts`

ประตูรับคำขอจากหน้าเว็บของ "บัญชีผู้ใช้" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง

- **ใช้:** `modules/users/dto/change-password.dto.ts`, `modules/users/dto/create-user.dto.ts`, `modules/users/dto/update-user.dto.ts`, `modules/users/users.service.ts`
- **ถูกใช้โดย:** `modules/users/users.module.ts`

### `backend/src/modules/users/users.module.ts`

ประกอบร่างโมดูล "บัญชีผู้ใช้" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

- **ใช้:** `modules/users/profile.controller.ts`, `modules/users/users.controller.ts`, `modules/users/users.service.ts`
- **ถูกใช้โดย:** `app.module.ts`

### `backend/src/modules/users/users.repository.ts`

ตัวติดต่อฐานข้อมูลของ "บัญชีผู้ใช้" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้โดยไม่ต้องรู้รายละเอียดของฐานข้อมูล ตอนนี้ยังเป็น TODO

### `backend/src/modules/users/users.service.ts`

ตัวทำงานหลักของ "บัญชีผู้ใช้" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/users/profile.controller.ts`, `modules/users/users.controller.ts`, `modules/users/users.module.ts`

## `backend/src/modules/work-orders/`

### `backend/src/modules/work-orders/dto/create-work-orders.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "งานซ่อม (Work Order)" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ถูกใช้โดย:** `modules/work-orders/work-orders.controller.ts`

### `backend/src/modules/work-orders/dto/query-work-orders.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "งานซ่อม (Work Order)" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ใช้:** `common/dto/pagination.dto.ts`
- **ถูกใช้โดย:** `modules/work-orders/work-orders.controller.ts`

### `backend/src/modules/work-orders/dto/update-work-orders.dto.ts`

แบบฟอร์มข้อมูล (DTO) ของ "งานซ่อม (Work Order)" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร

- **ถูกใช้โดย:** `modules/work-orders/work-orders.controller.ts`

### `backend/src/modules/work-orders/entities/work-orders.entity.ts`

รูปร่างข้อมูลของ "งานซ่อม (Work Order)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ใช้ร่วมกันในโมดูล

### `backend/src/modules/work-orders/tests/work-orders.service.spec.ts`

ไฟล์ทดสอบอัตโนมัติของ "งานซ่อม (Work Order)" — ตรวจว่า service ทำงานถูกต้อง (ตอนนี้มีแค่หัวข้อที่ต้องทดสอบ)

### `backend/src/modules/work-orders/work-orders.controller.ts`

ประตูรับคำขอจากหน้าเว็บของ "งานซ่อม (Work Order)" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง

- **ใช้:** `modules/work-orders/dto/create-work-orders.dto.ts`, `modules/work-orders/dto/query-work-orders.dto.ts`, `modules/work-orders/dto/update-work-orders.dto.ts`, `modules/work-orders/work-orders.service.ts`
- **ถูกใช้โดย:** `modules/work-orders/work-orders.module.ts`

### `backend/src/modules/work-orders/work-orders.module.ts`

ประกอบร่างโมดูล "งานซ่อม (Work Order)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

- **ใช้:** `modules/work-orders/work-orders.controller.ts`, `modules/work-orders/work-orders.repository.ts`, `modules/work-orders/work-orders.service.ts`
- **ถูกใช้โดย:** `app.module.ts`

### `backend/src/modules/work-orders/work-orders.repository.ts`

ตัวติดต่อฐานข้อมูลของ "งานซ่อม (Work Order)" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้โดยไม่ต้องรู้รายละเอียดของฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/work-orders/work-orders.module.ts`

### `backend/src/modules/work-orders/work-orders.service.ts`

ตัวทำงานหลักของ "งานซ่อม (Work Order)" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO

- **ถูกใช้โดย:** `modules/work-orders/work-orders.controller.ts`, `modules/work-orders/work-orders.module.ts`

## `backend/src/worker/`

### `backend/src/worker/outbox-dispatcher.service.ts`

ตัวส่งงานจากกล่อง Outbox (ฐานข้อมูล) เข้าคิว — รับประกันว่างานไม่หายแม้ระบบล่มกลางทาง

- **ถูกใช้โดย:** `worker/worker.module.ts`

### `backend/src/worker/processors/file-processing.processor.ts`

งานเบื้องหลัง: จัดการไฟล์ที่อัปโหลด (เช่น ทำรูปย่อ)

- **ถูกใช้โดย:** `worker/worker.module.ts`

### `backend/src/worker/processors/inspection-scheduler.processor.ts`

งานเบื้องหลัง: สร้างรอบตรวจล่วงหน้าตามแผนบำรุงรักษา (กันสร้างซ้ำ)

- **ถูกใช้โดย:** `worker/worker.module.ts`

### `backend/src/worker/processors/notification.processor.ts`

งานเบื้องหลัง: สร้างแจ้งเตือนในกระดิ่ง (ใกล้ถึงกำหนด / เลยกำหนด / ผลตรวจไม่ผ่าน)

- **ถูกใช้โดย:** `worker/worker.module.ts`

### `backend/src/worker/processors/report.processor.ts`

งานเบื้องหลัง: สร้างไฟล์รายงานที่ใช้เวลานาน

- **ถูกใช้โดย:** `worker/worker.module.ts`

### `backend/src/worker/scheduler.service.ts`

นาฬิกาปลุกของ Worker: สั่งงานตามเวลา เช่น ทุกวันสร้างรอบตรวจล่วงหน้าและเช็กงานเลยกำหนด

- **ถูกใช้โดย:** `worker/worker.module.ts`

### `backend/src/worker/worker.module.ts`

ประกอบ Worker: บอกว่า Worker มีงานเบื้องหลังอะไรบ้าง (สร้างรอบตรวจ แจ้งเตือน รายงาน ไฟล์ outbox)

- **ใช้:** `database/database.module.ts`, `integrations/file-storage/file-storage.module.ts`, `modules/notifications/notifications.module.ts`, `modules/outbox/outbox.module.ts`, `worker/outbox-dispatcher.service.ts`, `worker/processors/file-processing.processor.ts`, `worker/processors/inspection-scheduler.processor.ts`, `worker/processors/notification.processor.ts`, `worker/processors/report.processor.ts`, `worker/scheduler.service.ts`
- **ถูกใช้โดย:** `worker.ts`

## `backend/test/`

### `backend/test/app.e2e-spec.ts`

เทสต์ครบวงจรตัวอย่าง: เปิดระบบขึ้นมาแล้วเรียก URL หน้าแรกดูว่าตอบถูก

- **ใช้:** `backend/src/app.module.ts`

## `backend/vitest.config.e2e.ts/`

### `backend/vitest.config.e2e.ts`

ตั้งค่าเครื่องมือทดสอบแบบครบวงจร (เรียก API จริงทั้งเส้นทาง)

## `backend/vitest.config.ts/`

### `backend/vitest.config.ts`

ตั้งค่าเครื่องมือทดสอบอัตโนมัติ (Vitest) สำหรับเทสต์ทีละส่วน

## `frontend/.env.example/`

### `frontend/.env.example`

ตัวอย่างค่าตั้งของหน้าเว็บ (คัดลอกเป็น .env แล้วแก้ค่า) เช่น จะใช้ข้อมูลจำลองหรือไม่ และจะบังคับล็อกอินหรือไม่

## `frontend/eslint.config.js/`

### `frontend/eslint.config.js`

กฎตรวจคุณภาพโค้ดฝั่งหน้าเว็บ (ESLint) — เครื่องมือนี้อ่านโค้ดแล้วเตือนเมื่อเขียนผิดรูปแบบหรือเสี่ยงเกิดบั๊ก รันด้วย npm run lint

## `frontend/index.html/`

### `frontend/index.html`

หน้า HTML เปล่าหน้าเดียวที่เบราว์เซอร์โหลดเป็นอย่างแรก มีแค่กล่อง <div id="root"> ไว้ให้ React วาดหน้าเว็บทั้งหมดลงไป แล้วโหลดไฟล์ src/main.tsx เพื่อเริ่มโปรแกรม

## `frontend/src/`

### `frontend/src/App.css`

ไฟล์สไตล์ว่าง (เหลือจากแม่แบบตอนสร้างโปรเจกต์) สไตล์จริงทั้งหมดอยู่ใน index.css

- **ถูกใช้โดย:** `App.tsx`

### `frontend/src/App.tsx`

ตัวแอปทั้งหมดในภาพใหญ่: เปิดระบบเปลี่ยนหน้า (Router) ครอบด้วยบริการกลาง (Providers เช่น ระบบล็อกอิน) แล้ววางตารางเส้นทางของทุกหน้า (routes.tsx)

- **ใช้:** `App.css`, `app/providers/AppProviders.tsx`, `app/router/routes.tsx`
- **ถูกใช้โดย:** `main.tsx`

### `frontend/src/index.css`

สไตล์ (หน้าตา) ของทุกหน้าในเว็บ: สี ขนาดตัวอักษร ระยะห่าง ตาราง ปุ่ม แผงด้านขวา ปฏิทิน ฯลฯ ยกมาจาก mockup ต้นฉบับ

- **ถูกใช้โดย:** `main.tsx`

### `frontend/src/main.tsx`

จุดเริ่มต้นของหน้าเว็บ — เมื่อเบราว์เซอร์เปิด index.html ไฟล์นี้จะทำงานก่อน: โหลดสีและสไตล์ทั้งหมด แล้วสั่งให้ React วาดแอป (App.tsx) ลงในหน้า

- **ใช้:** `App.tsx`, `index.css`, `styles/variables.css`

### `frontend/src/vite-env.d.ts`

บอก TypeScript ว่าค่าตั้งจากไฟล์ .env (ที่ขึ้นต้นด้วย VITE_) มีชื่ออะไรบ้าง เพื่อให้โค้ดเรียกใช้ได้โดยไม่พิมพ์ผิด

## `frontend/src/api/`

### `frontend/src/api/attachments.api.ts`

ฟังก์ชันเรื่องไฟล์แนบของ Request: อัปโหลดรูป/เอกสาร ลบ และดาวน์โหลด

- **ใช้:** `config/env.ts`, `mocks/handlers.ts`, `types/attachment.ts`
- **ถูกใช้โดย:** `components/detail/sections/ReportSection.tsx`

### `frontend/src/api/audit-logs.api.ts`

ฟังก์ชันดูบันทึกการใช้งาน (ใครทำอะไรเมื่อไร) — ยังเป็น TODO

### `frontend/src/api/auth.api.ts`

ฟังก์ชันเรื่องเข้าสู่ระบบ: login, logout และถามว่าใครล็อกอินอยู่ (me) — ตอนนี้ตอบจากข้อมูลจำลอง (mocks/handlers.ts)

- **ใช้:** `config/env.ts`, `mocks/handlers.ts`, `types/user.ts`
- **ถูกใช้โดย:** `context/AuthContext.tsx`

### `frontend/src/api/client.ts`

ตัวส่งคำขอไปหา backend กลาง — ทุกไฟล์ใน api/ จะส่งผ่านตัวนี้ (ใส่ที่อยู่ /api/v1 และแปลง error ให้อ่านง่าย) ตอนนี้ยังใช้ข้อมูลจำลองแทน

- **ใช้:** `config/env.ts`

### `frontend/src/api/dashboard.api.ts`

ฟังก์ชันดึงตัวเลขสรุปสำหรับหน้า Dashboard — ยังเป็น TODO

### `frontend/src/api/equipment.api.ts`

ฟังก์ชันเรื่องอุปกรณ์: รายการหมวด (UPS/Battery/...) รายการอุปกรณ์ ข้อมูลอุปกรณ์ 1 ตัว แก้ Model/S/N/ตำแหน่ง และแบบฟอร์มตรวจไฟฟ้า — เชื่อมกับโมดูล equipment ของ backend

- **ใช้:** `config/env.ts`, `mocks/handlers.ts`, `types/device.ts`
- **ถูกใช้โดย:** `components/detail/DetailPanel.tsx`, `pages/category/CategoryPage.tsx`, `pages/my-request/AddRequestForm.tsx`

### `frontend/src/api/inspection-templates.api.ts`

ฟังก์ชันเรื่องแม่แบบ Checklist (รายการหัวข้อที่ต้องตรวจ) — ยังเป็น TODO

### `frontend/src/api/inspections.api.ts`

ฟังก์ชันเรื่องงานตรวจทั้งหมด: Request (สร้าง/ดู/แก้/คัดลอก/ลบ) งานที่ใกล้ถึงกำหนด My Request ปฏิทิน และรอบตรวจ/การขออนุมัติ (ยังเป็น TODO) — เชื่อมกับโมดูล inspection-occurrences ของ backend

- **ใช้:** `config/env.ts`, `mocks/handlers.ts`, `types/notification.ts`, `types/record.ts`
- **ถูกใช้โดย:** `components/calendar/CalendarModal.tsx`, `components/detail/DetailPanel.tsx`, `components/detail/DuplicateDialog.tsx`, `components/detail/MoreMenu.tsx`, `mocks/handlers.ts`, `pages/home/index.tsx`, `pages/my-request/AddRequestForm.tsx`, `pages/my-request/index.tsx`

### `frontend/src/api/maintenance-plans.api.ts`

ฟังก์ชันเรื่องแผนบำรุงรักษา (กำหนดว่าอุปกรณ์ไหนตรวจทุกกี่วัน/เดือน) — ยังเป็น TODO

### `frontend/src/api/notifications.api.ts`

ฟังก์ชันดึงรายการแจ้งเตือนสำหรับกระดิ่งด้านบน (งานใกล้ถึงกำหนด/เลยกำหนด)

- **ใช้:** `config/env.ts`, `mocks/handlers.ts`, `types/notification.ts`
- **ถูกใช้โดย:** `components/layout/NotificationBell.tsx`

### `frontend/src/api/profile.api.ts`

ฟังก์ชันของหน้า My Account: ดู/แก้ข้อมูลตัวเอง เปลี่ยนรูปโปรไฟล์ เปลี่ยนรหัสผ่าน

- **ใช้:** `config/env.ts`, `mocks/handlers.ts`, `types/user.ts`
- **ถูกใช้โดย:** `pages/my-account/ChangePasswordForm.tsx`, `pages/my-account/EditProfileForm.tsx`

### `frontend/src/api/query-keys.ts`

ชื่อเรียกกลางของข้อมูลแต่ละชุด (users, equipment, records ฯลฯ) ใช้บอก TanStack Query ว่าข้อมูลไหนต้องโหลดใหม่หลังแก้ไข

- **ถูกใช้โดย:** `components/calendar/CalendarModal.tsx`, `components/detail/DetailPanel.tsx`, `components/layout/NotificationBell.tsx`, `pages/category/CategoryPage.tsx`, `pages/home/index.tsx`, `pages/manage/ManageAccountsPage.tsx`, `pages/manage/ManagePanel.tsx`, `pages/my-request/AddRequestForm.tsx`, `pages/my-request/index.tsx`

### `frontend/src/api/reports.api.ts`

ฟังก์ชันขอรายงานและไฟล์ Export — ยังเป็น TODO

### `frontend/src/api/seed.api.ts`

ฟังก์ชันล้างข้อมูลกลับเป็นค่าเริ่มต้น (สำหรับ Super Admin) — ยังเป็น TODO

### `frontend/src/api/settings.api.ts`

ฟังก์ชันค่าตั้งระบบและบทบาท/สิทธิ์ — ยังเป็น TODO

### `frontend/src/api/users.api.ts`

ฟังก์ชันจัดการบัญชีผู้ใช้: ดูรายชื่อ เพิ่ม แก้ไข ระงับ เปิดใช้งาน รีเซ็ตรหัสผ่าน ลบ — เชื่อมกับโมดูล users ของ backend (ตอนนี้ใช้ข้อมูลจำลอง)

- **ใช้:** `config/env.ts`, `mocks/handlers.ts`, `types/user.ts`
- **ถูกใช้โดย:** `mocks/handlers.ts`, `pages/manage/AccountForm.tsx`, `pages/manage/ManageAccountsPage.tsx`, `pages/manage/ManagePanel.tsx`

### `frontend/src/api/work-orders.api.ts`

ฟังก์ชันเรื่องงานซ่อม (Work Order): รายการ แจ้งซ่อม เปลี่ยนสถานะ มอบหมาย ขอปิดงาน และให้ Admin อนุมัติ — ยังเป็น TODO ทั้งหมด

## `frontend/src/app/`

### `frontend/src/app/layouts/AdminLayout.tsx`

โครงหน้าสำหรับส่วนตั้งค่าระบบ (settings / roles / audit) — ยังเป็นโครงว่าง

### `frontend/src/app/layouts/AuthLayout.tsx`

โครงหน้าสำหรับหน้าเข้าสู่ระบบ — ยังเป็นโครงว่าง

### `frontend/src/app/providers/AppProviders.tsx`

รวมบริการกลางที่ทุกหน้าต้องใช้ไว้ครอบแอป: ตัวจัดการโหลดข้อมูล (QueryProvider), ระบบล็อกอิน (AuthProvider) และกล่องข้อความแจ้งเตือนชั่วคราว (Toast)

- **ใช้:** `app/providers/QueryProvider.tsx`, `components/ui/Toast.tsx`, `context/AuthContext.tsx`
- **ถูกใช้โดย:** `App.tsx`

### `frontend/src/app/providers/QueryProvider.tsx`

ตั้งค่า TanStack Query — ตัวช่วยโหลดข้อมูลจาก API จำข้อมูลไว้ (cache) และโหลดใหม่เมื่อข้อมูลเปลี่ยน ทำให้แต่ละหน้าไม่ต้องเขียนโค้ดโหลดเอง

- **ถูกใช้โดย:** `app/providers/AppProviders.tsx`

### `frontend/src/app/providers/ThemeProvider.tsx`

โครงสำหรับตั้งธีมของ Ant Design (ชุดปุ่ม/ฟอร์มสำเร็จรูป) — ยังไม่ได้ใช้ เพราะหน้าตาม mockup ใช้ CSS ของตัวเอง

### `frontend/src/app/router/ProtectedRoute.tsx`

ยามเฝ้าหน้า: ถ้ายังไม่ล็อกอินหรือไม่มีสิทธิ์ จะพาไปหน้า Login แทน (เป็นแค่การซ่อนเพื่อความสะดวก backend ต้องตรวจสิทธิ์ซ้ำเสมอ)

- **ใช้:** `config/env.ts`, `config/routes.ts`, `hooks/useAuth.ts`, `hooks/usePermission.ts`, `hooks/useToast.ts`
- **ถูกใช้โดย:** `app/router/routes.tsx`

### `frontend/src/app/router/routes.tsx`

ตารางเส้นทาง: จับคู่ที่อยู่ (URL) กับหน้าที่จะแสดง เช่น /ups แสดงหน้า UPS หน้าที่ต้องล็อกอินจะถูกครอบด้วย ProtectedRoute และทุกหน้า (ยกเว้น Login) แสดงอยู่ในโครงเมนูซ้าย + แถบบน

- **ใช้:** `app/router/ProtectedRoute.tsx`, `components/layout/AppLayout.tsx`, `config/routes.ts`, `pages/audit-logs/index.tsx`, `pages/battery/index.tsx`, `pages/chiller/index.tsx`, `pages/dashboard/index.tsx`, `pages/electrical-system/index.tsx`, `pages/equipment/index.tsx`, `pages/home/index.tsx`, `pages/inspection-templates/index.tsx`, `pages/inspections/index.tsx`, `pages/login/index.tsx`, `pages/maintenance-plans/index.tsx`, `pages/manage-admin/index.tsx`, `pages/manage-tech/index.tsx`, `pages/manage-user/index.tsx`, `pages/my-account/index.tsx`, `pages/my-request/index.tsx`, `pages/notifications/index.tsx`, `pages/reports/index.tsx`, `pages/settings/index.tsx`, `pages/ups/index.tsx`, `pages/work-orders/index.tsx`
- **ถูกใช้โดย:** `App.tsx`

## `frontend/src/components/`

### `frontend/src/components/calendar/CalendarModal.tsx`

หน้าต่างปฏิทินรายเดือน แสดงว่าวันไหนมีงานตรวจ (ใช้ทั้งปฏิทินรวมหน้า Home และปฏิทินของอุปกรณ์แต่ละตัว)

- **ใช้:** `api/inspections.api.ts`, `api/query-keys.ts`, `components/calendar/DayPopup.tsx`, `components/ui/Icon.tsx`, `constants/date.ts`, `hooks/useEscape.ts`, `types/record.ts`, `utils/date.ts`
- **ถูกใช้โดย:** `components/detail/DetailPanel.tsx`, `pages/home/index.tsx`

### `frontend/src/components/calendar/DayPopup.tsx`

กล่องที่เด้งขึ้นเมื่อกดวันในปฏิทิน แสดงรายการงานของวันนั้น

- **ใช้:** `components/ui/Button.tsx`, `components/ui/Modal.tsx`, `components/ui/StatusBadge.tsx`, `types/record.ts`, `utils/date.ts`, `utils/labels.ts`
- **ถูกใช้โดย:** `components/calendar/CalendarModal.tsx`

### `frontend/src/components/charts/EChart.tsx`

กล่องกราฟสำหรับหน้า Dashboard (ใช้ Apache ECharts) — ยังเป็นโครงว่าง

### `frontend/src/components/common/EmptyState.tsx`

ข้อความกลางกล่องเมื่อไม่มีข้อมูลหรือกำลังโหลด

- **ถูกใช้โดย:** `components/detail/DetailPanel.tsx`, `pages/manage/ManagePanel.tsx`

### `frontend/src/components/common/ErrorBoundary.tsx`

ตัวกันหน้าเว็บพังทั้งหน้าเมื่อเกิด error ในส่วนใดส่วนหนึ่ง — ยังเป็นโครงว่าง

### `frontend/src/components/common/PageHeader.tsx`

หัวหน้าเพจ (ชื่อหน้า + ปุ่ม) สำหรับหน้าตาม architecture — ยังเป็นโครงว่าง

### `frontend/src/components/common/PermissionGate.tsx`

แสดงส่วนที่ครอบไว้เฉพาะเมื่อผู้ใช้มีสิทธิ์ — ยังเป็นโครงว่าง

### `frontend/src/components/detail/DetailHeader.tsx`

หัวแผงรายละเอียด: วันที่ของงาน ปุ่มคัดลอกงาน (Duplicate) และเมนู More

- **ใช้:** `components/detail/DuplicateDialog.tsx`, `components/detail/MoreMenu.tsx`, `components/ui/Button.tsx`, `components/ui/Icon.tsx`, `hooks/usePermission.ts`, `types/device.ts`, `types/record.ts`, `utils/date.ts`
- **ถูกใช้โดย:** `components/detail/DetailPanel.tsx`

### `frontend/src/components/detail/DetailPanel.tsx`

แผงรายละเอียดที่เลื่อนออกมาด้านขวาเมื่อกดอุปกรณ์หรือ Request — รวมทุกส่วน (Request, Inspection, Service Person, Customer, Report) โหลดข้อมูลและบันทึกการแก้ไข

- **ใช้:** `api/equipment.api.ts`, `api/inspections.api.ts`, `api/query-keys.ts`, `components/calendar/CalendarModal.tsx`, `components/common/EmptyState.tsx`, `components/detail/DetailHeader.tsx`, `components/detail/SlidePanel.tsx`, `components/detail/sections/InspectionSection.tsx`, `components/detail/sections/PersonSection.tsx`, `components/detail/sections/ReportSection.tsx`, `components/detail/sections/RequestSection.tsx`, `components/ui/Button.tsx`, `hooks/useAuth.ts`, `hooks/usePermission.ts`, `hooks/useToast.ts`, `types/record.ts`, `utils/date.ts`, `utils/labels.ts`
- **ถูกใช้โดย:** `pages/category/CategoryPage.tsx`, `pages/my-request/index.tsx`

### `frontend/src/components/detail/DuplicateDialog.tsx`

หน้าต่างคัดลอกงาน: เลือกวันที่ใหม่แล้วสร้างงานใหม่จากหัวข้อเดิม

- **ใช้:** `api/inspections.api.ts`, `components/ui/Button.tsx`, `components/ui/Modal.tsx`, `hooks/useToast.ts`, `utils/date.ts`
- **ถูกใช้โดย:** `components/detail/DetailHeader.tsx`

### `frontend/src/components/detail/KvRow.tsx`

แถวตาราง 'ชื่อหัวข้อ : ค่า' ที่ใช้ซ้ำทั่วแผงรายละเอียด

- **ถูกใช้โดย:** `components/detail/sections/PersonSection.tsx`, `components/detail/sections/RequestSection.tsx`, `pages/manage/ManagePanel.tsx`

### `frontend/src/components/detail/MoreMenu.tsx`

เมนู More ในแผงรายละเอียด: พิมพ์ Export ทำเครื่องหมายว่าเสร็จ และลบงาน (ตามสิทธิ์)

- **ใช้:** `api/inspections.api.ts`, `components/ui/ConfirmDialog.tsx`, `components/ui/Icon.tsx`, `components/ui/MenuItem.tsx`, `components/ui/PopupMenu.tsx`, `hooks/usePermission.ts`, `hooks/useToast.ts`, `types/device.ts`, `types/record.ts`, `utils/date.ts`, `utils/file.ts`, `utils/labels.ts`
- **ถูกใช้โดย:** `components/detail/DetailHeader.tsx`

### `frontend/src/components/detail/SectionHeader.tsx`

หัวข้อของแต่ละส่วนในแผง พร้อมปุ่ม Edit / Save / Cancel (ซ่อนปุ่มถ้าไม่มีสิทธิ์แก้)

- **ใช้:** `components/ui/Button.tsx`
- **ถูกใช้โดย:** `components/detail/sections/InspectionSection.tsx`, `components/detail/sections/PersonSection.tsx`, `components/detail/sections/ReportSection.tsx`, `components/detail/sections/RequestSection.tsx`, `pages/manage/ManagePanel.tsx`

### `frontend/src/components/detail/SlidePanel.tsx`

กรอบแผงที่เลื่อนออกมาจากด้านขวา (มีหัวแผงและปุ่มปิด) ใช้ซ้ำทั้งแผงรายละเอียดงานและแผงจัดการบัญชี

- **ใช้:** `components/ui/Icon.tsx`, `hooks/useEscape.ts`
- **ถูกใช้โดย:** `components/detail/DetailPanel.tsx`, `pages/manage/AccountForm.tsx`, `pages/manage/ManagePanel.tsx`, `pages/my-request/AddRequestForm.tsx`

### `frontend/src/components/detail/report/DocCard.tsx`

เอกสาร 1 ไฟล์ในรายการ: เปิด ดาวน์โหลด หรือลบ

- **ใช้:** `components/ui/Button.tsx`, `components/ui/Icon.tsx`, `types/attachment.ts`, `utils/file.ts`
- **ถูกใช้โดย:** `components/detail/report/DocList.tsx`

### `frontend/src/components/detail/report/DocList.tsx`

การ์ดรวมเอกสารของงาน พร้อมปุ่มดาวน์โหลดทั้งหมด

- **ใช้:** `components/detail/report/DocCard.tsx`, `types/attachment.ts`
- **ถูกใช้โดย:** `components/detail/sections/ReportSection.tsx`

### `frontend/src/components/detail/report/ImageCard.tsx`

รูป 1 รูปในการ์ดรูป: กดดูรูปใหญ่ หรือลบ

- **ใช้:** `components/ui/Icon.tsx`, `types/attachment.ts`, `utils/file.ts`
- **ถูกใช้โดย:** `components/detail/report/ImageGrid.tsx`

### `frontend/src/components/detail/report/ImageGrid.tsx`

การ์ดรวมรูปภาพของงาน แสดงเป็นตาราง พร้อมปุ่มดาวน์โหลดทั้งหมด

- **ใช้:** `components/detail/report/ImageCard.tsx`, `types/attachment.ts`
- **ถูกใช้โดย:** `components/detail/sections/ReportSection.tsx`

### `frontend/src/components/detail/report/ImageViewer.tsx`

หน้าต่างดูรูปขนาดใหญ่ พร้อมปุ่มดาวน์โหลดและปิด

- **ใช้:** `components/ui/Button.tsx`, `components/ui/Icon.tsx`, `components/ui/Modal.tsx`, `types/attachment.ts`
- **ถูกใช้โดย:** `components/detail/sections/ReportSection.tsx`

### `frontend/src/components/detail/sections/InspectionSection.tsx`

ส่วนแบบฟอร์มตรวจไฟฟ้าในแผง (หม้อแปลง / แผงแรงต่ำ / แรงสูง) ติ๊ก ปกติ / ต้องปรับปรุง และกรอกค่าที่วัดได้

- **ใช้:** `components/detail/SectionHeader.tsx`, `types/device.ts`
- **ถูกใช้โดย:** `components/detail/DetailPanel.tsx`

### `frontend/src/components/detail/sections/PersonSection.tsx`

ส่วนผู้ลงนาม (Service Person / Customer): บริษัท ชื่อ ลายเซ็น วันที่

- **ใช้:** `components/detail/KvRow.tsx`, `components/detail/SectionHeader.tsx`, `components/ui/SignaturePad.tsx`, `types/record.ts`, `utils/date.ts`
- **ถูกใช้โดย:** `components/detail/DetailPanel.tsx`

### `frontend/src/components/detail/sections/ReportSection.tsx`

ส่วน Report ในแผง: อัปโหลด/ดู/ลบ รูปภาพและเอกสารของงาน

- **ใช้:** `api/attachments.api.ts`, `components/detail/SectionHeader.tsx`, `components/detail/report/DocList.tsx`, `components/detail/report/ImageGrid.tsx`, `components/detail/report/ImageViewer.tsx`, `components/ui/Button.tsx`, `components/ui/ConfirmDialog.tsx`, `components/ui/Modal.tsx`, `hooks/useToast.ts`, `types/attachment.ts`, `types/record.ts`, `utils/file.ts`, `utils/zip.ts`
- **ถูกใช้โดย:** `components/detail/DetailPanel.tsx`

### `frontend/src/components/detail/sections/RequestSection.tsx`

ส่วน Request ในแผง: Model / S/N บริการ รายละเอียด ตำแหน่ง และสถานะงาน (ดูและแก้ไขได้)

- **ใช้:** `components/detail/KvRow.tsx`, `components/detail/SectionHeader.tsx`, `components/ui/StatusBadge.tsx`, `constants/status.ts`, `hooks/useToast.ts`, `types/device.ts`, `types/record.ts`
- **ถูกใช้โดย:** `components/detail/DetailPanel.tsx`

### `frontend/src/components/forms/EquipmentSelect.tsx`

ช่องค้นหาและเลือกอุปกรณ์ — ยังเป็นโครงว่าง

### `frontend/src/components/forms/FileUploader.tsx`

ช่องอัปโหลดไฟล์ที่ตรวจชนิดและขนาดก่อนส่ง — ยังเป็นโครงว่าง

### `frontend/src/components/forms/FormField.tsx`

ช่องกรอกฟอร์มที่แสดงข้อความ error ใต้ช่อง — ยังเป็นโครงว่าง

### `frontend/src/components/forms/RecurrenceInput.tsx`

ช่องกำหนดรอบตรวจ (ทุก N วัน / สัปดาห์ / เดือน / ปี) — ยังเป็นโครงว่าง

### `frontend/src/components/forms/UserSelect.tsx`

ช่องเลือกผู้รับผิดชอบ — ยังเป็นโครงว่าง

### `frontend/src/components/layout/AppLayout.tsx`

โครงหน้าหลักของทุกหน้า: เมนูซ้าย (Sidebar) + แถบด้านบน (Topbar) + พื้นที่เนื้อหาตรงกลางที่เปลี่ยนไปตามหน้าที่เปิด

- **ใช้:** `components/layout/Sidebar.tsx`, `components/layout/Topbar.tsx`, `config/routes.ts`, `utils/labels.ts`
- **ถูกใช้โดย:** `app/router/routes.tsx`

### `frontend/src/components/layout/NotificationBell.tsx`

กระดิ่งแจ้งเตือนมุมบน: แสดงจำนวนงานที่ใกล้ถึงกำหนด/เลยกำหนด กดแล้วเห็นรายการ และกดรายการเพื่อเปิดงานนั้น

- **ใช้:** `api/notifications.api.ts`, `api/query-keys.ts`, `components/ui/Icon.tsx`, `components/ui/PopupMenu.tsx`, `config/routes.ts`, `types/notification.ts`, `utils/date.ts`, `utils/labels.ts`
- **ถูกใช้โดย:** `components/layout/Topbar.tsx`

### `frontend/src/components/layout/ProfileMenu.tsx`

เมนูไอคอนคนมุมขวาบน: ไปหน้า My Account, เข้าสู่ระบบ/สลับบัญชี, ออกจากระบบ

- **ใช้:** `components/ui/Avatar.tsx`, `components/ui/MenuItem.tsx`, `components/ui/PopupMenu.tsx`, `config/routes.ts`, `hooks/useAuth.ts`, `utils/labels.ts`
- **ถูกใช้โดย:** `components/layout/Topbar.tsx`

### `frontend/src/components/layout/Sidebar.tsx`

เมนูซ้าย: Home, UPS, Battery, Chiller, Electrical System, จัดการบัญชี และ My Request (แสดงตามสิทธิ์ของผู้ใช้)

- **ใช้:** `config/routes.ts`, `hooks/usePermission.ts`
- **ถูกใช้โดย:** `components/layout/AppLayout.tsx`

### `frontend/src/components/layout/Topbar.tsx`

แถบสีม่วงด้านบน มีปุ่มเปิดเมนู (จอเล็ก) กระดิ่งแจ้งเตือน และเมนูโปรไฟล์

- **ใช้:** `components/layout/NotificationBell.tsx`, `components/layout/ProfileMenu.tsx`, `components/ui/Icon.tsx`
- **ถูกใช้โดย:** `components/layout/AppLayout.tsx`

### `frontend/src/components/tables/DataTable.tsx`

ตารางขนาดใหญ่แบบแบ่งหน้า/เรียง/กรอง สำหรับหน้าตาม architecture — ยังเป็นโครงว่าง

### `frontend/src/components/tables/TableToolbar.tsx`

แถบค้นหาและปุ่มเหนือตาราง — ยังเป็นโครงว่าง

### `frontend/src/components/ui/Avatar.tsx`

รูปโปรไฟล์วงกลม (ถ้าไม่มีรูปจะแสดงไอคอนคน)

- **ใช้:** `components/ui/Icon.tsx`
- **ถูกใช้โดย:** `components/layout/ProfileMenu.tsx`, `pages/my-account/EditProfileForm.tsx`, `pages/my-account/index.tsx`

### `frontend/src/components/ui/Button.tsx`

ปุ่มมาตรฐานของเว็บ (มีไอคอนได้ และมีหลายสี เช่น ปุ่มหลัก / ปุ่มอันตราย)

- **ใช้:** `components/ui/Icon.tsx`
- **ถูกใช้โดย:** `components/calendar/DayPopup.tsx`, `components/detail/DetailHeader.tsx`, `components/detail/DetailPanel.tsx`, `components/detail/DuplicateDialog.tsx`, `components/detail/SectionHeader.tsx`, `components/detail/report/DocCard.tsx`, `components/detail/report/ImageViewer.tsx`, `components/detail/sections/ReportSection.tsx`, `components/ui/ConfirmDialog.tsx`, `components/ui/SignaturePad.tsx`, `pages/home/index.tsx`, `pages/login/index.tsx`, `pages/manage/AccountForm.tsx`, `pages/manage/ManageAccountsPage.tsx`, `pages/manage/ManagePanel.tsx`, `pages/my-account/ChangePasswordForm.tsx`, `pages/my-account/EditProfileForm.tsx`, `pages/my-account/index.tsx`, `pages/my-request/AddRequestForm.tsx`, `pages/my-request/index.tsx`

### `frontend/src/components/ui/ConfirmDialog.tsx`

หน้าต่างถามยืนยันก่อนทำสิ่งที่ย้อนกลับไม่ได้ เช่น ลบ

- **ใช้:** `components/ui/Button.tsx`, `components/ui/Modal.tsx`
- **ถูกใช้โดย:** `components/detail/MoreMenu.tsx`, `components/detail/sections/ReportSection.tsx`, `pages/manage/ManagePanel.tsx`

### `frontend/src/components/ui/Icon.tsx`

คลังไอคอนทั้งหมดของเว็บ (กระดิ่ง ดินสอ ถังขยะ ฯลฯ) เรียกด้วยชื่อ เช่น <Icon name="bell" />

- **ถูกใช้โดย:** `components/calendar/CalendarModal.tsx`, `components/detail/DetailHeader.tsx`, `components/detail/MoreMenu.tsx`, `components/detail/SlidePanel.tsx`, `components/detail/report/DocCard.tsx`, `components/detail/report/ImageCard.tsx`, `components/detail/report/ImageViewer.tsx`, `components/layout/NotificationBell.tsx`, `components/layout/Topbar.tsx`, `components/ui/Avatar.tsx`, `components/ui/Button.tsx`, `components/ui/Modal.tsx`, `pages/manage/ManagePanel.tsx`, `pages/my-request/AddRequestForm.tsx`

### `frontend/src/components/ui/ListTable.tsx`

ตารางรายการมาตรฐาน (หัวตาราง แถว ไฮไลต์แถวที่เลือก และข้อความตอนกำลังโหลด/ไม่มีข้อมูล)

- **ถูกใช้โดย:** `pages/category/CategoryPage.tsx`, `pages/home/UpcomingList.tsx`, `pages/manage/ManageAccountsPage.tsx`, `pages/my-request/index.tsx`

### `frontend/src/components/ui/MenuItem.tsx`

รายการ 1 บรรทัดในเมนูเด้ง

- **ถูกใช้โดย:** `components/detail/MoreMenu.tsx`, `components/layout/ProfileMenu.tsx`, `pages/manage/ManagePanel.tsx`, `pages/my-request/AddRequestForm.tsx`

### `frontend/src/components/ui/Modal.tsx`

หน้าต่างกลางจอ (มีหัวเรื่อง เนื้อหา และปุ่มด้านล่าง) ใช้ซ้ำหลายที่

- **ใช้:** `components/ui/Icon.tsx`, `hooks/useEscape.ts`
- **ถูกใช้โดย:** `components/calendar/DayPopup.tsx`, `components/detail/DuplicateDialog.tsx`, `components/detail/report/ImageViewer.tsx`, `components/detail/sections/ReportSection.tsx`, `components/ui/ConfirmDialog.tsx`, `pages/manage/ManagePanel.tsx`

### `frontend/src/components/ui/PopupMenu.tsx`

เมนูเล็กที่เด้งออกมาใต้ปุ่ม (เช่น เมนู More) ปิดเองเมื่อกดที่อื่น

- **ใช้:** `hooks/useEscape.ts`
- **ถูกใช้โดย:** `components/detail/MoreMenu.tsx`, `components/layout/NotificationBell.tsx`, `components/layout/ProfileMenu.tsx`, `pages/manage/ManagePanel.tsx`, `pages/my-request/AddRequestForm.tsx`

### `frontend/src/components/ui/SignaturePad.tsx`

ช่องเซ็นชื่อด้วยเมาส์หรือนิ้ว แล้วเก็บเป็นรูป

- **ใช้:** `components/ui/Button.tsx`
- **ถูกใช้โดย:** `components/detail/sections/PersonSection.tsx`

### `frontend/src/components/ui/StatusBadge.tsx`

ป้ายสีแสดงสถานะงาน (เช่น รอดำเนินการ / เสร็จสิ้น)

- **ใช้:** `constants/status.ts`, `types/record.ts`
- **ถูกใช้โดย:** `components/calendar/DayPopup.tsx`, `components/detail/sections/RequestSection.tsx`, `pages/home/UpcomingList.tsx`

### `frontend/src/components/ui/Toast.tsx`

กล่องแสดงข้อความแจ้งเตือนชั่วคราวมุมขวาล่าง (ข้อความมาจาก useToast)

- **ใช้:** `hooks/useToast.ts`
- **ถูกใช้โดย:** `app/providers/AppProviders.tsx`

## `frontend/src/config/`

### `frontend/src/config/env.ts`

อ่านค่าตั้งจากไฟล์ .env มาเก็บเป็นตัวแปรเดียว (env) ให้ทั้งเว็บใช้ เช่น useMock (ใช้ข้อมูลจำลองไหม), authEnabled (บังคับล็อกอินไหม)

- **ถูกใช้โดย:** `api/attachments.api.ts`, `api/auth.api.ts`, `api/client.ts`, `api/equipment.api.ts`, `api/inspections.api.ts`, `api/notifications.api.ts`, `api/profile.api.ts`, `api/users.api.ts`, `app/router/ProtectedRoute.tsx`, `hooks/usePermission.ts`, `mocks/handlers.ts`

### `frontend/src/config/routes.ts`

รายชื่อที่อยู่ (URL) ของทุกหน้า เช่น หน้า Home คือ /, หน้า My Account คือ /account — ทุกไฟล์อ้างที่อยู่จากที่นี่ เปลี่ยนที่เดียวพอ

- **ใช้:** `types/device.ts`
- **ถูกใช้โดย:** `app/router/ProtectedRoute.tsx`, `app/router/routes.tsx`, `components/layout/AppLayout.tsx`, `components/layout/NotificationBell.tsx`, `components/layout/ProfileMenu.tsx`, `components/layout/Sidebar.tsx`, `pages/home/index.tsx`, `pages/login/index.tsx`, `pages/my-account/index.tsx`

## `frontend/src/constants/`

### `frontend/src/constants/categories.ts`

รายชื่อหมวดอุปกรณ์ในเมนูซ้าย: UPS, Battery, Chiller, Electrical System

- **ใช้:** `types/device.ts`
- **ถูกใช้โดย:** `mocks/handlers.ts`, `pages/my-request/AddRequestForm.tsx`, `utils/labels.ts`

### `frontend/src/constants/date.ts`

ชื่อเดือนและชื่อวันภาษาไทย สำหรับแสดงในปฏิทิน

- **ถูกใช้โดย:** `components/calendar/CalendarModal.tsx`

### `frontend/src/constants/eng-date.ts`

ชื่อเดือนและชื่อวันภาษาอังกฤษ สำหรับแสดงในปฏิทิน

### `frontend/src/constants/manage.ts`

ข้อมูลของหน้าจัดการบัญชีแต่ละกลุ่ม (ชื่อหน้า และบทบาทที่อยู่ในกลุ่ม) และชื่อบทบาทแบบสั้นสำหรับแสดงผล

- **ใช้:** `types/user.ts`
- **ถูกใช้โดย:** `pages/manage/AccountForm.tsx`, `pages/manage/ManageAccountsPage.tsx`, `pages/manage/ManagePanel.tsx`

### `frontend/src/constants/status.ts`

รายชื่อสถานะงานทั้งหมด และสีของป้ายสถานะแต่ละแบบ

- **ใช้:** `types/record.ts`
- **ถูกใช้โดย:** `components/detail/sections/RequestSection.tsx`, `components/ui/StatusBadge.tsx`

## `frontend/src/context/`

### `frontend/src/context/AuthContext.tsx`

ตัวจัดการการล็อกอินจริง: ตอนเปิดเว็บจะถามว่าใครล็อกอินอยู่ (auth.api) แล้วเก็บไว้ในกล่องข้อมูลกลาง พร้อมฟังก์ชันเข้าสู่ระบบ / ออกจากระบบ / สลับบัญชี

- **ใช้:** `api/auth.api.ts`, `context/auth-context.ts`, `types/user.ts`
- **ถูกใช้โดย:** `app/providers/AppProviders.tsx`

### `frontend/src/context/auth-context.ts`

สร้าง 'กล่องข้อมูลกลาง' ของการล็อกอิน (AuthContext) ว่าตอนนี้ใครล็อกอินอยู่ และมีฟังก์ชัน login / logout อะไรบ้าง ให้ทุกหน้าหยิบไปใช้

- **ใช้:** `types/user.ts`
- **ถูกใช้โดย:** `context/AuthContext.tsx`, `hooks/useAuth.ts`

## `frontend/src/hooks/`

### `frontend/src/hooks/useAuth.ts`

ทางลัดให้หน้าไหนก็ได้ถามว่า 'ตอนนี้ใครล็อกอินอยู่' และเรียก login / logout ได้

- **ใช้:** `context/auth-context.ts`
- **ถูกใช้โดย:** `app/router/ProtectedRoute.tsx`, `components/detail/DetailPanel.tsx`, `components/layout/ProfileMenu.tsx`, `hooks/usePermission.ts`, `pages/login/index.tsx`, `pages/manage/ManageAccountsPage.tsx`, `pages/manage/ManagePanel.tsx`, `pages/my-account/EditProfileForm.tsx`, `pages/my-account/index.tsx`

### `frontend/src/hooks/useDebounce.ts`

ตัวหน่วงเวลา: รอให้ผู้ใช้หยุดพิมพ์ก่อนค่อยค้นหา จะได้ไม่ส่งคำขอทุกตัวอักษร — ยังเป็นโครงว่าง

### `frontend/src/hooks/useEscape.ts`

ให้กดปุ่ม Esc แล้วปิดหน้าต่าง/แผงที่เปิดอยู่ล่าสุดได้ (ถ้าเปิดซ้อนกันหลายชั้นจะปิดทีละชั้น)

- **ถูกใช้โดย:** `components/calendar/CalendarModal.tsx`, `components/detail/SlidePanel.tsx`, `components/ui/Modal.tsx`, `components/ui/PopupMenu.tsx`

### `frontend/src/hooks/useHashRoute.ts`

โครงเดิมสำหรับเปลี่ยนหน้าแบบ # ใน URL — ไม่ได้ใช้แล้ว เพราะเว็บใช้ BrowserRouter

### `frontend/src/hooks/useModal.ts`

โครงสำหรับเปิด/ปิดหน้าต่าง modal — ยังเป็นโครงว่าง

### `frontend/src/hooks/usePagination.ts`

โครงสำหรับจำหน้าที่/จำนวนแถวต่อหน้าของตารางขนาดใหญ่ — ยังเป็นโครงว่าง

### `frontend/src/hooks/usePermission.ts`

ตารางสิทธิ์ตามบทบาท — ตอบคำถามว่าผู้ใช้คนนี้แก้ไขได้ไหม ลบได้ไหม จัดการบัญชีได้ไหม อนุมัติได้ไหม (Super Admin / Admin / Technician / Viewer) ใช้ซ่อนหรือแสดงปุ่ม

- **ใช้:** `config/env.ts`, `hooks/useAuth.ts`, `types/user.ts`
- **ถูกใช้โดย:** `app/router/ProtectedRoute.tsx`, `components/detail/DetailHeader.tsx`, `components/detail/DetailPanel.tsx`, `components/detail/MoreMenu.tsx`, `components/layout/Sidebar.tsx`

### `frontend/src/hooks/useToast.ts`

ระบบข้อความแจ้งเตือนชั่วคราวมุมขวาล่าง (เช่น 'บันทึกแล้ว') เรียก toast('ข้อความ') แล้วข้อความจะหายเองใน 3 วินาที

- **ถูกใช้โดย:** `app/router/ProtectedRoute.tsx`, `components/detail/DetailPanel.tsx`, `components/detail/DuplicateDialog.tsx`, `components/detail/MoreMenu.tsx`, `components/detail/sections/ReportSection.tsx`, `components/detail/sections/RequestSection.tsx`, `components/ui/Toast.tsx`, `pages/login/index.tsx`, `pages/manage/AccountForm.tsx`, `pages/manage/ManagePanel.tsx`, `pages/my-account/ChangePasswordForm.tsx`, `pages/my-account/EditProfileForm.tsx`, `pages/my-request/AddRequestForm.tsx`

## `frontend/src/mocks/`

### `frontend/src/mocks/handlers.ts`

'backend ปลอม' สำหรับช่วงที่ยังไม่มี backend จริง — ทุกฟังก์ชันใน api/ จะมาเรียกที่นี่แทน เก็บข้อมูลใน localStorage ของเบราว์เซอร์ (แก้แล้วยังอยู่หลังรีเฟรช) และเก็บไฟล์อัปโหลดใน IndexedDB

- **ใช้:** `api/inspections.api.ts`, `api/users.api.ts`, `config/env.ts`, `constants/categories.ts`, `mocks/seed.ts`, `types/attachment.ts`, `types/device.ts`, `types/notification.ts`, `types/record.ts`, `types/user.ts`, `utils/date.ts`, `utils/file.ts`
- **ถูกใช้โดย:** `api/attachments.api.ts`, `api/auth.api.ts`, `api/equipment.api.ts`, `api/inspections.api.ts`, `api/notifications.api.ts`, `api/profile.api.ts`, `api/users.api.ts`

### `frontend/src/mocks/seed.ts`

ข้อมูลตั้งต้นของ backend ปลอม: รายชื่ออุปกรณ์ บัญชีทดสอบ (admin1 / tech1 / user1 ฯลฯ) แบบฟอร์มตรวจไฟฟ้า และ Request ตัวอย่าง

- **ใช้:** `types/device.ts`, `types/record.ts`, `types/user.ts`, `utils/date.ts`
- **ถูกใช้โดย:** `mocks/handlers.ts`

## `frontend/src/pages/`

### `frontend/src/pages/audit-logs/index.tsx`

หน้าดูบันทึกการใช้งาน (ใครทำอะไรเมื่อไร) — ยังเป็นโครงว่าง

- **ถูกใช้โดย:** `app/router/routes.tsx`

### `frontend/src/pages/battery/index.tsx`

หน้า Battery — เรียก CategoryPage พร้อมบอกว่าเป็นหมวด Battery

- **ใช้:** `pages/category/CategoryPage.tsx`
- **ถูกใช้โดย:** `app/router/routes.tsx`

### `frontend/src/pages/category/CategoryPage.tsx`

หน้ารายการอุปกรณ์ของแต่ละหมวด (ใช้ร่วมกันทั้ง UPS / Battery / Chiller / Electrical) กดอุปกรณ์เพื่อเปิดแผงรายละเอียดด้านขวา

- **ใช้:** `api/equipment.api.ts`, `api/query-keys.ts`, `components/detail/DetailPanel.tsx`, `components/ui/ListTable.tsx`, `types/device.ts`
- **ถูกใช้โดย:** `pages/battery/index.tsx`, `pages/chiller/index.tsx`, `pages/electrical-system/index.tsx`, `pages/ups/index.tsx`

### `frontend/src/pages/chiller/index.tsx`

หน้า Chiller — เรียก CategoryPage พร้อมบอกว่าเป็นหมวด Chiller

- **ใช้:** `pages/category/CategoryPage.tsx`
- **ถูกใช้โดย:** `app/router/routes.tsx`

### `frontend/src/pages/dashboard/index.tsx`

หน้า Dashboard (สรุปตัวเลขและกราฟ) — ยังเป็นโครงว่าง

- **ถูกใช้โดย:** `app/router/routes.tsx`

### `frontend/src/pages/electrical-system/index.tsx`

หน้า Electrical System — เรียก CategoryPage พร้อมบอกว่าเป็นหมวดระบบไฟฟ้า

- **ใช้:** `pages/category/CategoryPage.tsx`
- **ถูกใช้โดย:** `app/router/routes.tsx`

### `frontend/src/pages/equipment/EquipmentDetail.tsx`

หน้ารายละเอียดอุปกรณ์ (ข้อมูล เอกสาร แผนตรวจ ประวัติ) — ยังเป็นโครงว่าง

### `frontend/src/pages/equipment/EquipmentForm.tsx`

ฟอร์มเพิ่ม/แก้อุปกรณ์ — ยังเป็นโครงว่าง

### `frontend/src/pages/equipment/index.tsx`

หน้าทะเบียนอุปกรณ์ทั้งหมด — ยังเป็นโครงว่าง

- **ถูกใช้โดย:** `app/router/routes.tsx`

### `frontend/src/pages/home/UpcomingList.tsx`

ตารางงานที่กำลังจะถึงในหน้า Home (วันที่ อุปกรณ์ หมวด สถานะ) กดแถวเพื่อเปิดรายละเอียด

- **ใช้:** `components/ui/ListTable.tsx`, `components/ui/StatusBadge.tsx`, `types/notification.ts`, `utils/date.ts`, `utils/labels.ts`
- **ถูกใช้โดย:** `pages/home/index.tsx`

### `frontend/src/pages/home/index.tsx`

หน้าแรก (Home): รูปอาคาร ปุ่มเปิดปฏิทินรวม และตารางงานตรวจที่กำลังจะถึง

- **ใช้:** `api/inspections.api.ts`, `api/query-keys.ts`, `components/calendar/CalendarModal.tsx`, `components/ui/Button.tsx`, `config/routes.ts`, `pages/home/UpcomingList.tsx`
- **ถูกใช้โดย:** `app/router/routes.tsx`

### `frontend/src/pages/inspection-templates/TemplateEditor.tsx`

หน้าแก้หัวข้อใน Checklist — ยังเป็นโครงว่าง

### `frontend/src/pages/inspection-templates/index.tsx`

หน้าแม่แบบ Checklist — ยังเป็นโครงว่าง

- **ถูกใช้โดย:** `app/router/routes.tsx`

### `frontend/src/pages/inspections/InspectionRun.tsx`

หน้าบันทึกผลตรวจ (ติ๊กผ่าน/ไม่ผ่าน แนบรูป แล้วส่งให้ Admin อนุมัติ) — ยังเป็นโครงว่าง

### `frontend/src/pages/inspections/index.tsx`

หน้ารอบตรวจทั้งหมด / งานที่ได้รับมอบหมาย — ยังเป็นโครงว่าง

- **ถูกใช้โดย:** `app/router/routes.tsx`

### `frontend/src/pages/login/index.tsx`

หน้าเข้าสู่ระบบ: กรอก Username / Password แล้วส่งให้ระบบตรวจ (ผ่าน useAuth → auth.api)

- **ใช้:** `components/ui/Button.tsx`, `config/routes.ts`, `hooks/useAuth.ts`, `hooks/useToast.ts`, `utils/labels.ts`
- **ถูกใช้โดย:** `app/router/routes.tsx`

### `frontend/src/pages/maintenance-plans/PlanForm.tsx`

ฟอร์มแผนบำรุงรักษา (อุปกรณ์ แม่แบบ รอบตรวจ ผู้รับผิดชอบ) — ยังเป็นโครงว่าง

### `frontend/src/pages/maintenance-plans/index.tsx`

หน้าแผนบำรุงรักษา — ยังเป็นโครงว่าง

- **ถูกใช้โดย:** `app/router/routes.tsx`

### `frontend/src/pages/manage-admin/index.tsx`

หน้าจัดการบัญชีกลุ่ม Admin (Super Admin + Admin) — เรียก ManageAccountsPage

- **ใช้:** `pages/manage/ManageAccountsPage.tsx`
- **ถูกใช้โดย:** `app/router/routes.tsx`

### `frontend/src/pages/manage-tech/index.tsx`

หน้าจัดการบัญชีช่าง (Technician) — เรียก ManageAccountsPage

- **ใช้:** `pages/manage/ManageAccountsPage.tsx`
- **ถูกใช้โดย:** `app/router/routes.tsx`

### `frontend/src/pages/manage-user/index.tsx`

หน้าจัดการบัญชีผู้ใช้ทั่วไป (Viewer) — เรียก ManageAccountsPage

- **ใช้:** `pages/manage/ManageAccountsPage.tsx`
- **ถูกใช้โดย:** `app/router/routes.tsx`

### `frontend/src/pages/manage/AccountForm.tsx`

ฟอร์มเพิ่มบัญชีใหม่: ชื่อ รหัสพนักงาน ตำแหน่ง บริษัท Username Password (และบทบาทสำหรับกลุ่ม Admin)

- **ใช้:** `api/users.api.ts`, `components/detail/SlidePanel.tsx`, `components/ui/Button.tsx`, `constants/manage.ts`, `hooks/useToast.ts`, `types/user.ts`
- **ถูกใช้โดย:** `pages/manage/ManageAccountsPage.tsx`

### `frontend/src/pages/manage/ManageAccountsPage.tsx`

หน้าจัดการบัญชี (ใช้ร่วมกันทั้งกลุ่มช่าง / ผู้ใช้ทั่วไป / Admin): ตารางรายชื่อ ปุ่มเพิ่ม และเปิดแผงจัดการ

- **ใช้:** `api/query-keys.ts`, `api/users.api.ts`, `components/ui/Button.tsx`, `components/ui/ListTable.tsx`, `constants/manage.ts`, `hooks/useAuth.ts`, `pages/manage/AccountForm.tsx`, `pages/manage/ManagePanel.tsx`, `types/user.ts`, `utils/labels.ts`
- **ถูกใช้โดย:** `pages/manage-admin/index.tsx`, `pages/manage-tech/index.tsx`, `pages/manage-user/index.tsx`

### `frontend/src/pages/manage/ManagePanel.tsx`

แผงจัดการบัญชี 1 คน: แก้ข้อมูล เปลี่ยนบทบาท (Admin ↔ Super Admin) ระงับ/เปิดใช้งาน รีเซ็ตรหัสผ่าน และลบ

- **ใช้:** `api/query-keys.ts`, `api/users.api.ts`, `components/common/EmptyState.tsx`, `components/detail/KvRow.tsx`, `components/detail/SectionHeader.tsx`, `components/detail/SlidePanel.tsx`, `components/ui/Button.tsx`, `components/ui/ConfirmDialog.tsx`, `components/ui/Icon.tsx`, `components/ui/MenuItem.tsx`, `components/ui/Modal.tsx`, `components/ui/PopupMenu.tsx`, `constants/manage.ts`, `hooks/useAuth.ts`, `hooks/useToast.ts`, `types/user.ts`, `utils/labels.ts`
- **ถูกใช้โดย:** `pages/manage/ManageAccountsPage.tsx`

### `frontend/src/pages/my-account/AccountHead.tsx`

หัวของหน้า My Account (ชื่อหน้าและคำอธิบาย)

- **ถูกใช้โดย:** `pages/my-account/ChangePasswordForm.tsx`, `pages/my-account/EditProfileForm.tsx`, `pages/my-account/index.tsx`

### `frontend/src/pages/my-account/ChangePasswordForm.tsx`

ฟอร์มเปลี่ยนรหัสผ่าน (รหัสเดิม / รหัสใหม่ / ยืนยัน)

- **ใช้:** `api/profile.api.ts`, `components/ui/Button.tsx`, `hooks/useToast.ts`, `pages/my-account/AccountHead.tsx`
- **ถูกใช้โดย:** `pages/my-account/index.tsx`

### `frontend/src/pages/my-account/EditProfileForm.tsx`

ฟอร์มแก้ไขข้อมูลส่วนตัวและรูปโปรไฟล์

- **ใช้:** `api/profile.api.ts`, `components/ui/Avatar.tsx`, `components/ui/Button.tsx`, `hooks/useAuth.ts`, `hooks/useToast.ts`, `pages/my-account/AccountHead.tsx`, `utils/file.ts`
- **ถูกใช้โดย:** `pages/my-account/index.tsx`

### `frontend/src/pages/my-account/index.tsx`

หน้า My Account: แสดงข้อมูลตัวเองและบทบาท พร้อมปุ่มแก้ไขโปรไฟล์และเปลี่ยนรหัสผ่าน

- **ใช้:** `components/ui/Avatar.tsx`, `components/ui/Button.tsx`, `config/routes.ts`, `hooks/useAuth.ts`, `pages/my-account/AccountHead.tsx`, `pages/my-account/ChangePasswordForm.tsx`, `pages/my-account/EditProfileForm.tsx`, `utils/labels.ts`
- **ถูกใช้โดย:** `app/router/routes.tsx`

### `frontend/src/pages/my-request/AddRequestForm.tsx`

ฟอร์มแจ้ง Request ใหม่: วันที่ อุปกรณ์ บริการ ตำแหน่ง รายละเอียด

- **ใช้:** `api/equipment.api.ts`, `api/inspections.api.ts`, `api/query-keys.ts`, `components/detail/SlidePanel.tsx`, `components/ui/Button.tsx`, `components/ui/Icon.tsx`, `components/ui/MenuItem.tsx`, `components/ui/PopupMenu.tsx`, `constants/categories.ts`, `hooks/useToast.ts`, `types/device.ts`, `utils/date.ts`, `utils/labels.ts`
- **ถูกใช้โดย:** `pages/my-request/index.tsx`

### `frontend/src/pages/my-request/index.tsx`

หน้า My Request: รายการงานที่ผู้ใช้คนนี้แจ้งไว้ ปุ่มเพิ่ม Request และเปิดดูรายละเอียด

- **ใช้:** `api/inspections.api.ts`, `api/query-keys.ts`, `components/detail/DetailPanel.tsx`, `components/ui/Button.tsx`, `components/ui/ListTable.tsx`, `pages/my-request/AddRequestForm.tsx`, `utils/labels.ts`
- **ถูกใช้โดย:** `app/router/routes.tsx`

### `frontend/src/pages/notifications/index.tsx`

หน้ารวมแจ้งเตือนทั้งหมด — ยังเป็นโครงว่าง (ตอนนี้ดูผ่านกระดิ่งด้านบน)

- **ถูกใช้โดย:** `app/router/routes.tsx`

### `frontend/src/pages/reports/index.tsx`

หน้ารายงานและ Export เป็นไฟล์ — ยังเป็นโครงว่าง

- **ถูกใช้โดย:** `app/router/routes.tsx`

### `frontend/src/pages/settings/RolesPermissions.tsx`

หน้ากำหนดบทบาทและสิทธิ์ — ยังเป็นโครงว่าง

### `frontend/src/pages/settings/index.tsx`

หน้าค่าตั้งระบบ — ยังเป็นโครงว่าง

- **ถูกใช้โดย:** `app/router/routes.tsx`

### `frontend/src/pages/ups/index.tsx`

หน้า UPS — เรียก CategoryPage พร้อมบอกว่าเป็นหมวด UPS

- **ใช้:** `pages/category/CategoryPage.tsx`
- **ถูกใช้โดย:** `app/router/routes.tsx`

### `frontend/src/pages/work-orders/WorkOrderDetail.tsx`

หน้ารายละเอียดงานซ่อม (เปลี่ยนสถานะ มอบหมาย ขอปิดงาน) — ยังเป็นโครงว่าง

### `frontend/src/pages/work-orders/index.tsx`

หน้ารายการงานซ่อม (Work Order) — ยังเป็นโครงว่าง

- **ถูกใช้โดย:** `app/router/routes.tsx`

## `frontend/src/schemas/`

### `frontend/src/schemas/building.schema.ts`

โครงกฎตรวจฟอร์มอาคาร — ไม่ได้ใช้แล้ว เพราะระบบไม่มีข้อมูลอาคาร (ตำแหน่งเป็นข้อความ) ลบได้

### `frontend/src/schemas/equipment.schema.ts`

โครงกฎตรวจความถูกต้องของฟอร์มอุปกรณ์ (เช่น ช่องไหนบังคับกรอก) — ยังเป็นโครงว่าง

### `frontend/src/schemas/inspection-result.schema.ts`

โครงกฎตรวจความถูกต้องของฟอร์มบันทึกผลตรวจ — ยังเป็นโครงว่าง

### `frontend/src/schemas/maintenance-plan.schema.ts`

โครงกฎตรวจความถูกต้องของฟอร์มแผนบำรุงรักษา — ยังเป็นโครงว่าง

### `frontend/src/schemas/work-order.schema.ts`

โครงกฎตรวจความถูกต้องของฟอร์มงานซ่อม — ยังเป็นโครงว่าง

## `frontend/src/styles/`

### `frontend/src/styles/variables.css`

ค่าสีและขนาดหลักที่ใช้ทั้งเว็บ (เช่น สีม่วงของแถบด้านบน ความกว้างเมนูซ้าย) แก้ที่นี่ที่เดียวแล้วทุกหน้าเปลี่ยนตาม

- **ถูกใช้โดย:** `main.tsx`

## `frontend/src/types/`

### `frontend/src/types/api.ts`

นิยามรูปแบบคำตอบกลางจาก backend เช่น รายการแบบแบ่งหน้า และรูปแบบ error

### `frontend/src/types/attachment.ts`

นิยามข้อมูลไฟล์แนบ (ชื่อ ชนิด ขนาด ที่อยู่สำหรับเปิดดู)

- **ถูกใช้โดย:** `api/attachments.api.ts`, `components/detail/report/DocCard.tsx`, `components/detail/report/DocList.tsx`, `components/detail/report/ImageCard.tsx`, `components/detail/report/ImageGrid.tsx`, `components/detail/report/ImageViewer.tsx`, `components/detail/sections/ReportSection.tsx`, `mocks/handlers.ts`, `types/record.ts`

### `frontend/src/types/device.ts`

นิยามข้อมูลอุปกรณ์ตาม mockup (ชื่อ หมวด Model S/N ตำแหน่ง) และหัวข้อในแบบฟอร์มตรวจไฟฟ้า

- **ถูกใช้โดย:** `api/equipment.api.ts`, `components/detail/DetailHeader.tsx`, `components/detail/MoreMenu.tsx`, `components/detail/sections/InspectionSection.tsx`, `components/detail/sections/RequestSection.tsx`, `config/routes.ts`, `constants/categories.ts`, `mocks/handlers.ts`, `mocks/seed.ts`, `pages/category/CategoryPage.tsx`, `pages/my-request/AddRequestForm.tsx`, `types/notification.ts`, `types/record.ts`, `utils/labels.ts`

### `frontend/src/types/equipment.ts`

นิยามข้อมูลอุปกรณ์แบบทะเบียนเต็ม (ตาม architecture) และสถานะอุปกรณ์เป็นภาษาไทย (ใช้งาน / ไม่ใช้งาน / อยู่ระหว่างซ่อม / ปลดระวาง)

### `frontend/src/types/inspection.ts`

นิยามข้อมูลรอบตรวจ ผลตรวจ (ผ่าน/ไม่ผ่าน) สถานะการอนุมัติ และคำขอเลื่อน/ข้ามรอบ — ค่าที่แสดงบนจอเป็นภาษาไทย

### `frontend/src/types/maintenance-plan.ts`

นิยามข้อมูลแผนบำรุงรักษาและชนิดรอบตรวจ (ทุก N วัน / รายสัปดาห์ / รายเดือน / รายปี)

### `frontend/src/types/notification.ts`

นิยามข้อมูลแจ้งเตือน 1 รายการในกระดิ่ง (วันที่ อีกกี่วัน อุปกรณ์ สถานะ)

- **ใช้:** `types/device.ts`, `types/record.ts`
- **ถูกใช้โดย:** `api/inspections.api.ts`, `api/notifications.api.ts`, `components/layout/NotificationBell.tsx`, `mocks/handlers.ts`, `pages/home/UpcomingList.tsx`

### `frontend/src/types/record.ts`

นิยามข้อมูล Request / งานตรวจ 1 รายการ (วันที่ สถานะ บริการ รายละเอียด ลายเซ็น รูป ไฟล์) และสถานะงานเป็นภาษาไทย

- **ใช้:** `types/attachment.ts`, `types/device.ts`
- **ถูกใช้โดย:** `api/inspections.api.ts`, `components/calendar/CalendarModal.tsx`, `components/calendar/DayPopup.tsx`, `components/detail/DetailHeader.tsx`, `components/detail/DetailPanel.tsx`, `components/detail/MoreMenu.tsx`, `components/detail/sections/PersonSection.tsx`, `components/detail/sections/ReportSection.tsx`, `components/detail/sections/RequestSection.tsx`, `components/ui/StatusBadge.tsx`, `constants/status.ts`, `mocks/handlers.ts`, `mocks/seed.ts`, `types/notification.ts`

### `frontend/src/types/user.ts`

นิยามข้อมูลบัญชีผู้ใช้ (ชื่อ, username, บทบาท ฯลฯ) และบทบาท 4 แบบ: SUPER_ADMIN / ADMIN / TECHNICIAN / VIEWER

- **ถูกใช้โดย:** `api/auth.api.ts`, `api/profile.api.ts`, `api/users.api.ts`, `constants/manage.ts`, `context/AuthContext.tsx`, `context/auth-context.ts`, `hooks/usePermission.ts`, `mocks/handlers.ts`, `mocks/seed.ts`, `pages/manage/AccountForm.tsx`, `pages/manage/ManageAccountsPage.tsx`, `pages/manage/ManagePanel.tsx`, `utils/labels.ts`

### `frontend/src/types/work-order.ts`

นิยามข้อมูลงานซ่อม (Work Order) สถานะและความเร่งด่วนเป็นภาษาไทย

## `frontend/src/utils/`

### `frontend/src/utils/date.ts`

ตัวช่วยเรื่องวันที่: จัดรูปแบบวันที่ให้อ่านง่าย (เช่น 24-11-2026) และคำนวณจำนวนวันจากวันนี้

- **ถูกใช้โดย:** `components/calendar/CalendarModal.tsx`, `components/calendar/DayPopup.tsx`, `components/detail/DetailHeader.tsx`, `components/detail/DetailPanel.tsx`, `components/detail/DuplicateDialog.tsx`, `components/detail/MoreMenu.tsx`, `components/detail/sections/PersonSection.tsx`, `components/layout/NotificationBell.tsx`, `mocks/handlers.ts`, `mocks/seed.ts`, `pages/home/UpcomingList.tsx`, `pages/my-request/AddRequestForm.tsx`

### `frontend/src/utils/file.ts`

ตัวช่วยเรื่องไฟล์: แสดงขนาดไฟล์ (KB / MB) ดาวน์โหลดไฟล์ และย่อรูปก่อนอัปโหลด

- **ถูกใช้โดย:** `components/detail/MoreMenu.tsx`, `components/detail/report/DocCard.tsx`, `components/detail/report/ImageCard.tsx`, `components/detail/sections/ReportSection.tsx`, `mocks/handlers.ts`, `pages/my-account/EditProfileForm.tsx`

### `frontend/src/utils/labels.ts`

ตัวช่วยสร้างข้อความแสดงผล: ชื่อหมวด ชื่ออุปกรณ์ ชื่อ-นามสกุล และคำอธิบายบทบาท

- **ใช้:** `constants/categories.ts`, `types/device.ts`, `types/user.ts`
- **ถูกใช้โดย:** `components/calendar/DayPopup.tsx`, `components/detail/DetailPanel.tsx`, `components/detail/MoreMenu.tsx`, `components/layout/AppLayout.tsx`, `components/layout/NotificationBell.tsx`, `components/layout/ProfileMenu.tsx`, `pages/home/UpcomingList.tsx`, `pages/login/index.tsx`, `pages/manage/ManageAccountsPage.tsx`, `pages/manage/ManagePanel.tsx`, `pages/my-account/index.tsx`, `pages/my-request/AddRequestForm.tsx`, `pages/my-request/index.tsx`

### `frontend/src/utils/timezone.ts`

แปลงเวลาจากฐานข้อมูล (เก็บเป็นเวลาสากล UTC) เป็นเวลาไทยก่อนแสดงผล

### `frontend/src/utils/zip.ts`

ตัวสร้างไฟล์ .zip ในเบราว์เซอร์ ใช้กับปุ่ม 'ดาวน์โหลดทั้งหมด' ของรูปและเอกสาร

- **ถูกใช้โดย:** `components/detail/sections/ReportSection.tsx`

## `frontend/vite.config.ts/`

### `frontend/vite.config.ts`

ตั้งค่า Vite (เครื่องมือที่รันหน้าเว็บตอนพัฒนาและแปลงโค้ดเป็นไฟล์พร้อมใช้งาน) เช่น ให้คำขอที่ขึ้นต้นด้วย /api ส่งต่อไปที่ backend พอร์ต 3000

## `infrastructure/database/backup/`

### `infrastructure/database/backup/backup.sh`

สคริปต์สำรองฐานข้อมูล (ตั้งให้รันทุกวัน ตามเป้า RPO 24 ชม.)

### `infrastructure/database/backup/restore.sh`

สคริปต์กู้ฐานข้อมูลจากไฟล์สำรอง

## `infrastructure/database/init/`

### `infrastructure/database/init/01-extensions.sql`

คำสั่ง SQL ที่รันครั้งแรกตอนสร้างฐานข้อมูล (เปิดส่วนเสริมของ PostgreSQL)

## `infrastructure/docker/`

### `infrastructure/docker/.env.example`

ตัวอย่างค่าตั้งของ Docker Compose (ชื่อ/รหัสผ่านฐานข้อมูล) — คัดลอกเป็น .env แล้วใส่รหัสผ่าน

### `infrastructure/docker/api.Dockerfile`

สูตรสร้างกล่อง (container) สำหรับรัน API บนเครื่องจริง

### `infrastructure/docker/docker-compose.yml`

สั่งเปิดโปรแกรมพื้นฐานที่ระบบต้องใช้ตอนพัฒนาด้วยคำสั่งเดียว: ฐานข้อมูล PostgreSQL และ Redis (ที่พักคิวงาน)

### `infrastructure/docker/web.Dockerfile`

สูตรสร้างกล่อง (container) สำหรับเสิร์ฟหน้าเว็บบนเครื่องจริง

### `infrastructure/docker/worker.Dockerfile`

สูตรสร้างกล่อง (container) สำหรับรัน Worker บนเครื่องจริง

## `infrastructure/monitoring/alertmanager/`

### `infrastructure/monitoring/alertmanager/alertmanager.yml`

ตั้งค่าว่าจะส่งการแจ้งเตือนของระบบไปหาผู้ดูแลทางไหน

## `infrastructure/monitoring/grafana/`

### `infrastructure/monitoring/grafana/provisioning/datasources/datasources.yml`

บอก Grafana (หน้าจอกราฟสำหรับผู้ดูแล) ว่าดึงข้อมูลจาก Prometheus และ Loki

## `infrastructure/monitoring/loki/`

### `infrastructure/monitoring/loki/loki-config.yml`

ตั้งค่า Loki (เก็บ log ของทุกโปรแกรมไว้ค้นหา)

## `infrastructure/monitoring/prometheus/`

### `infrastructure/monitoring/prometheus/alerts.yml`

กฎแจ้งเตือนผู้ดูแลเมื่อระบบผิดปกติ (เช่น API ล่ม)

### `infrastructure/monitoring/prometheus/prometheus.yml`

ตั้งค่า Prometheus (เก็บตัวเลขสุขภาพของระบบ เช่น ความเร็ว จำนวน error)

## `infrastructure/nginx/`

### `infrastructure/nginx/nginx.conf`

ตั้งค่า Nginx (ตัวรับคำขอหน้าบ้าน) บนเครื่องจริง

## `infrastructure/nginx/conf.d/`

### `infrastructure/nginx/conf.d/bms.conf`

เส้นทางของ BMS ใน Nginx: ส่ง /api ไปที่ backend และส่วนอื่นไปที่หน้าเว็บ — ยังเป็น TODO

## `infrastructure/scripts/`

### `infrastructure/scripts/dev-down.sh`

สคริปต์ปิดฐานข้อมูลและ Redis ที่เปิดด้วย dev-up.sh

### `infrastructure/scripts/dev-up.sh`

สคริปต์เปิดฐานข้อมูลและ Redis สำหรับพัฒนา (เรียก docker compose ให้)
