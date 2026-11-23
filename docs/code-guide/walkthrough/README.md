# อธิบายโค้ดทีละบรรทัด — หน้ารวม

> สร้างโดย `node scripts/walkthrough.mjs` จากโน้ตใน `docs/code-guide/walkthrough-notes/` — อ่านภาพรวมก่อนที่ [../README.md](../README.md)

## `backend/`

- [`.env.example`](backend/.env.example.md) — ตัวอย่างค่าตั้งของ backend — คัดลอกเป็น .env แล้วใส่ค่าจริง (ไฟล์ .env ห้าม commit เพราะมีรหัสผ่าน)
- [`prisma.config.ts`](backend/prisma.config.ts.md) — ค่าตั้งของ Prisma (เครื่องมือคุยกับฐานข้อมูล): schema อยู่ไหน ไฟล์ migration อยู่ไหน ใช้คำสั่งอะไรใส่ข้อมูลตั้งต้น และต่
- [`vitest.config.e2e.ts`](backend/vitest.config.e2e.ts.md) — ค่าตั้งของ Vitest สำหรับเทสต์ครบวงจร (e2e)
- [`vitest.config.ts`](backend/vitest.config.ts.md) — ค่าตั้งของ Vitest (เครื่องมือรันเทสต์) สำหรับเทสต์ทีละส่วน

## `backend/prisma/`

