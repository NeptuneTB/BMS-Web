# API Contract

- Prefix: `/api/v1` — ทุก endpoint ต้องล็อกอิน ยกเว้นที่ระบุว่า "สาธารณะ"
- ล็อกอิน: `POST /auth/login` ตั้ง cookie `bms_session` (HttpOnly) — หน้าเว็บเรียกด้วย `credentials: same-origin` ไม่ต้องแนบ token เอง
- สถานะ / บทบาท เป็นรหัสภาษาอังกฤษ (หน้าเว็บแปลงเป็นภาษาไทย): Request `PENDING / IN_PROGRESS / PENDING_CONFIRMATION / COMPLETED / CANCELLED / SKIPPED`, Work Order `OPEN / ASSIGNED / IN_PROGRESS / ON_HOLD / PENDING_CLOSE_APPROVAL / CLOSED / CANCELLED`, ความเร่งด่วน `LOW / MEDIUM / HIGH / CRITICAL`, บทบาท `SUPER_ADMIN / ADMIN / TECHNICIAN / VIEWER`
- วันที่ของงาน `YYYY-MM-DD`; เวลา (`createdAt`, `submittedAt`, `confirmedAt`) เป็น ms ตั้งแต่ epoch (UTC)
- Error: `{ statusCode, code, message, details?, timestamp }` — `message` เป็นภาษาไทยแสดงผู้ใช้ได้
- สิทธิ์: ตรวจตามรหัสสิทธิ์ (`records.edit` ฯลฯ) ที่ตั้งได้ในตาราง `role_permissions` — ค่าตั้งต้นดู `docs/requirements/role-permission-matrix.md`; คอลัมน์ "สิทธิ์" ด้านล่างคือสิทธิ์ตั้งต้น (ในวงเล็บคือรหัสสิทธิ์)
- `POST /auth/login` และ `GET /auth/me` คืน `permissions: string[]` ของผู้ใช้ด้วย
- OpenAPI / Swagger: หน้าเอกสาร `/api/v1/docs` (JSON: `/api/v1/docs-json`) เปิดตอนพัฒนา — production ปิดเป็นค่าเริ่มต้น (`SWAGGER_ENABLED`); ไฟล์ล่าสุด `docs/api/openapi.json` สร้างด้วย `npm run openapi:export -w backend`
- ตารางด้านล่างเป็นภาพรวม — รายละเอียด body / ตัวกรอง / ขีดจำกัดดู Swagger (สร้างจาก DTO อัตโนมัติ)

## Auth / บัญชี

| Method | Path | สิทธิ์ | หมายเหตุ |
|---|---|---|---|
| POST | `/auth/login` | สาธารณะ | `{ username, password }` → บัญชี + cookie; 401 = ผิด, 403 = ถูกระงับ / ล็อกชั่วคราว |
| POST | `/auth/logout` | สาธารณะ | ลบ cookie |
| GET | `/auth/me` | สาธารณะ | บัญชีที่ล็อกอิน หรือว่าง (ยังไม่ล็อกอิน) |
| GET / PATCH | `/profile` | ทุกบทบาท | แก้ได้: firstName, lastName, empId, jobTitle |
| POST | `/profile/avatar` | ทุกบทบาท | multipart `file` (JPEG/PNG/WebP ≤ 300 KB) |
| POST | `/profile/password` | ทุกบทบาท | `{ oldPassword, newPassword }` — session อื่นถูกตัด |
| GET | `/users?roles=TECHNICIAN,VIEWER` | Admin+ | เห็นเฉพาะบทบาทที่ตัวเองจัดการได้ |
| GET / PATCH / DELETE | `/users/:id` | Admin+ | Admin จัดการได้แค่ Technician / Viewer; ลบบัญชีที่มี Request ไม่ได้ (ให้ระงับ) |
| POST | `/users` | Admin+ | → `{ id }` |
| POST | `/users/:id/suspend` · `/activate` · `/reset-password` | Admin+ | |

## อุปกรณ์

| Method | Path | สิทธิ์ |
|---|---|---|
| GET | `/equipment?cat=ups` · `/equipment/:id` · `/equipment/categories` | ทุกบทบาท |
| GET | `/equipment/:id/services` · `/equipment/forms/:formType` | ทุกบทบาท |
| PATCH | `/equipment/:id` `{ model?, sn?, location? }` | Technician+ |

## Request / ปฏิทิน / แจ้งเตือน

| Method | Path | สิทธิ์ |
|---|---|---|
| GET | `/records?deviceId=&cat=` · `/records/:id` · `/records/nearest/:deviceId` · `/records/upcoming` | ทุกบทบาท |
| POST | `/records` `{ deviceId, date, service?, location?, description?, autoConfirmHours?, recurrenceUnit?, recurrenceInterval? }` → `{ id }` | Technician+ |
| PATCH | `/records/:id/request` · `/inspection` · `/service` · `/customer` | Technician+ (ตั้ง COMPLETED / SKIPPED และเปลี่ยน `date` ได้เฉพาะ `records.approve`; ส่ง `recurrenceUnit/Interval` = เปลี่ยนรอบ เริ่มชุดใหม่) |
| POST | `/records/:id/duplicate` `{ date }` → `{ id }` | Technician+ |
| POST | `/records/:id/submit` | Technician (→ PENDING_CONFIRMATION) |
| POST | `/records/:id/confirm` · `/reject` `{ note? }` · `/complete` | Admin+ |
| GET | `/records/:id/export` | ทุกบทบาท (ไฟล์ JSON) |
| DELETE | `/records/:id` | Admin+ (ลบไฟล์แนบบน NAS ด้วย) |
| GET / POST | `/my-requests` | Admin+ |
| GET | `/calendar?year=&month=&deviceId=` · `/calendar/:date?deviceId=` | ทุกบทบาท |
| GET | `/notifications` → `{ unread, items }` (ล่าสุด 50) | ทุกบทบาท — เฉพาะของตัวเอง |
| POST | `/notifications/:id/read` · `/notifications/read-all` | ทุกบทบาท |

