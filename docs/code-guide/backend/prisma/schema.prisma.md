# `backend/prisma/schema.prisma`

[หน้ารวม](../../README.md) · [โฟลเดอร์ `backend/prisma/`](README.md) · ไฟล์จริง: [`backend/prisma/schema.prisma`](../../../../backend/prisma/schema.prisma) · 507 บรรทัด

## ไฟล์นี้ทำอะไร

พิมพ์เขียวฐานข้อมูลทั้งหมด: ทุกตาราง (model) ทุกคอลัมน์ ความสัมพันธ์ และตัวเลือก (enum) — แก้ที่นี่แล้วสร้าง migration ใหม่ด้วย npm run prisma:migrate

## ส่วนประกอบในไฟล์

| ส่วน | บรรทัด | คำอธิบาย |
|---|---|---|
| ตัวสร้างโค้ด: `client` | [6](../../../../backend/prisma/schema.prisma#L6) |  |
| ฐานข้อมูล: `db` | [13](../../../../backend/prisma/schema.prisma#L13) |  |
| Enum (ตัวเลือกตายตัว): `Role` | [22](../../../../backend/prisma/schema.prisma#L22) | บทบาท (ADR-0002) — ตารางสิทธิ์: docs/requirements/role-permission-matrix.md |
| Enum (ตัวเลือกตายตัว): `DeviceCategory` | [30](../../../../backend/prisma/schema.prisma#L30) | หมวดอุปกรณ์ (เมนูซ้าย) |
| Enum (ตัวเลือกตายตัว): `FormType` | [38](../../../../backend/prisma/schema.prisma#L38) | ชนิดแบบฟอร์มตรวจ: std = UPS/Battery/Chiller, trafo = หม้อแปลง, mdb = แรงต่ำ, hv = แรงสูง |
| Enum (ตัวเลือกตายตัว): `RecordStatus` | [46](../../../../backend/prisma/schema.prisma#L46) | สถานะ Request — หน้าเว็บแสดงเป็นภาษาไทย (docs/database/state-diagrams.md) |
| Enum (ตัวเลือกตายตัว): `RecurrenceUnit` | [57](../../../../backend/prisma/schema.prisma#L57) | หน่วยของรอบตรวจ (ทุก N วัน / สัปดาห์ / เดือน / ปี — นับจากวันที่กำหนด ไม่ใช่วันที่ทำเสร็จ) |
| Enum (ตัวเลือกตายตัว): `ScheduleChangeType` | [65](../../../../backend/prisma/schema.prisma#L65) | คำขอเปลี่ยนรอบ: เลื่อนวัน / ข้ามรอบ |
| Enum (ตัวเลือกตายตัว): `ApprovalStatus` | [71](../../../../backend/prisma/schema.prisma#L71) | สถานะคำขอที่ต้องให้ Admin อนุมัติ |
| Enum (ตัวเลือกตายตัว): `WorkOrderStatus` | [78](../../../../backend/prisma/schema.prisma#L78) | สถานะ Work Order (docs/database/state-diagrams.md) |
| Enum (ตัวเลือกตายตัว): `WorkOrderPriority` | [88](../../../../backend/prisma/schema.prisma#L88) |  |
| Enum (ตัวเลือกตายตัว): `NotificationType` | [96](../../../../backend/prisma/schema.prisma#L96) | ชนิดแจ้งเตือน (กระดิ่ง) — กฎของแต่ละชนิดตั้งได้ที่ notification_rules |
| Enum (ตัวเลือกตายตัว): `OutboxStatus` | [107](../../../../backend/prisma/schema.prisma#L107) |  |
| Enum (ตัวเลือกตายตัว): `AttachmentKind` | [116](../../../../backend/prisma/schema.prisma#L116) |  |
| ตาราง (model): `User` | [124](../../../../backend/prisma/schema.prisma#L124) | บัญชีผู้ใช้ — เก็บในระบบเอง (ADR-0003) รหัสผ่านเป็น bcrypt hash เท่านั้น |
| ตาราง (model): `AuditLog` | [166](../../../../backend/prisma/schema.prisma#L166) | บันทึกการใช้งาน (ใครทำอะไรเมื่อไร) |
| ตาราง (model): `Equipment` | [190](../../../../backend/prisma/schema.prisma#L190) | อุปกรณ์ — รายการล็อกตายตัว (รหัส / ชื่อ / หมวด ใส่ผ่าน seed) แก้ได้แค่ model / sn / location |
| ตาราง (model): `MaintenanceRequest` | [225](../../../../backend/prisma/schema.prisma#L225) | Request / งานตรวจ 1 รายการ (ตาม mockup — เดิม records) รวมรอบตรวจ: Request ที่ตั้งรอบไว้เป็นชุดเดียวกันด้วย series_id |
| ตาราง (model): `ScheduleChangeRequest` | [291](../../../../backend/prisma/schema.prisma#L291) | คำขอเลื่อน / ข้ามรอบ — ช่างส่ง, Admin อนุมัติ (มีคำขอที่รออนุมัติได้ทีละ 1 รายการต่อ Request) |
| ตาราง (model): `WorkOrder` | [325](../../../../backend/prisma/schema.prisma#L325) | ใบสั่งงานซ่อม — ปิดงานต้องให้ Admin อนุมัติ |
| ตาราง (model): `WorkOrderEvent` | [371](../../../../backend/prisma/schema.prisma#L371) | ประวัติของ Work Order (สร้าง / มอบหมาย / เปลี่ยนสถานะ + หมายเหตุ) = repair history |
| ตาราง (model): `Notification` | [394](../../../../backend/prisma/schema.prisma#L394) | แจ้งเตือนในกระดิ่ง (ต่อผู้ใช้) — dedupe_key กันแจ้งซ้ำ |
| ตาราง (model): `NotificationRule` | [424](../../../../backend/prisma/schema.prisma#L424) | กฎแจ้งเตือนที่ Admin ตั้งได้ (หนึ่งแถวต่อชนิด) |
| ตาราง (model): `OutboxEvent` | [441](../../../../backend/prisma/schema.prisma#L441) | Outbox: บันทึกเหตุการณ์ใน transaction เดียวกับข้อมูลธุรกิจ แล้ว Worker ส่งเข้า BullMQ (ADR-0001, architecture 8.4) |
| ตาราง (model): `RolePermission` | [464](../../../../backend/prisma/schema.prisma#L464) | สิทธิ์ของแต่ละบทบาท (ตั้งได้ที่หน้า ตั้งค่า > สิทธิ์ตามบทบาท) — รายการสิทธิ์ทั้งหมดอยู่ที่ packages/shared/src/permissions.ts |
| ตาราง (model): `Attachment` | [475](../../../../backend/prisma/schema.prisma#L475) | ข้อมูลไฟล์แนบ (ตัวไฟล์อยู่บน NAS ที่ storage_key) — เป็นของ Request หรือ Work Order อย่างใดอย่างหนึ่ง |