- [`schema.prisma`](backend/prisma/schema.prisma.md) — พิมพ์เขียวของฐานข้อมูล — เมื่อเขียนเสร็จ Prisma จะใช้ไฟล์นี้สร้างตารางใน PostgreSQL ให้อัตโนมัติ
- [`seed.ts`](backend/prisma/seed.ts.md) — สคริปต์ใส่ข้อมูลตั้งต้นลงฐานข้อมูล (บทบาท สิทธิ์ ข้อมูลอ้างอิง ข้อมูลตัวอย่าง) — ยังไม่ได้ทำ (รันด้วย npm run prisma:see

## `backend/src/`

- [`app.controller.spec.ts`](backend/src/app.controller.spec.ts.md) — เทสต์อัตโนมัติของ AppController (จากแม่แบบ) — ตรวจว่าหน้าแรกตอบ "Hello World!" (รันด้วย npm test)
- [`app.controller.ts`](backend/src/app.controller.ts.md) — ตัวรับคำขอที่หน้าแรกของ API (GET /api/v1) — มาจากแม่แบบตอนสร้างโปรเจกต์ ตอบ "Hello World!" ใช้ทดสอบว่าเซิร์ฟเวอร์เปิดอยู
- [`app.module.ts`](backend/src/app.module.ts.md) — ทะเบียนกลางของ backend — ลงชื่อทุกโมดูลให้ NestJS รู้จัก ถ้าโมดูลไม่อยู่ในรายการนี้ API ของโมดูลนั้นจะเรียกไม่ได้
- [`app.service.ts`](backend/src/app.service.ts.md) — service ของหน้าแรก API — คืนข้อความ "Hello World!" (จากแม่แบบ)
- [`main.ts`](backend/src/main.ts.md) — จุดเริ่มต้นของ API — สั่ง npm run dev:api แล้วไฟล์นี้ทำงานก่อน: สร้างแอป NestJS แล้วเปิดรอคำขอที่พอร์ต 3000
- [`worker.ts`](backend/src/worker.ts.md) — จุดเริ่มต้นของ Worker (โปรแกรมทำงานเบื้องหลัง แยกจาก API) — สั่ง npm run dev:worker

## `backend/src/common/constants/`

- [`permissions.ts`](backend/src/common/constants/permissions.ts.md) — รายชื่อสิทธิ์ทั้งหมดในระบบ — ยังว่าง (รอกำหนดตารางสิทธิ์จริงกับองค์กร)
- [`queues.ts`](backend/src/common/constants/queues.ts.md) — ชื่อคิวงานเบื้องหลัง (BullMQ บน Redis) — API ส่งงานเข้าคิว Worker หยิบไปทำ

## `backend/src/common/decorators/`

- [`audit.decorator.ts`](backend/src/common/decorators/audit.decorator.ts.md) — ป้าย @Audit(การกระทำ, ชนิดข้อมูล) ติดเหนือ endpoint ที่ต้องบันทึกลง audit log (ใครทำอะไรเมื่อไร)
- [`current-user.decorator.ts`](backend/src/common/decorators/current-user.decorator.ts.md) — ป้าย @CurrentUser() ใส่ในพารามิเตอร์ของ controller เพื่อหยิบ "ผู้ใช้ที่ส่งคำขอนี้" — ยังไม่ได้ทำ
- [`permissions.decorator.ts`](backend/src/common/decorators/permissions.decorator.ts.md) — ป้าย @RequirePermissions(...) บอกว่า endpoint ต้องมีสิทธิ์อะไร — permissions.guard จะอ่านป้ายนี้
- [`public.decorator.ts`](backend/src/common/decorators/public.decorator.ts.md) — ป้าย @Public() ติดเหนือ endpoint ที่ไม่ต้องล็อกอิน (เช่น หน้า login, ตรวจสุขภาพระบบ)
- [`roles.decorator.ts`](backend/src/common/decorators/roles.decorator.ts.md) — ป้าย @Roles(...) ติดเหนือ endpoint เพื่อบอกว่าบทบาทไหนเข้าได้ — roles.guard จะอ่านป้ายนี้

## `backend/src/common/dto/`

- [`error-response.dto.ts`](backend/src/common/dto/error-response.dto.ts.md) — รูปแบบข้อผิดพลาดกลางที่ backend ตอบหน้าเว็บ (ตรงกับ types/api.ts ฝั่งหน้าเว็บ)
- [`pagination.dto.ts`](backend/src/common/dto/pagination.dto.ts.md) — แบบฟอร์มการขอรายการแบบแบ่งหน้า และรูปแบบคำตอบ (ตรงกับ types/api.ts ฝั่งหน้าเว็บ)

## `backend/src/common/enums/`

- [`approval.enum.ts`](backend/src/common/enums/approval.enum.ts.md) — สถานะการอนุมัติ และชนิดคำขอเปลี่ยนกำหนด
- [`device-category.enum.ts`](backend/src/common/enums/device-category.enum.ts.md) — หมวดอุปกรณ์ และชนิดแบบฟอร์มตรวจ (ตรงกับหน้าเว็บ)
- [`equipment-status.enum.ts`](backend/src/common/enums/equipment-status.enum.ts.md) — สถานะอุปกรณ์
- [`occurrence-status.enum.ts`](backend/src/common/enums/occurrence-status.enum.ts.md) — สถานะของรอบตรวจ (ค่าภาษาอังกฤษที่เก็บในฐานข้อมูล หน้าเว็บแสดงเป็นภาษาไทย)
- [`record-status.enum.ts`](backend/src/common/enums/record-status.enum.ts.md) — สถานะของ Request ตาม mockup (ค่ายังเป็นภาษาอังกฤษแบบเดิม — หน้าเว็บใช้ภาษาไทยแล้ว ต้องจับคู่ตอนต่อ backend จริง)
- [`recurrence.enum.ts`](backend/src/common/enums/recurrence.enum.ts.md) — ชนิดรอบตรวจ — ผู้สร้างเลือกเองต่อแผน และรอบถัดไปนับจากวันที่กำหนดไว้เสมอ
- [`role.enum.ts`](backend/src/common/enums/role.enum.ts.md) — รายชื่อบทบาทผู้ใช้ 4 แบบ (ตรงกับหน้าเว็บ)
- [`work-order-status.enum.ts`](backend/src/common/enums/work-order-status.enum.ts.md) — สถานะและความเร่งด่วนของงานซ่อม

## `backend/src/common/filters/`

- [`http-exception.filter.ts`](backend/src/common/filters/http-exception.filter.ts.md) — ด่านจับข้อผิดพลาดกลาง — แปลง error ทุกชนิดเป็นรูปแบบเดียวกันก่อนตอบหน้าเว็บ และไม่เปิดเผยรายละเอียดภายใน — ยังไม่ได้ทำ (
- [`prisma-exception.filter.ts`](backend/src/common/filters/prisma-exception.filter.ts.md) — ด่านจับข้อผิดพลาดจากฐานข้อมูล (เช่น ข้อมูลซ้ำ / อ้างอิงไม่เจอ) แปลงเป็นข้อความ HTTP ที่เหมาะสม — ยังไม่ได้ทำ

## `backend/src/common/guards/`

- [`auth.guard.ts`](backend/src/common/guards/auth.guard.ts.md) — ยามตรวจการล็อกอิน: token ถูกต้องไหม บัญชียังใช้งานได้ไหม — ยังไม่ได้ทำ (ตอนนี้ปล่อยผ่านทุกคำขอ)
- [`data-scope.guard.ts`](backend/src/common/guards/data-scope.guard.ts.md) — ยามตรวจขอบเขตข้อมูล: กันไม่ให้ดู/แก้ข้อมูลที่ไม่ใช่ของตัวเองด้วยการเดารหัส (IDOR) — ยังไม่ได้ทำ (ปล่อยผ่าน)
- [`permissions.guard.ts`](backend/src/common/guards/permissions.guard.ts.md) — ยามตรวจสิทธิ์ตามป้าย @RequirePermissions() — ยังไม่ได้ทำ (ปล่อยผ่านทุกคำขอ)
- [`roles.guard.ts`](backend/src/common/guards/roles.guard.ts.md) — ยามตรวจบทบาทตามป้าย @Roles() — ยังไม่ได้ทำ (ปล่อยผ่านทุกคำขอ)

## `backend/src/common/interceptors/`

- [`audit-log.interceptor.ts`](backend/src/common/interceptors/audit-log.interceptor.ts.md) — ด่านดักผ่านที่จะบันทึก audit log อัตโนมัติเมื่อมีการเปลี่ยนข้อมูล — ยังไม่ได้ทำ (ปล่อยผ่าน)
- [`logging.interceptor.ts`](backend/src/common/interceptors/logging.interceptor.ts.md) — ด่านดักผ่านที่จะเขียน log คำขอ/คำตอบ และเวลาที่ใช้ — ยังไม่ได้ทำ (ปล่อยผ่าน)
- [`request-id.interceptor.ts`](backend/src/common/interceptors/request-id.interceptor.ts.md) — ด่านดักผ่านที่จะติดเลขประจำคำขอ (ใช้ตามรอยปัญหาใน log) — ยังไม่ได้ทำ (ปล่อยผ่าน)
- [`transform-response.interceptor.ts`](backend/src/common/interceptors/transform-response.interceptor.ts.md) — ด่านดักผ่านที่จะห่อคำตอบทุกครั้งให้อยู่ในรูปแบบเดียวกัน { data, meta } — ยังไม่ได้ทำ (ปล่อยผ่าน)

## `backend/src/common/permissions/`

- [`permissions.ts`](backend/src/common/permissions/permissions.ts.md) — ตารางสิทธิ์ตามบทบาทฝั่ง backend (คู่กับ hooks/usePermission.ts ฝั่งหน้าเว็บ) — ฝั่งนี้คือตัวตัดสินจริง ยังไม่ได้ทำ

## `backend/src/common/pipes/`

- [`file-validation.pipe.ts`](backend/src/common/pipes/file-validation.pipe.ts.md) — ด่านตรวจไฟล์อัปโหลด: ขนาด นามสกุล ชนิด และลายเซ็นไฟล์ — ยังไม่ได้ทำ (ปล่อยผ่าน)
- [`pagination.pipe.ts`](backend/src/common/pipes/pagination.pipe.ts.md) — ด่านแปลงค่าแบ่งหน้า (หน้าที่ / จำนวนต่อหน้า / การเรียง) ให้เป็นค่ามาตรฐาน — ยังไม่ได้ทำ (ปล่อยผ่าน)
- [`parse-date-range.pipe.ts`](backend/src/common/pipes/parse-date-range.pipe.ts.md) — ด่านแปลงช่วงวันที่ (from / to) เป็นเวลาสากล UTC — ยังไม่ได้ทำ (ปล่อยผ่าน)

## `backend/src/common/utils/`

- [`date.util.ts`](backend/src/common/utils/date.util.ts.md) — ตัวช่วยเรื่องวันที่ฝั่ง backend (คู่กับ utils/date.ts ฝั่งหน้าเว็บ) — ยังไม่ได้ทำ
- [`password.util.ts`](backend/src/common/utils/password.util.ts.md) — ตัวช่วยเรื่องรหัสผ่าน (ทำงานได้แล้ว): แปลงรหัสผ่านเป็น hash ด้วย bcrypt ก่อนเก็บ และตรวจรหัสตอนล็อกอิน

## `backend/src/common/validators/`

- [`file-type.validator.ts`](backend/src/common/validators/file-type.validator.ts.md) — ตัวตรวจชนิดไฟล์ที่อนุญาต — ยังไม่ได้ทำ
- [`status-transition.validator.ts`](backend/src/common/validators/status-transition.validator.ts.md) — ตัวตรวจการเปลี่ยนสถานะให้ถูกลำดับ (เช่น ห้ามปิดงานโดยไม่ผ่านการอนุมัติ) — ยังไม่ได้ทำ

## `backend/src/config/`

- [`app.config.ts`](backend/src/config/app.config.ts.md) — อ่านค่าตั้งทั่วไปของ API จาก .env มาเก็บในตัวแปร appConfig (ถ้าไม่ได้ตั้ง ใช้ค่าเริ่มต้นหลัง ??)
- [`index.ts`](backend/src/config/index.ts.md) — รวมค่าตั้งทุกหมวดไว้ที่เดียว ให้ไฟล์อื่น import จากที่นี่ได้
- [`redis.config.ts`](backend/src/config/redis.config.ts.md) — ค่าตั้งการเชื่อม Redis (ที่พักคิวงานของ Worker)
- [`storage.config.ts`](backend/src/config/storage.config.ts.md) — ค่าตั้งที่เก็บไฟล์แนบ — เลือกแบบ nfs (โฟลเดอร์บนเครื่อง/NAS) หรือ s3 (ที่เก็บแบบ S3 เช่น Cloudflare R2 ที่ยังรออนุมัติ)

## `backend/src/database/`

- [`database.module.ts`](backend/src/database/database.module.ts.md) — โมดูลฐานข้อมูล — ทำให้ทุกโมดูลหยิบ PrismaService (ตัวเชื่อมฐานข้อมูล) ไปใช้ได้
- [`prisma.service.ts`](backend/src/database/prisma.service.ts.md) — ตัวเชื่อมฐานข้อมูล PostgreSQL กลาง — ทุก repository จะอ่าน/เขียนฐานข้อมูลผ่านตัวนี้ ยังไม่ได้ทำ (ต้องสร้าง schema ก่อน)

## `backend/src/integrations/file-storage/`

- [`file-storage.interface.ts`](backend/src/integrations/file-storage/file-storage.interface.ts.md) — ข้อตกลงกลางของที่เก็บไฟล์ — ทุกแบบ (NFS / S3 / R2) ต้องมีคำสั่งเหมือนกัน ส่วนอื่นของระบบจึงไม่ต้องรู้ว่าไฟล์ไปอยู่ที่ไหน
- [`file-storage.module.ts`](backend/src/integrations/file-storage/file-storage.module.ts.md) — โมดูลที่เก็บไฟล์ — ตอนนี้สร้างทั้งแบบ NFS และ S3 ไว้ ยังไม่ได้เลือกตามค่าตั้ง (TODO)
- [`nfs-storage.service.ts`](backend/src/integrations/file-storage/nfs-storage.service.ts.md) — ที่เก็บไฟล์แบบโฟลเดอร์ (บนเครื่องหรือ NAS) — ยังไม่ได้ทำ
- [`s3-storage.service.ts`](backend/src/integrations/file-storage/s3-storage.service.ts.md) — ที่เก็บไฟล์แบบ S3 (ใช้กับ Cloudflare R2 ได้ — ยังรออนุมัติ) — ยังไม่ได้ทำ
- [`storage-key.util.ts`](backend/src/integrations/file-storage/storage-key.util.ts.md) — ตัวช่วยสร้างชื่อเก็บไฟล์และลายนิ้วมือไฟล์ — ยังไม่ได้ทำ

## `backend/src/modules/attachments/`

- [`attachments.controller.ts`](backend/src/modules/attachments/attachments.controller.ts.md) — ประตูรับคำขอจากหน้าเว็บของ "ไฟล์แนบ (รูป/เอกสาร)" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แ
- [`attachments.module.ts`](backend/src/modules/attachments/attachments.module.ts.md) — ประกอบร่างโมดูล "ไฟล์แนบ (รูป/เอกสาร)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้า
- [`attachments.repository.ts`](backend/src/modules/attachments/attachments.repository.ts.md) — ตัวติดต่อฐานข้อมูลของ "ไฟล์แนบ (รูป/เอกสาร)" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้ ตอนนี้ทุกฟัง
- [`attachments.service.ts`](backend/src/modules/attachments/attachments.service.ts.md) — ตัวทำงานหลักของ "ไฟล์แนบ (รูป/เอกสาร)" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ท

## `backend/src/modules/attachments/entities/`

- [`attachment.entity.ts`](backend/src/modules/attachments/entities/attachment.entity.ts.md) — รูปร่างข้อมูลของ "ไฟล์แนบ (รูป/เอกสาร)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## `backend/src/modules/audit-logs/`

- [`audit-logs.controller.ts`](backend/src/modules/audit-logs/audit-logs.controller.ts.md) — ประตูรับคำขอจากหน้าเว็บของ "บันทึกการใช้งาน" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่
- [`audit-logs.module.ts`](backend/src/modules/audit-logs/audit-logs.module.ts.md) — ประกอบร่างโมดูล "บันทึกการใช้งาน" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้
- [`audit-logs.repository.ts`](backend/src/modules/audit-logs/audit-logs.repository.ts.md) — ตัวติดต่อฐานข้อมูลของ "บันทึกการใช้งาน" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้ ตอนนี้ทุกฟังก์ชัน
- [`audit-logs.service.ts`](backend/src/modules/audit-logs/audit-logs.service.ts.md) — ตัวทำงานหลักของ "บันทึกการใช้งาน" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟัง

## `backend/src/modules/audit-logs/dto/`

- [`create-audit-logs.dto.ts`](backend/src/modules/audit-logs/dto/create-audit-logs.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "บันทึกการใช้งาน" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร
- [`query-audit-logs.dto.ts`](backend/src/modules/audit-logs/dto/query-audit-logs.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "บันทึกการใช้งาน" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร
- [`update-audit-logs.dto.ts`](backend/src/modules/audit-logs/dto/update-audit-logs.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "บันทึกการใช้งาน" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## `backend/src/modules/audit-logs/entities/`

- [`audit-logs.entity.ts`](backend/src/modules/audit-logs/entities/audit-logs.entity.ts.md) — รูปร่างข้อมูลของ "บันทึกการใช้งาน" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## `backend/src/modules/audit-logs/tests/`

- [`audit-logs.service.spec.ts`](backend/src/modules/audit-logs/tests/audit-logs.service.spec.ts.md) — ไฟล์ทดสอบอัตโนมัติของ "บันทึกการใช้งาน" — ตอนนี้มีแค่รายการหัวข้อที่ต้องทดสอบ (it.todo) ยังไม่มีเทสต์จริง

## `backend/src/modules/auth/`

- [`auth.controller.ts`](backend/src/modules/auth/auth.controller.ts.md) — ประตูรับคำขอจากหน้าเว็บของ "การเข้าสู่ระบบ" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่ง
- [`auth.module.ts`](backend/src/modules/auth/auth.module.ts.md) — ประกอบร่างโมดูล "การเข้าสู่ระบบ" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้ว
- [`auth.service.ts`](backend/src/modules/auth/auth.service.ts.md) — ตัวทำงานหลักของ "การเข้าสู่ระบบ" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก

## `backend/src/modules/auth/dto/`

- [`login.dto.ts`](backend/src/modules/auth/dto/login.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "การเข้าสู่ระบบ" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## `backend/src/modules/dashboard/`

- [`dashboard.controller.ts`](backend/src/modules/dashboard/dashboard.controller.ts.md) — ประตูรับคำขอจากหน้าเว็บของ "หน้าสรุปตัวเลข (Dashboard)" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชัน
- [`dashboard.module.ts`](backend/src/modules/dashboard/dashboard.module.ts.md) — ประกอบร่างโมดูล "หน้าสรุปตัวเลข (Dashboard)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อ
- [`dashboard.service.ts`](backend/src/modules/dashboard/dashboard.service.ts.md) — ตัวทำงานหลักของ "หน้าสรุปตัวเลข (Dashboard)" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ต

## `backend/src/modules/equipment/`

- [`equipment.controller.ts`](backend/src/modules/equipment/equipment.controller.ts.md) — ประตูรับคำขอจากหน้าเว็บของ "อุปกรณ์" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อใ
- [`equipment.module.ts`](backend/src/modules/equipment/equipment.module.ts.md) — ประกอบร่างโมดูล "อุปกรณ์" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงท
- [`equipment.repository.ts`](backend/src/modules/equipment/equipment.repository.ts.md) — ตัวติดต่อฐานข้อมูลของ "อุปกรณ์" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้ ตอนนี้ทุกฟังก์ชันยังเป็น 
- [`equipment.service.ts`](backend/src/modules/equipment/equipment.service.ts.md) — ตัวทำงานหลักของ "อุปกรณ์" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยัง

## `backend/src/modules/equipment-catalog/`

- [`equipment-catalog.controller.ts`](backend/src/modules/equipment-catalog/equipment-catalog.controller.ts.md) — ประตูรับคำขอจากหน้าเว็บของ "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELET
- [`equipment-catalog.module.ts`](backend/src/modules/equipment-catalog/equipment-catalog.module.ts.md) — ประกอบร่างโมดูล "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ se
- [`equipment-catalog.repository.ts`](backend/src/modules/equipment-catalog/equipment-catalog.repository.ts.md) — ตัวติดต่อฐานข้อมูลของ "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ servi
- [`equipment-catalog.service.ts`](backend/src/modules/equipment-catalog/equipment-catalog.service.ts.md) — ตัวทำงานหลักของ "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่า

## `backend/src/modules/equipment-catalog/dto/`

- [`create-equipment-catalog.dto.ts`](backend/src/modules/equipment-catalog/dto/create-equipment-catalog.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะ
- [`query-equipment-catalog.dto.ts`](backend/src/modules/equipment-catalog/dto/query-equipment-catalog.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะ
- [`update-equipment-catalog.dto.ts`](backend/src/modules/equipment-catalog/dto/update-equipment-catalog.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะ

## `backend/src/modules/equipment-catalog/entities/`

- [`equipment-catalog.entity.ts`](backend/src/modules/equipment-catalog/entities/equipment-catalog.entity.ts.md) — รูปร่างข้อมูลของ "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## `backend/src/modules/equipment-catalog/tests/`

- [`equipment-catalog.service.spec.ts`](backend/src/modules/equipment-catalog/tests/equipment-catalog.service.spec.ts.md) — ไฟล์ทดสอบอัตโนมัติของ "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — ตอนนี้มีแค่รายการหัวข้อที่ต้องทดสอบ (it.todo) ยัง

## `backend/src/modules/equipment/data/`

- [`categories.data.ts`](backend/src/modules/equipment/data/categories.data.ts.md) — รายชื่อหมวดอุปกรณ์ตั้งต้น (ยกมาจาก mockup)
- [`equipment.data.ts`](backend/src/modules/equipment/data/equipment.data.ts.md) — รายชื่ออุปกรณ์ตั้งต้น (ยกมาจาก mockup) — ยังเป็น TODO

## `backend/src/modules/equipment/data/forms/`

- [`form-hv.data.ts`](backend/src/modules/equipment/data/forms/form-hv.data.ts.md) — หัวข้อแบบฟอร์มตรวจระบบไฟแรงสูง
- [`form-mdb.data.ts`](backend/src/modules/equipment/data/forms/form-mdb.data.ts.md) — หัวข้อแบบฟอร์มตรวจแผงไฟแรงต่ำ (MDB)
- [`form-trafo.data.ts`](backend/src/modules/equipment/data/forms/form-trafo.data.ts.md) — หัวข้อแบบฟอร์มตรวจหม้อแปลง
- [`index.ts`](backend/src/modules/equipment/data/forms/index.ts.md) — รวมแบบฟอร์มตรวจไฟฟ้าทั้ง 3 แบบไว้ที่เดียว

## `backend/src/modules/equipment/dto/`

- [`update-equipment.dto.ts`](backend/src/modules/equipment/dto/update-equipment.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "อุปกรณ์" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## `backend/src/modules/equipment/entities/`

- [`equipment.entity.ts`](backend/src/modules/equipment/entities/equipment.entity.ts.md) — รูปร่างข้อมูลของ "อุปกรณ์" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร
- [`inspection-form.entity.ts`](backend/src/modules/equipment/entities/inspection-form.entity.ts.md) — รูปร่างข้อมูลหัวข้อในแบบฟอร์มตรวจไฟฟ้า

## `backend/src/modules/health/`

- [`health.controller.ts`](backend/src/modules/health/health.controller.ts.md) — ประตูรับคำขอจากหน้าเว็บของ "การตรวจสุขภาพระบบ" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้ว
- [`health.module.ts`](backend/src/modules/health/health.module.ts.md) — ประกอบร่างโมดูล "การตรวจสุขภาพระบบ" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แ
- [`health.service.ts`](backend/src/modules/health/health.service.ts.md) — ตัวทำงานหลักของ "การตรวจสุขภาพระบบ" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟ

## `backend/src/modules/inspection-occurrences/`

- [`calendar.controller.ts`](backend/src/modules/inspection-occurrences/calendar.controller.ts.md) — ประตูรับคำขอของปฏิทิน (/calendar): งานรายเดือน/รายวัน
- [`calendar.service.ts`](backend/src/modules/inspection-occurrences/calendar.service.ts.md) — ตัวทำงานของปฏิทิน (รวมงานตามวัน) — ยังเป็น TODO
- [`inspection-occurrences.controller.ts`](backend/src/modules/inspection-occurrences/inspection-occurrences.controller.ts.md) — ประตูรับคำขอจากหน้าเว็บของ "รอบตรวจ / Request / ปฏิทิน" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชัน
- [`inspection-occurrences.module.ts`](backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts.md) — ประกอบร่างโมดูล "รอบตรวจ / Request / ปฏิทิน" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อ
- [`inspection-occurrences.repository.ts`](backend/src/modules/inspection-occurrences/inspection-occurrences.repository.ts.md) — ตัวติดต่อฐานข้อมูลของ "รอบตรวจ / Request / ปฏิทิน" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้ ตอนนี้
- [`inspection-occurrences.service.ts`](backend/src/modules/inspection-occurrences/inspection-occurrences.service.ts.md) — ตัวทำงานหลักของ "รอบตรวจ / Request / ปฏิทิน" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ต
- [`my-requests.controller.ts`](backend/src/modules/inspection-occurrences/my-requests.controller.ts.md) — ประตูรับคำขอของ My Request (/my-requests): ดูและแจ้งงานของตัวเอง
- [`records.controller.ts`](backend/src/modules/inspection-occurrences/records.controller.ts.md) — ประตูรับคำขอของ Request (/records): สร้าง ดู แก้ คัดลอก ลบ งานตรวจตาม mockup
- [`records.repository.ts`](backend/src/modules/inspection-occurrences/records.repository.ts.md) — ตัวติดต่อฐานข้อมูลของ Request — ยังเป็น TODO
- [`records.service.ts`](backend/src/modules/inspection-occurrences/records.service.ts.md) — ตัวทำงานของ Request ตาม mockup (สร้าง แก้ คัดลอก เปลี่ยนสถานะ) — ยังเป็น TODO

## `backend/src/modules/inspection-occurrences/dto/`

- [`create-inspection-occurrences.dto.ts`](backend/src/modules/inspection-occurrences/dto/create-inspection-occurrences.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "รอบตรวจ / Request / ปฏิทิน" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร
- [`create-record.dto.ts`](backend/src/modules/inspection-occurrences/dto/create-record.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "รอบตรวจ / Request / ปฏิทิน" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร
- [`query-inspection-occurrences.dto.ts`](backend/src/modules/inspection-occurrences/dto/query-inspection-occurrences.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "รอบตรวจ / Request / ปฏิทิน" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร
- [`record-filter.dto.ts`](backend/src/modules/inspection-occurrences/dto/record-filter.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "รอบตรวจ / Request / ปฏิทิน" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร
- [`update-inspection-occurrences.dto.ts`](backend/src/modules/inspection-occurrences/dto/update-inspection-occurrences.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "รอบตรวจ / Request / ปฏิทิน" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร
- [`update-record.dto.ts`](backend/src/modules/inspection-occurrences/dto/update-record.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "รอบตรวจ / Request / ปฏิทิน" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## `backend/src/modules/inspection-occurrences/entities/`

- [`inspection-occurrences.entity.ts`](backend/src/modules/inspection-occurrences/entities/inspection-occurrences.entity.ts.md) — รูปร่างข้อมูลของ "รอบตรวจ / Request / ปฏิทิน" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร
- [`record.entity.ts`](backend/src/modules/inspection-occurrences/entities/record.entity.ts.md) — รูปร่างข้อมูลของ "รอบตรวจ / Request / ปฏิทิน" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## `backend/src/modules/inspection-occurrences/tests/`

- [`inspection-occurrences.service.spec.ts`](backend/src/modules/inspection-occurrences/tests/inspection-occurrences.service.spec.ts.md) — ไฟล์ทดสอบอัตโนมัติของ "รอบตรวจ / Request / ปฏิทิน" — ตอนนี้มีแค่รายการหัวข้อที่ต้องทดสอบ (it.todo) ยังไม่มีเทสต์จริง

## `backend/src/modules/inspection-templates/`

- [`inspection-templates.controller.ts`](backend/src/modules/inspection-templates/inspection-templates.controller.ts.md) — ประตูรับคำขอจากหน้าเว็บของ "แม่แบบ Checklist" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส
- [`inspection-templates.module.ts`](backend/src/modules/inspection-templates/inspection-templates.module.ts.md) — ประกอบร่างโมดูล "แม่แบบ Checklist" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล
- [`inspection-templates.repository.ts`](backend/src/modules/inspection-templates/inspection-templates.repository.ts.md) — ตัวติดต่อฐานข้อมูลของ "แม่แบบ Checklist" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้ ตอนนี้ทุกฟังก์ชั
- [`inspection-templates.service.ts`](backend/src/modules/inspection-templates/inspection-templates.service.ts.md) — ตัวทำงานหลักของ "แม่แบบ Checklist" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟั

## `backend/src/modules/inspection-templates/dto/`

- [`create-inspection-templates.dto.ts`](backend/src/modules/inspection-templates/dto/create-inspection-templates.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "แม่แบบ Checklist" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร
- [`query-inspection-templates.dto.ts`](backend/src/modules/inspection-templates/dto/query-inspection-templates.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "แม่แบบ Checklist" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร
- [`update-inspection-templates.dto.ts`](backend/src/modules/inspection-templates/dto/update-inspection-templates.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "แม่แบบ Checklist" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## `backend/src/modules/inspection-templates/entities/`

- [`inspection-templates.entity.ts`](backend/src/modules/inspection-templates/entities/inspection-templates.entity.ts.md) — รูปร่างข้อมูลของ "แม่แบบ Checklist" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## `backend/src/modules/inspection-templates/tests/`

- [`inspection-templates.service.spec.ts`](backend/src/modules/inspection-templates/tests/inspection-templates.service.spec.ts.md) — ไฟล์ทดสอบอัตโนมัติของ "แม่แบบ Checklist" — ตอนนี้มีแค่รายการหัวข้อที่ต้องทดสอบ (it.todo) ยังไม่มีเทสต์จริง

## `backend/src/modules/maintenance-plans/`

- [`maintenance-plans.controller.ts`](backend/src/modules/maintenance-plans/maintenance-plans.controller.ts.md) — ประตูรับคำขอจากหน้าเว็บของ "แผนบำรุงรักษา" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งง
- [`maintenance-plans.module.ts`](backend/src/modules/maintenance-plans/maintenance-plans.module.ts.md) — ประกอบร่างโมดูล "แผนบำรุงรักษา" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วน
- [`maintenance-plans.repository.ts`](backend/src/modules/maintenance-plans/maintenance-plans.repository.ts.md) — ตัวติดต่อฐานข้อมูลของ "แผนบำรุงรักษา" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้ ตอนนี้ทุกฟังก์ชันยั
- [`maintenance-plans.service.ts`](backend/src/modules/maintenance-plans/maintenance-plans.service.ts.md) — ตัวทำงานหลักของ "แผนบำรุงรักษา" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์

## `backend/src/modules/maintenance-plans/dto/`

- [`create-maintenance-plans.dto.ts`](backend/src/modules/maintenance-plans/dto/create-maintenance-plans.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "แผนบำรุงรักษา" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร
- [`query-maintenance-plans.dto.ts`](backend/src/modules/maintenance-plans/dto/query-maintenance-plans.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "แผนบำรุงรักษา" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร
- [`update-maintenance-plans.dto.ts`](backend/src/modules/maintenance-plans/dto/update-maintenance-plans.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "แผนบำรุงรักษา" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## `backend/src/modules/maintenance-plans/entities/`

- [`maintenance-plans.entity.ts`](backend/src/modules/maintenance-plans/entities/maintenance-plans.entity.ts.md) — รูปร่างข้อมูลของ "แผนบำรุงรักษา" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## `backend/src/modules/maintenance-plans/tests/`

- [`maintenance-plans.service.spec.ts`](backend/src/modules/maintenance-plans/tests/maintenance-plans.service.spec.ts.md) — ไฟล์ทดสอบอัตโนมัติของ "แผนบำรุงรักษา" — ตอนนี้มีแค่รายการหัวข้อที่ต้องทดสอบ (it.todo) ยังไม่มีเทสต์จริง

## `backend/src/modules/notifications/`

- [`notification-delivery.service.ts`](backend/src/modules/notifications/notification-delivery.service.ts.md) — ตัวส่งแจ้งเตือนเข้ากระดิ่งบนเว็บ และบันทึกว่าส่งแล้ว/อ่านแล้ว
- [`notification-rules.service.ts`](backend/src/modules/notifications/notification-rules.service.ts.md) — กฎการแจ้งเตือน: แจ้งล่วงหน้ากี่วัน แจ้งใครบ้าง
- [`notifications.controller.ts`](backend/src/modules/notifications/notifications.controller.ts.md) — ประตูรับคำขอจากหน้าเว็บของ "การแจ้งเตือน (กระดิ่ง)" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร
- [`notifications.module.ts`](backend/src/modules/notifications/notifications.module.ts.md) — ประกอบร่างโมดูล "การแจ้งเตือน (กระดิ่ง)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ
- [`notifications.repository.ts`](backend/src/modules/notifications/notifications.repository.ts.md) — ตัวติดต่อฐานข้อมูลของ "การแจ้งเตือน (กระดิ่ง)" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้ ตอนนี้ทุกฟ
- [`notifications.service.ts`](backend/src/modules/notifications/notifications.service.ts.md) — ตัวทำงานหลักของ "การแจ้งเตือน (กระดิ่ง)" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี

## `backend/src/modules/notifications/entities/`

- [`notification-log.entity.ts`](backend/src/modules/notifications/entities/notification-log.entity.ts.md) — รูปร่างข้อมูลของ "การแจ้งเตือน (กระดิ่ง)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร
- [`notification.entity.ts`](backend/src/modules/notifications/entities/notification.entity.ts.md) — รูปร่างข้อมูลของ "การแจ้งเตือน (กระดิ่ง)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## `backend/src/modules/outbox/`

- [`outbox.module.ts`](backend/src/modules/outbox/outbox.module.ts.md) — ประกอบร่างโมดูล "คิวงานเบื้องหลัง (Outbox)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะ
- [`outbox.service.ts`](backend/src/modules/outbox/outbox.service.ts.md) — ตัวทำงานหลักของ "คิวงานเบื้องหลัง (Outbox)" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอ

## `backend/src/modules/outbox/entities/`

- [`outbox-event.entity.ts`](backend/src/modules/outbox/entities/outbox-event.entity.ts.md) — รูปร่างข้อมูลของ "คิวงานเบื้องหลัง (Outbox)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## `backend/src/modules/reports/`

- [`reports.controller.ts`](backend/src/modules/reports/reports.controller.ts.md) — ประตูรับคำขอจากหน้าเว็บของ "รายงาน" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให
- [`reports.module.ts`](backend/src/modules/reports/reports.module.ts.md) — ประกอบร่างโมดูล "รายงาน" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะ
- [`reports.service.ts`](backend/src/modules/reports/reports.service.ts.md) — ตัวทำงานหลักของ "รายงาน" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเ

## `backend/src/modules/roles-permissions/`

- [`roles-permissions.controller.ts`](backend/src/modules/roles-permissions/roles-permissions.controller.ts.md) — ประตูรับคำขอจากหน้าเว็บของ "บทบาทและสิทธิ์" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่ง
- [`roles-permissions.module.ts`](backend/src/modules/roles-permissions/roles-permissions.module.ts.md) — ประกอบร่างโมดูล "บทบาทและสิทธิ์" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้ว
- [`roles-permissions.repository.ts`](backend/src/modules/roles-permissions/roles-permissions.repository.ts.md) — ตัวติดต่อฐานข้อมูลของ "บทบาทและสิทธิ์" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้ ตอนนี้ทุกฟังก์ชันย
- [`roles-permissions.service.ts`](backend/src/modules/roles-permissions/roles-permissions.service.ts.md) — ตัวทำงานหลักของ "บทบาทและสิทธิ์" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก

## `backend/src/modules/roles-permissions/dto/`

- [`create-roles-permissions.dto.ts`](backend/src/modules/roles-permissions/dto/create-roles-permissions.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "บทบาทและสิทธิ์" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร
- [`query-roles-permissions.dto.ts`](backend/src/modules/roles-permissions/dto/query-roles-permissions.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "บทบาทและสิทธิ์" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร
- [`update-roles-permissions.dto.ts`](backend/src/modules/roles-permissions/dto/update-roles-permissions.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "บทบาทและสิทธิ์" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## `backend/src/modules/roles-permissions/entities/`

- [`roles-permissions.entity.ts`](backend/src/modules/roles-permissions/entities/roles-permissions.entity.ts.md) — รูปร่างข้อมูลของ "บทบาทและสิทธิ์" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## `backend/src/modules/roles-permissions/tests/`

- [`roles-permissions.service.spec.ts`](backend/src/modules/roles-permissions/tests/roles-permissions.service.spec.ts.md) — ไฟล์ทดสอบอัตโนมัติของ "บทบาทและสิทธิ์" — ตอนนี้มีแค่รายการหัวข้อที่ต้องทดสอบ (it.todo) ยังไม่มีเทสต์จริง

## `backend/src/modules/seed/`

- [`seed.controller.ts`](backend/src/modules/seed/seed.controller.ts.md) — ประตูรับคำขอจากหน้าเว็บของ "ข้อมูลตั้งต้น" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งง
- [`seed.module.ts`](backend/src/modules/seed/seed.module.ts.md) — ประกอบร่างโมดูล "ข้อมูลตั้งต้น" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วน
- [`seed.service.ts`](backend/src/modules/seed/seed.service.ts.md) — ตัวทำงานหลักของ "ข้อมูลตั้งต้น" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์

## `backend/src/modules/seed/data/`

- [`seed-accounts.data.ts`](backend/src/modules/seed/data/seed-accounts.data.ts.md) — บัญชีตั้งต้นสำหรับทดสอบ (ยกมาจาก mockup)
- [`seed-plan.data.ts`](backend/src/modules/seed/data/seed-plan.data.ts.md) — ตารางวันตรวจตัวอย่าง (ยกมาจาก mockup) — ยังเป็น TODO

## `backend/src/modules/settings/`

- [`settings.controller.ts`](backend/src/modules/settings/settings.controller.ts.md) — ประตูรับคำขอจากหน้าเว็บของ "ค่าตั้งระบบ" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงาน
- [`settings.module.ts`](backend/src/modules/settings/settings.module.ts.md) — ประกอบร่างโมดูล "ค่าตั้งระบบ" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไ
- [`settings.repository.ts`](backend/src/modules/settings/settings.repository.ts.md) — ตัวติดต่อฐานข้อมูลของ "ค่าตั้งระบบ" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้ ตอนนี้ทุกฟังก์ชันยังเ
- [`settings.service.ts`](backend/src/modules/settings/settings.service.ts.md) — ตัวทำงานหลักของ "ค่าตั้งระบบ" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชั

## `backend/src/modules/settings/dto/`

- [`create-settings.dto.ts`](backend/src/modules/settings/dto/create-settings.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "ค่าตั้งระบบ" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร
- [`query-settings.dto.ts`](backend/src/modules/settings/dto/query-settings.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "ค่าตั้งระบบ" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร
- [`update-settings.dto.ts`](backend/src/modules/settings/dto/update-settings.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "ค่าตั้งระบบ" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## `backend/src/modules/settings/entities/`

- [`settings.entity.ts`](backend/src/modules/settings/entities/settings.entity.ts.md) — รูปร่างข้อมูลของ "ค่าตั้งระบบ" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## `backend/src/modules/settings/tests/`

- [`settings.service.spec.ts`](backend/src/modules/settings/tests/settings.service.spec.ts.md) — ไฟล์ทดสอบอัตโนมัติของ "ค่าตั้งระบบ" — ตอนนี้มีแค่รายการหัวข้อที่ต้องทดสอบ (it.todo) ยังไม่มีเทสต์จริง

## `backend/src/modules/users/`

- [`profile.controller.ts`](backend/src/modules/users/profile.controller.ts.md) — ประตูรับคำขอของหน้า My Account (/profile): ดู/แก้ข้อมูลตัวเอง เปลี่ยนรหัสผ่าน
- [`users.controller.ts`](backend/src/modules/users/users.controller.ts.md) — ประตูรับคำขอจากหน้าเว็บของ "บัญชีผู้ใช้" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงาน
- [`users.module.ts`](backend/src/modules/users/users.module.ts.md) — ประกอบร่างโมดูล "บัญชีผู้ใช้" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไ
- [`users.repository.ts`](backend/src/modules/users/users.repository.ts.md) — ตัวติดต่อฐานข้อมูลของ "บัญชีผู้ใช้" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้ ตอนนี้ทุกฟังก์ชันยังเ
- [`users.service.ts`](backend/src/modules/users/users.service.ts.md) — ตัวทำงานหลักของ "บัญชีผู้ใช้" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชั

## `backend/src/modules/users/dto/`

- [`change-password.dto.ts`](backend/src/modules/users/dto/change-password.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "บัญชีผู้ใช้" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร
- [`create-user.dto.ts`](backend/src/modules/users/dto/create-user.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "บัญชีผู้ใช้" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร
- [`update-user.dto.ts`](backend/src/modules/users/dto/update-user.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "บัญชีผู้ใช้" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## `backend/src/modules/users/entities/`

- [`user.entity.ts`](backend/src/modules/users/entities/user.entity.ts.md) — รูปร่างข้อมูลของ "บัญชีผู้ใช้" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## `backend/src/modules/work-orders/`

- [`work-orders.controller.ts`](backend/src/modules/work-orders/work-orders.controller.ts.md) — ประตูรับคำขอจากหน้าเว็บของ "งานซ่อม (Work Order)" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แ
- [`work-orders.module.ts`](backend/src/modules/work-orders/work-orders.module.ts.md) — ประกอบร่างโมดูล "งานซ่อม (Work Order)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้า
- [`work-orders.repository.ts`](backend/src/modules/work-orders/work-orders.repository.ts.md) — ตัวติดต่อฐานข้อมูลของ "งานซ่อม (Work Order)" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้ ตอนนี้ทุกฟัง
- [`work-orders.service.ts`](backend/src/modules/work-orders/work-orders.service.ts.md) — ตัวทำงานหลักของ "งานซ่อม (Work Order)" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ท

## `backend/src/modules/work-orders/dto/`

- [`create-work-orders.dto.ts`](backend/src/modules/work-orders/dto/create-work-orders.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "งานซ่อม (Work Order)" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร
- [`query-work-orders.dto.ts`](backend/src/modules/work-orders/dto/query-work-orders.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "งานซ่อม (Work Order)" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร
- [`update-work-orders.dto.ts`](backend/src/modules/work-orders/dto/update-work-orders.dto.ts.md) — แบบฟอร์มข้อมูล (DTO) ของ "งานซ่อม (Work Order)" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## `backend/src/modules/work-orders/entities/`

- [`work-orders.entity.ts`](backend/src/modules/work-orders/entities/work-orders.entity.ts.md) — รูปร่างข้อมูลของ "งานซ่อม (Work Order)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## `backend/src/modules/work-orders/tests/`

- [`work-orders.service.spec.ts`](backend/src/modules/work-orders/tests/work-orders.service.spec.ts.md) — ไฟล์ทดสอบอัตโนมัติของ "งานซ่อม (Work Order)" — ตอนนี้มีแค่รายการหัวข้อที่ต้องทดสอบ (it.todo) ยังไม่มีเทสต์จริง

## `backend/src/worker/`

- [`outbox-dispatcher.service.ts`](backend/src/worker/outbox-dispatcher.service.ts.md) — ตัวส่งงานจากกล่อง Outbox — เวลาระบบบันทึกข้อมูลที่ต้องมีงานตามมา (เช่น แจ้งเตือน) จะเขียน "ใบงาน" ลงตาราง outbox ในการบั
- [`scheduler.service.ts`](backend/src/worker/scheduler.service.ts.md) — นาฬิกาปลุกของ Worker — ตั้งเวลางานประจำ (ใช้เวลาของเซิร์ฟเวอร์ ไม่ใช่เวลาบนเครื่องผู้ใช้) — ยังไม่ได้ทำ
- [`worker.module.ts`](backend/src/worker/worker.module.ts.md) — ทะเบียนของ Worker — บอกว่า Worker มีงานเบื้องหลังอะไรบ้าง และใช้โมดูลไหนร่วมกับ API

## `backend/src/worker/processors/`

- [`file-processing.processor.ts`](backend/src/worker/processors/file-processing.processor.ts.md) — งานเบื้องหลัง: จัดการไฟล์ที่อัปโหลด — ยังไม่ได้ทำ
- [`inspection-scheduler.processor.ts`](backend/src/worker/processors/inspection-scheduler.processor.ts.md) — งานเบื้องหลัง: สร้างรอบตรวจล่วงหน้าตามแผนบำรุงรักษา (ทำซ้ำได้โดยไม่สร้างซ้อน — idempotent) — ยังไม่ได้ทำ
- [`notification.processor.ts`](backend/src/worker/processors/notification.processor.ts.md) — งานเบื้องหลัง: สร้างแจ้งเตือนในกระดิ่ง (ก่อน/ถึง/เลยกำหนด และผลตรวจไม่ผ่าน) — ยังไม่ได้ทำ
- [`report.processor.ts`](backend/src/worker/processors/report.processor.ts.md) — งานเบื้องหลัง: สร้างไฟล์รายงาน (งานที่ใช้เวลานาน จึงทำเบื้องหลัง) — ยังไม่ได้ทำ

## `backend/test/`

- [`app.e2e-spec.ts`](backend/test/app.e2e-spec.ts.md) — เทสต์ครบวงจร (e2e) ตัวอย่าง: เปิดแอปทั้งตัวจริง แล้วยิงคำขอ GET / ดูว่าได้ "Hello World!" (รันด้วย npm run test:e2e)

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

## `infrastructure/database/backup/`

- [`backup.sh`](infrastructure/database/backup/backup.sh.md) — สคริปต์สำรองฐานข้อมูล — ยังไม่ได้ทำ (เป้าที่ตกลงแล้ว: RPO 24 ชม. = สำรองอย่างน้อยวันละครั้ง)
- [`restore.sh`](infrastructure/database/backup/restore.sh.md) — สคริปต์กู้ฐานข้อมูลจากไฟล์สำรอง — ยังไม่ได้ทำ (เป้า RTO 4 ชม.)

## `infrastructure/database/init/`

- [`01-extensions.sql`](infrastructure/database/init/01-extensions.sql.md) — คำสั่ง SQL ที่ PostgreSQL รันครั้งแรกตอนสร้างฐานข้อมูล — ยังไม่ได้ทำ

## `infrastructure/docker/`

- [`.env.example`](infrastructure/docker/.env.example.md) — ตัวอย่างค่าตั้งของ Docker Compose — คัดลอกเป็น .env แล้วใส่รหัสผ่าน
- [`api.Dockerfile`](infrastructure/docker/api.Dockerfile.md) — สูตรสร้างกล่อง (container) สำหรับรัน API บนเครื่องจริง — ยังไม่ได้ทำ
- [`docker-compose.yml`](infrastructure/docker/docker-compose.yml.md) — สั่งเปิดโปรแกรมพื้นฐานที่ต้องใช้ตอนพัฒนาด้วยคำสั่งเดียว: ฐานข้อมูล PostgreSQL และ Redis (ทำงานในกล่อง container ของ Dock
- [`web.Dockerfile`](infrastructure/docker/web.Dockerfile.md) — สูตรสร้างกล่อง (container) สำหรับเสิร์ฟหน้าเว็บบนเครื่องจริง — ยังไม่ได้ทำ
- [`worker.Dockerfile`](infrastructure/docker/worker.Dockerfile.md) — สูตรสร้างกล่อง (container) สำหรับรัน Worker บนเครื่องจริง — ยังไม่ได้ทำ

## `infrastructure/monitoring/alertmanager/`

- [`alertmanager.yml`](infrastructure/monitoring/alertmanager/alertmanager.yml.md) — ค่าตั้ง Alertmanager — ส่งการแจ้งเตือนของระบบไปหาผู้ดูแลทางไหน (ยังไม่ได้เลือกช่องทาง)

## `infrastructure/monitoring/grafana/provisioning/datasources/`

- [`datasources.yml`](infrastructure/monitoring/grafana/provisioning/datasources/datasources.yml.md) — บอก Grafana (หน้าจอกราฟสำหรับผู้ดูแล) ว่าดึงข้อมูลจากไหน — ยังไม่ได้ตั้ง

## `infrastructure/monitoring/loki/`

- [`loki-config.yml`](infrastructure/monitoring/loki/loki-config.yml.md) — ค่าตั้ง Loki (เครื่องมือเก็บ log ของทุกโปรแกรมไว้ค้นหา) — ยังไม่ได้ทำ

## `infrastructure/monitoring/prometheus/`

- [`alerts.yml`](infrastructure/monitoring/prometheus/alerts.yml.md) — กฎแจ้งเตือนผู้ดูแลระบบเมื่อระบบผิดปกติ — ยังไม่ได้ทำ
- [`prometheus.yml`](infrastructure/monitoring/prometheus/prometheus.yml.md) — ค่าตั้ง Prometheus (เครื่องมือเก็บตัวเลขสุขภาพระบบ เช่น ความเร็ว จำนวนข้อผิดพลาด) — ยังไม่ได้ตั้งแหล่งข้อมูล

## `infrastructure/nginx/`

- [`nginx.conf`](infrastructure/nginx/nginx.conf.md) — ค่าตั้ง Nginx (ตัวรับคำขอหน้าบ้านบนเครื่องจริง) — ยังไม่ได้ทำ

## `infrastructure/nginx/conf.d/`

- [`bms.conf`](infrastructure/nginx/conf.d/bms.conf.md) — เส้นทางของ BMS ใน Nginx — ยังไม่ได้ทำ

## `infrastructure/scripts/`

- [`dev-down.sh`](infrastructure/scripts/dev-down.sh.md) — สคริปต์ปิดฐานข้อมูลและ Redis ที่เปิดด้วย dev-up.sh (ข้อมูลยังอยู่ใน pgdata / redisdata)
- [`dev-up.sh`](infrastructure/scripts/dev-up.sh.md) — สคริปต์เปิดฐานข้อมูลและ Redis สำหรับพัฒนา
