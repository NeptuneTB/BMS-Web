# Data Dictionary

> สร้างจาก `backend/prisma/schema.prisma` ด้วย `npm run docs:db -w backend` — ห้ามแก้ไฟล์นี้ด้วยมือ (แก้คำอธิบายที่คอมเมนต์ `///` ใน schema)

- ฐานข้อมูล PostgreSQL, ชื่อตาราง/คอลัมน์เป็น snake_case
- เวลาเป็น `timestamptz` (เก็บ UTC แสดงผล Asia/Bangkok); วันที่ของงานเป็น `date`
- ไฟล์แนบไม่อยู่ในฐานข้อมูล — เก็บแค่ `storage_key` (ตัวไฟล์อยู่บน NAS)

## ตาราง

- [`users`](#users) — บัญชีผู้ใช้ — เก็บในระบบเอง (ADR-0003) รหัสผ่านเป็น bcrypt hash เท่านั้น
- [`audit_logs`](#audit_logs) — บันทึกการใช้งาน (ใครทำอะไรเมื่อไร)
- [`equipment`](#equipment) — อุปกรณ์ — รายการล็อกตายตัว (รหัส / ชื่อ / หมวด ใส่ผ่าน seed) แก้ได้แค่ model / sn / location
- [`maintenance_requests`](#maintenance_requests) — Request / งานตรวจ 1 รายการ (ตาม mockup — เดิม records) รวมรอบตรวจ: Request ที่ตั้งรอบไว้เป็นชุดเดียวกันด้วย series_id
- [`schedule_change_requests`](#schedule_change_requests) — คำขอเลื่อน / ข้ามรอบ — ช่างส่ง, Admin อนุมัติ (มีคำขอที่รออนุมัติได้ทีละ 1 รายการต่อ Request)
- [`work_orders`](#work_orders) — ใบสั่งงานซ่อม — ปิดงานต้องให้ Admin อนุมัติ
- [`work_order_events`](#work_order_events) — ประวัติของ Work Order (สร้าง / มอบหมาย / เปลี่ยนสถานะ + หมายเหตุ) = repair history
- [`notifications`](#notifications) — แจ้งเตือนในกระดิ่ง (ต่อผู้ใช้) — dedupe_key กันแจ้งซ้ำ
- [`notification_rules`](#notification_rules) — กฎแจ้งเตือนที่ Admin ตั้งได้ (หนึ่งแถวต่อชนิด)
- [`outbox_events`](#outbox_events) — Outbox: บันทึกเหตุการณ์ใน transaction เดียวกับข้อมูลธุรกิจ แล้ว Worker ส่งเข้า BullMQ (ADR-0001, architecture 8.4)
- [`role_permissions`](#role_permissions) — สิทธิ์ของแต่ละบทบาท (ตั้งได้ที่หน้า ตั้งค่า > สิทธิ์ตามบทบาท) — รายการสิทธิ์ทั้งหมดอยู่ที่ packages/shared/src/permissions.ts
- [`attachments`](#attachments) — ข้อมูลไฟล์แนบ (ตัวไฟล์อยู่บน NAS ที่ storage_key) — เป็นของ Request หรือ Work Order อย่างใดอย่างหนึ่ง

## users

บัญชีผู้ใช้ — เก็บในระบบเอง (ADR-0003) รหัสผ่านเป็น bcrypt hash เท่านั้น

| คอลัมน์ | ชนิด | ว่างได้ | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|:---:|---|---|---|
| `id` | uuid |  | uuid อัตโนมัติ | PK | รหัส |
| `username` | text |  |  | Unique | เก็บเป็นตัวพิมพ์เล็กเสมอ (ล็อกอินไม่สนตัวพิมพ์) |
| `password_hash` | text |  |  |  | bcrypt hash ของรหัสผ่าน (ไม่เก็บรหัสผ่านจริง) |
| `role` | enum Role |  |  |  | บทบาท (สิทธิ์ของบทบาทอยู่ที่ role_permissions) |
| `first_name` | text |  | '' (ข้อความว่าง) |  | ชื่อ |
| `last_name` | text |  | '' (ข้อความว่าง) |  | นามสกุล |
| `emp_id` | text |  | '' (ข้อความว่าง) |  | รหัสพนักงาน |
| `job_title` | text |  | '' (ข้อความว่าง) |  | ตำแหน่งงาน |
| `company` | text |  | '' (ข้อความว่าง) |  | บริษัท / หน่วยงาน |
| `avatar` | text |  | '' (ข้อความว่าง) |  | รูปโปรไฟล์ (data URL ที่ย่อแล้ว ~320px) — "" = ไม่มี |
| `active` | boolean |  | true |  | false = ระงับบัญชี (ล็อกอินไม่ได้) |
| `failed_logins` | integer |  | 0 |  | จำกัดการล็อกอินผิด (เปิดสู่ Internet — ADR-0004) |
| `locked_until` | timestamptz | ✓ |  |  | ล็อกบัญชีชั่วคราวถึงเวลานี้ (ล็อกอินผิดเกินกำหนด) |
| `token_version` | integer |  | 0 |  | เพิ่มขึ้นทุกครั้งที่เปลี่ยนรหัสผ่าน / ระงับบัญชี / ลบ → token เก่าใช้ไม่ได้ทันที |
| `created_at` | timestamptz |  | เวลาปัจจุบัน |  | เวลาที่สร้าง |
| `updated_at` | timestamptz |  | เวลาที่แก้ไขล่าสุด (อัตโนมัติ) |  | เวลาที่แก้ไขล่าสุด |

## audit_logs

บันทึกการใช้งาน (ใครทำอะไรเมื่อไร)

| คอลัมน์ | ชนิด | ว่างได้ | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|:---:|---|---|---|
| `id` | bigint |  | เลขลำดับอัตโนมัติ | PK | รหัส |
| `actor` | text | ✓ |  |  | ผู้ทำ (username ณ เวลานั้น) — null = ระบบ |
| `action` | text |  |  |  | สิ่งที่ทำ เช่น request.confirm, auth.login-failed |
| `entity_type` | text |  |  |  | ชนิดข้อมูล เช่น request, user, work-order |
| `entity_id` | text | ✓ |  |  | รหัสของข้อมูลที่ถูกกระทำ |
| `detail` | jsonb | ✓ |  |  | รายละเอียดเพิ่มเติม (ห้ามมีรหัสผ่าน / token) |
| `ip` | text | ✓ |  |  | IP ของผู้ใช้ (ผ่าน Nginx) |
| `created_at` | timestamptz |  | เวลาปัจจุบัน |  | เวลาที่สร้าง |

**Unique / Index**

- Index (`entity_type`, `entity_id`)
- Index (`created_at`)

## equipment

อุปกรณ์ — รายการล็อกตายตัว (รหัส / ชื่อ / หมวด ใส่ผ่าน seed) แก้ได้แค่ model / sn / location

| คอลัมน์ | ชนิด | ว่างได้ | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|:---:|---|---|---|
| `id` | text |  |  | PK | รหัส เช่น ups-1, elec-3 |
| `cat` | enum DeviceCategory |  |  |  | หมวด (ups / battery / chiller / electrical) |
| `name` | text |  |  |  | ชื่ออุปกรณ์ |
| `tag` | text | ✓ |  |  | ป้ายแยกชื่อซ้ำ เช่น FCU-01 |
| `form` | enum FormType |  |  |  | ชนิดแบบฟอร์มตรวจ |
| `has_detail` | boolean |  |  |  | มีแถว Model / S/N หรือไม่ |
| `model` | text |  | '' (ข้อความว่าง) |  | รุ่น (แก้ได้) |
| `sn` | text |  | '' (ข้อความว่าง) |  | Serial number (แก้ได้, ห้ามมีช่องว่าง) |
| `location` | text |  |  |  | ตำแหน่งติดตั้ง (ข้อความ, แก้ได้) |
| `sort_order` | integer |  | 0 |  | ลำดับการแสดงในหมวด |
| `updated_at` | timestamptz |  | เวลาที่แก้ไขล่าสุด (อัตโนมัติ) |  | เวลาที่แก้ไขล่าสุด |

**Unique / Index**

- Index (`cat`, `sort_order`)

## maintenance_requests

Request / งานตรวจ 1 รายการ (ตาม mockup — เดิม records) รวมรอบตรวจ: Request ที่ตั้งรอบไว้เป็นชุดเดียวกันด้วย series_id

| คอลัมน์ | ชนิด | ว่างได้ | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|:---:|---|---|---|
| `id` | uuid |  | uuid อัตโนมัติ | PK | รหัส |
| `device_id` | text |  |  | FK → `equipment.id` (ลบแม่: ห้ามลบ (ยังมีข้อมูลอ้างถึง)) | อุปกรณ์ |
| `date` | date |  |  |  | วันที่ของงาน (ไม่มีเวลา) |
| `status` | enum RecordStatus |  | PENDING |  | สถานะงาน |
| `service` | text |  | '' (ข้อความว่าง) |  | ชื่องาน / Service |
| `description` | text |  | '' (ข้อความว่าง) |  | รายละเอียดงาน |
| `location` | text |  | '' (ข้อความว่าง) |  | ตำแหน่งที่ทำงาน (ค่าเริ่มต้นจากอุปกรณ์) |
| `service_person` | jsonb |  |  |  | { company, name, signature (data URL), date } |
| `customer` | jsonb |  |  |  | ผู้ลงนามฝั่งลูกค้า { company, name, signature, date } |
| `inspection` | jsonb |  | "{}" |  | ค่าที่กรอกในแบบฟอร์มตรวจไฟฟ้า (key = รหัสหัวข้อ) |
| `auto_confirm_hours` | integer | ✓ |  |  | ยืนยันอัตโนมัติหลังส่งงานกี่ชั่วโมง (null = Admin ต้องยืนยันเอง) |
| `submitted_at` | timestamptz | ✓ |  |  | เวลาที่ช่างส่งงาน (เริ่มนับยืนยันอัตโนมัติ) — ล้างเมื่อออกจาก รอการยืนยัน |
| `confirmed_by` | text | ✓ |  |  | username ผู้ยืนยัน หรือ 'auto' = ระบบ |
| `confirmed_at` | timestamptz | ✓ |  |  | เวลาที่ยืนยัน (อัตโนมัติ = เวลาส่ง + ชั่วโมงที่ตั้ง) |
| `created_by_id` | uuid |  |  | FK → `users.id` (ลบแม่: ห้ามลบ (ยังมีข้อมูลอ้างถึง)) | ผู้สร้าง Request (รอบถัดไปใช้ผู้สร้างชุด) |
| `created_at` | timestamptz |  | เวลาปัจจุบัน |  | เวลาที่สร้าง |
| `updated_at` | timestamptz |  | เวลาที่แก้ไขล่าสุด (อัตโนมัติ) |  | เวลาที่แก้ไขล่าสุด |
| `recurrence_unit` | enum RecurrenceUnit | ✓ |  |  | หน่วยรอบตรวจ (null = ไม่มีรอบ) |
| `recurrence_interval` | integer | ✓ |  |  | ทุกกี่หน่วย (1–365) |
| `series_id` | uuid | ✓ |  |  | ชุดรอบตรวจเดียวกัน |
| `series_seq` | integer | ✓ |  |  | รอบที่เท่าไรในชุด (0 = รอบแรก) |
| `series_start` | date | ✓ |  |  | วันที่ของรอบแรกในชุด — รอบที่ n = seriesStart + n × รอบ (ไม่ไหลตามการเลื่อน / เดือนสั้น) |
| `planned_date` | date | ✓ |  |  | วันที่ตามรอบก่อนเลื่อน (date = วันที่จริงหลังเลื่อน) |

**Unique / Index**

- Unique (`series_id`, `series_seq`)
- Index (`device_id`, `date`)
- Index (`date`)
- Index (`status`, `submitted_at`)
- Index (`created_by_id`)

## schedule_change_requests

คำขอเลื่อน / ข้ามรอบ — ช่างส่ง, Admin อนุมัติ (มีคำขอที่รออนุมัติได้ทีละ 1 รายการต่อ Request)

| คอลัมน์ | ชนิด | ว่างได้ | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|:---:|---|---|---|
| `id` | uuid |  | uuid อัตโนมัติ | PK | รหัส |
| `request_id` | uuid |  |  | FK → `maintenance_requests.id` (ลบแม่: ลบตาม) | Request ที่ขอเปลี่ยน |
| `type` | enum ScheduleChangeType |  |  |  | POSTPONE = เลื่อน, SKIP = ข้ามรอบ |
| `from_date` | date |  |  |  | วันที่ของรอบตอนยื่นคำขอ |
| `to_date` | date | ✓ |  |  | วันที่ใหม่ (เฉพาะ POSTPONE) |
| `reason` | text |  |  |  | เหตุผลของผู้ยื่น |
| `status` | enum ApprovalStatus |  | PENDING |  | ผลการพิจารณา |
| `requested_by_id` | uuid |  |  | FK → `users.id` (ลบแม่: ห้ามลบ (ยังมีข้อมูลอ้างถึง)) | ผู้ยื่นคำขอ |
| `reviewed_by` | text | ✓ |  |  | username ผู้อนุมัติ / ปฏิเสธ |
| `reviewed_at` | timestamptz | ✓ |  |  | เวลาที่พิจารณา |
| `review_note` | text |  | '' (ข้อความว่าง) |  | หมายเหตุจากผู้พิจารณา |
| `created_at` | timestamptz |  | เวลาปัจจุบัน |  | เวลาที่สร้าง |

**Unique / Index**

- Index (`request_id`)
- Index (`status`, `created_at`)

## work_orders

ใบสั่งงานซ่อม — ปิดงานต้องให้ Admin อนุมัติ

| คอลัมน์ | ชนิด | ว่างได้ | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|:---:|---|---|---|
| `id` | uuid |  | uuid อัตโนมัติ | PK | รหัส |
| `code` | text |  |  | Unique | เลขที่ เช่น WO-2026-0001 |
| `equipment_id` | text |  |  | FK → `equipment.id` (ลบแม่: ห้ามลบ (ยังมีข้อมูลอ้างถึง)) | อุปกรณ์ที่ซ่อม |
| `request_id` | uuid | ✓ |  | FK → `maintenance_requests.id` (ลบแม่: ตั้งเป็น NULL) | Request ที่พบปัญหา (ถ้ามี) |
| `title` | text |  |  |  | หัวข้อ |
| `description` | text |  | '' (ข้อความว่าง) |  | รายละเอียดปัญหา |
| `priority` | enum WorkOrderPriority |  | MEDIUM |  | ความเร่งด่วน |
| `status` | enum WorkOrderStatus |  | OPEN |  | สถานะ |
| `assigned_to_id` | uuid | ✓ |  | FK → `users.id` (ลบแม่: ห้ามลบ (ยังมีข้อมูลอ้างถึง)) | ผู้รับมอบหมาย (null = ยังไม่มอบหมาย) |
| `due_date` | date | ✓ |  |  | กำหนดเสร็จ (ไม่มีเวลา) |
| `repair_notes` | text |  | '' (ข้อความว่าง) |  | ผลการซ่อม (ช่างกรอกตอนขอปิดงาน) |
| `closed_by` | text | ✓ |  |  | username ผู้ปิดงาน |
| `closed_at` | timestamptz | ✓ |  |  | เวลาที่ปิดงาน |
| `created_by_id` | uuid |  |  | FK → `users.id` (ลบแม่: ห้ามลบ (ยังมีข้อมูลอ้างถึง)) | ผู้เปิดงาน |
| `created_at` | timestamptz |  | เวลาปัจจุบัน |  | เวลาที่สร้าง |
| `updated_at` | timestamptz |  | เวลาที่แก้ไขล่าสุด (อัตโนมัติ) |  | เวลาที่แก้ไขล่าสุด |

**Unique / Index**

- Index (`status`, `priority`)
- Index (`equipment_id`, `created_at`)
- Index (`assigned_to_id`, `status`)

## work_order_events

ประวัติของ Work Order (สร้าง / มอบหมาย / เปลี่ยนสถานะ + หมายเหตุ) = repair history

| คอลัมน์ | ชนิด | ว่างได้ | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|:---:|---|---|---|
| `id` | bigint |  | เลขลำดับอัตโนมัติ | PK | รหัส |
| `work_order_id` | uuid |  |  | FK → `work_orders.id` (ลบแม่: ลบตาม) | อ้างถึง `work_orders` |
| `actor` | text | ✓ |  |  | username ผู้ทำ |
| `action` | text |  |  |  | created / assigned / updated / start / hold / request-close / approve-close / reject-close / close / cancel / comment |
| `from_status` | enum WorkOrderStatus | ✓ |  |  | สถานะก่อน |
| `to_status` | enum WorkOrderStatus | ✓ |  |  | สถานะหลัง |
| `note` | text |  | '' (ข้อความว่าง) |  | หมายเหตุ / ผลการซ่อม / ความคืบหน้า |
| `created_at` | timestamptz |  | เวลาปัจจุบัน |  | เวลาที่สร้าง |

**Unique / Index**

- Index (`work_order_id`, `created_at`)

## notifications

แจ้งเตือนในกระดิ่ง (ต่อผู้ใช้) — dedupe_key กันแจ้งซ้ำ

| คอลัมน์ | ชนิด | ว่างได้ | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|:---:|---|---|---|
| `id` | uuid |  | uuid อัตโนมัติ | PK | รหัส |
| `user_id` | uuid |  |  | FK → `users.id` (ลบแม่: ลบตาม) | ผู้รับ |
| `type` | enum NotificationType |  |  |  | ชนิดแจ้งเตือน (กฎอยู่ที่ notification_rules) |
| `title` | text |  |  |  | หัวข้อที่แสดงในกระดิ่ง |
| `body` | text |  | '' (ข้อความว่าง) |  | รายละเอียด |
| `request_id` | uuid | ✓ |  | FK → `maintenance_requests.id` (ลบแม่: ลบตาม) | ลิงก์ไป Request (ถ้ามี) |
| `work_order_id` | uuid | ✓ |  | FK → `work_orders.id` (ลบแม่: ลบตาม) | ลิงก์ไป Work Order (ถ้ามี) |
| `dedupe_key` | text |  |  |  | กุญแจกันแจ้งซ้ำต่อผู้ใช้ เช่น evt:<outbox id>, due:<request>:<วันที่>:<ช่วงวัน> |
| `read_at` | timestamptz | ✓ |  |  | เวลาที่อ่าน (null = ยังไม่อ่าน) |
| `created_at` | timestamptz |  | เวลาปัจจุบัน |  | เวลาที่สร้าง |

**Unique / Index**

- Unique (`user_id`, `dedupe_key`)
- Index (`user_id`, `created_at`)
- Index (`request_id`)

## notification_rules

กฎแจ้งเตือนที่ Admin ตั้งได้ (หนึ่งแถวต่อชนิด)

| คอลัมน์ | ชนิด | ว่างได้ | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|:---:|---|---|---|
| `type` | enum NotificationType |  |  | PK | ชนิดแจ้งเตือน |
| `enabled` | boolean |  | true |  | เปิด / ปิดการแจ้งเตือนชนิดนี้ |
| `days_before` | integer[] |  | [] |  | DUE_SOON: เตือนล่วงหน้ากี่วัน เช่น [7, 3, 1, 0] |
| `recipient_roles` | enum Role |  | [] |  | บทบาทที่ได้รับ (ชนิดที่ส่งถึงผู้เกี่ยวข้องโดยตรง เช่น ผู้รับมอบหมาย ไม่ใช้ค่านี้) |
| `updated_by` | text | ✓ |  |  | username ผู้แก้ล่าสุด |
| `updated_at` | timestamptz |  | เวลาที่แก้ไขล่าสุด (อัตโนมัติ) |  | เวลาที่แก้ไขล่าสุด |

## outbox_events

Outbox: บันทึกเหตุการณ์ใน transaction เดียวกับข้อมูลธุรกิจ แล้ว Worker ส่งเข้า BullMQ (ADR-0001, architecture 8.4)

| คอลัมน์ | ชนิด | ว่างได้ | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|:---:|---|---|---|
| `id` | bigint |  | เลขลำดับอัตโนมัติ | PK | รหัส |
| `type` | text |  |  |  | ชนิด event เช่น request.submitted, request.round-closed (modules/outbox/outbox.events.ts) |
| `payload` | jsonb |  |  |  | ข้อมูลของ event |
| `status` | enum OutboxStatus |  | PENDING |  | สถานะการส่งเข้า queue |
| `attempts` | integer |  | 0 |  | จำนวนครั้งที่ส่งเข้า queue |
| `last_error` | text | ✓ |  |  | error ล่าสุด |
| `available_at` | timestamptz |  | เวลาปัจจุบัน |  | ส่งได้ตั้งแต่เวลานี้ (เลื่อนเมื่อส่งไม่สำเร็จ) |
| `dispatched_at` | timestamptz | ✓ |  |  | เวลาที่ส่งเข้า queue |
| `created_at` | timestamptz |  | เวลาปัจจุบัน |  | เวลาที่สร้าง |

**Unique / Index**

- Index (`status`, `available_at`)

## role_permissions

สิทธิ์ของแต่ละบทบาท (ตั้งได้ที่หน้า ตั้งค่า > สิทธิ์ตามบทบาท) — รายการสิทธิ์ทั้งหมดอยู่ที่ packages/shared/src/permissions.ts

| คอลัมน์ | ชนิด | ว่างได้ | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|:---:|---|---|---|
| `role` | enum Role |  |  | PK | บทบาท |
| `permission` | text |  |  | PK | รหัสสิทธิ์ เช่น records.edit |

PK รวม: (`role`, `permission`)

## attachments

ข้อมูลไฟล์แนบ (ตัวไฟล์อยู่บน NAS ที่ storage_key) — เป็นของ Request หรือ Work Order อย่างใดอย่างหนึ่ง

| คอลัมน์ | ชนิด | ว่างได้ | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|:---:|---|---|---|
| `id` | uuid |  | uuid อัตโนมัติ | PK | รหัส |
| `request_id` | uuid | ✓ |  | FK → `maintenance_requests.id` (ลบแม่: ลบตาม) | Request เจ้าของไฟล์ |
| `work_order_id` | uuid | ✓ |  | FK → `work_orders.id` (ลบแม่: ลบตาม) | Work Order เจ้าของไฟล์ |
| `kind` | enum AttachmentKind |  |  |  | IMAGE = รูป (แกลเลอรี), FILE = เอกสาร |
| `original_name` | text |  |  |  | ชื่อไฟล์เดิม (แสดงผลเท่านั้น ไม่ใช้เป็น path) |
| `mime_type` | text |  |  |  | ชนิดไฟล์ (กำหนดจากนามสกุล + ตรวจเนื้อไฟล์) |
| `size_bytes` | integer |  |  |  | ขนาด (byte) |
| `storage_key` | text |  |  | Unique | ที่อยู่ไฟล์บน NAS ที่ server สร้าง เช่น requests/<id>/<uuid>.jpg |
| `checksum_sha256` | text |  |  |  | SHA-256 ของไฟล์ |
| `uploaded_by_id` | uuid |  |  | FK → `users.id` (ลบแม่: ห้ามลบ (ยังมีข้อมูลอ้างถึง)) | ผู้อัปโหลด |
| `created_at` | timestamptz |  | เวลาปัจจุบัน |  | เวลาที่สร้าง |

**Unique / Index**

- Index (`request_id`, `kind`)
- Index (`work_order_id`, `kind`)

## Enum

### Role

บทบาท (ADR-0002) — ตารางสิทธิ์: docs/requirements/role-permission-matrix.md

- `SUPER_ADMIN`
- `ADMIN`
- `TECHNICIAN`
- `VIEWER`

### DeviceCategory

หมวดอุปกรณ์ (เมนูซ้าย)

- `ups`
- `battery`
- `chiller`
- `electrical`

### FormType

ชนิดแบบฟอร์มตรวจ: std = UPS/Battery/Chiller, trafo = หม้อแปลง, mdb = แรงต่ำ, hv = แรงสูง

- `std`
- `trafo`
- `mdb`
- `hv`

### RecordStatus

สถานะ Request — หน้าเว็บแสดงเป็นภาษาไทย (docs/database/state-diagrams.md)

- `PENDING`
- `IN_PROGRESS`
- `PENDING_CONFIRMATION`
- `COMPLETED`
- `CANCELLED`
- `SKIPPED` — ข้ามรอบ (Admin อนุมัติคำขอข้ามรอบ)

### RecurrenceUnit

หน่วยของรอบตรวจ (ทุก N วัน / สัปดาห์ / เดือน / ปี — นับจากวันที่กำหนด ไม่ใช่วันที่ทำเสร็จ)

- `DAY`
- `WEEK`
- `MONTH`
- `YEAR`

### ScheduleChangeType

คำขอเปลี่ยนรอบ: เลื่อนวัน / ข้ามรอบ

- `POSTPONE`
- `SKIP`

### ApprovalStatus

สถานะคำขอที่ต้องให้ Admin อนุมัติ

- `PENDING`
- `APPROVED`
- `REJECTED`

### WorkOrderStatus

สถานะ Work Order (docs/database/state-diagrams.md)

- `OPEN`
- `ASSIGNED`
- `IN_PROGRESS`
- `ON_HOLD`
- `PENDING_CLOSE_APPROVAL`
- `CLOSED`
- `CANCELLED`

### WorkOrderPriority

- `LOW`
- `MEDIUM`
- `HIGH`
- `CRITICAL`

### NotificationType

ชนิดแจ้งเตือน (กระดิ่ง) — กฎของแต่ละชนิดตั้งได้ที่ notification_rules

- `DUE_SOON`
- `OVERDUE`
- `PENDING_CONFIRMATION`
- `SCHEDULE_CHANGE_REQUESTED`
- `SCHEDULE_CHANGE_REVIEWED`
- `WORK_ORDER_ASSIGNED`
- `WORK_ORDER_CLOSE_REQUESTED`
- `WORK_ORDER_REVIEWED`

### OutboxStatus

- `PENDING` — รอส่งเข้า queue
- `DISPATCHED` — ส่งเข้า queue แล้ว (BullMQ ทำต่อพร้อม retry)
- `FAILED` — ทำไม่สำเร็จจนหมดจำนวนครั้งที่ลองใหม่

### AttachmentKind

- `IMAGE`
- `FILE`