## รอบตรวจ: คำขอเลื่อน / ข้ามรอบ

| Method | Path | สิทธิ์ |
|---|---|---|
| GET | `/records/:id/schedule-changes` | ทุกบทบาท |
| POST | `/records/:id/schedule-changes` `{ type: POSTPONE\|SKIP, toDate?, reason }` | Technician (`schedule.request`) — Admin (`schedule.review`) ยื่นเอง = อนุมัติทันที |
| GET | `/schedule-changes?status=PENDING` | ทุกบทบาท |
| POST | `/schedule-changes/:id/approve` · `/reject` `{ note? }` | Admin+ (`schedule.review`) |

- รอบตรวจตั้งที่ Request (`recurrenceUnit` DAY/WEEK/MONTH/YEAR + `recurrenceInterval`) — เมื่อ COMPLETED / SKIPPED, Worker สร้างรอบถัดไป (ผ่าน outbox) วันที่ = วันแรกของชุด + n × รอบ (ไม่ไหลตามการเลื่อน)

## Work Order

| Method | Path | สิทธิ์ |
|---|---|---|
| GET | `/work-orders?status=OPEN,ASSIGNED&equipmentId=&requestId=&assignedTo=me&q=` · `/work-orders/:id` | ทุกบทบาท |
| GET | `/work-orders/assignees` | Admin+ (`workOrders.manage`) |
| POST | `/work-orders` `{ equipmentId, requestId?, title, description?, priority?, dueDate?, assignedToId? }` → `{ id, code }` | Technician+ (`workOrders.create`; มอบหมายทันทีต้อง `workOrders.manage`) |
| PATCH | `/work-orders/:id` `{ title?, description?, priority?, dueDate? }` | Admin+ หรือผู้เปิดงานขณะยัง OPEN |
| POST | `/work-orders/:id/assign` `{ assignedToId }` | Admin+ |
| POST | `/work-orders/:id/start` · `/hold {note}` · `/request-close {repairNotes}` | ผู้รับมอบหมาย (`workOrders.work`) / Admin+ — start งานที่ยังไม่มีคนรับ = รับงานเอง |
| POST | `/work-orders/:id/approve-close` · `/reject-close {note}` · `/close {repairNotes}` · `/cancel {note}` | Admin+ (`workOrders.manage`) |
| POST | `/work-orders/:id/comments` `{ note }` | ผู้รับมอบหมาย / ผู้เปิดงาน / Admin+ |
| GET / POST / DELETE | `/work-orders/:id/attachments` · `/:kind` · `/:attachmentId` | ดู: ทุกบทบาท, แนบ/ลบ: ผู้รับมอบหมาย / ผู้เปิดงาน / Admin+ |

## Dashboard / รายงาน

| Method | Path | สิทธิ์ |
|---|---|---|
| GET | `/dashboard` | ทุกบทบาท (`dashboard.view`) |
| GET | `/reports/monthly?year=&month=&format=pdf\|xlsx` | ทุกบทบาท (`reports.export`) |
| GET | `/reports/equipment/:deviceId?from=&to=&format=pdf\|xlsx` (ไม่ระบุช่วง = ย้อนหลัง 1 ปี) | ทุกบทบาท (`reports.export`) |

## Settings

| Method | Path | สิทธิ์ |
|---|---|---|
| GET | `/notification-rules` · PUT `/notification-rules/:type` `{ enabled?, daysBefore?, recipientRoles? }` | Admin+ (`settings.notifications`) |
| GET | `/roles-permissions` · PUT `/roles-permissions/:role` `{ permissions: string[] }` | Super Admin (`settings.roles`) — สิทธิ์ที่ล็อกคงค่าเดิม |

## ไฟล์แนบ

| Method | Path | สิทธิ์ |
|---|---|---|
| GET | `/records/:id/attachments?kind=image\|file` · `/records/:id/attachments/:attachmentId` | ทุกบทบาท |
| POST | `/records/:id/attachments/:kind` (multipart `file`) | Technician+ — image: jpg/png/webp, file: ตาม `UPLOAD_FILE_EXTENSIONS` (ตรวจเนื้อไฟล์ด้วย) |
| DELETE | `/records/:id/attachments/:attachmentId` | Technician+ |

## ระบบ

| Method | Path | สิทธิ์ |
|---|---|---|
| GET | `/health` | สาธารณะ (503 ถ้า DB / Redis / NAS ใช้ไม่ได้) |
| GET | `/client-config` | ทุกบทบาท — `{ passwordMinLength, maxUploadMb, imageExtensions, fileExtensions }` จาก .env ให้หน้าเว็บตรวจก่อนส่ง |
