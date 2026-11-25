# API Contract

- Prefix: `/api/v1` — ทุก endpoint ต้องล็อกอิน ยกเว้นที่ระบุว่า "สาธารณะ"
- ล็อกอิน: `POST /auth/login` ตั้ง cookie `bms_session` (HttpOnly) — หน้าเว็บเรียกด้วย `credentials: same-origin` ไม่ต้องแนบ token เอง
- สถานะ / บทบาท เป็นรหัสภาษาอังกฤษ (หน้าเว็บแปลงเป็นภาษาไทย): Request `PENDING / IN_PROGRESS / PENDING_CONFIRMATION / COMPLETED / CANCELLED`, บทบาท `SUPER_ADMIN / ADMIN / TECHNICIAN / VIEWER`
- วันที่ของงาน `YYYY-MM-DD`; เวลา (`createdAt`, `submittedAt`, `confirmedAt`) เป็น ms ตั้งแต่ epoch (UTC)
- Error: `{ statusCode, code, message, details?, timestamp }` — `message` เป็นภาษาไทยแสดงผู้ใช้ได้
- สิทธิ์: `docs/requirements/role-permission-matrix.md`
- OpenAPI: TODO (generate จาก @nestjs/swagger)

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
| POST | `/records` `{ deviceId, date, service?, location?, description?, autoConfirmHours? }` → `{ id }` | Technician+ |
| PATCH | `/records/:id/request` · `/inspection` · `/service` · `/customer` | Technician+ (ตั้ง COMPLETED ได้เฉพาะ Admin) |
| POST | `/records/:id/duplicate` `{ date }` → `{ id }` | Technician+ |
| POST | `/records/:id/submit` | Technician (→ PENDING_CONFIRMATION) |
| POST | `/records/:id/confirm` · `/reject` `{ note? }` · `/complete` | Admin+ |
| GET | `/records/:id/export` | ทุกบทบาท (ไฟล์ JSON) |
| DELETE | `/records/:id` | Admin+ (ลบไฟล์แนบบน NAS ด้วย) |
| GET / POST | `/my-requests` | Admin+ |
| GET | `/calendar?year=&month=&deviceId=` · `/calendar/:date?deviceId=` | ทุกบทบาท |
| GET | `/notifications` | ทุกบทบาท (รายการ รอการยืนยัน เห็นเฉพาะ Admin+) |

## ไฟล์แนบ

| Method | Path | สิทธิ์ |
|---|---|---|
| GET | `/records/:id/attachments?kind=image\|file` · `/records/:id/attachments/:attachmentId` | ทุกบทบาท |
| POST | `/records/:id/attachments/:kind` (multipart `file`) | Technician+ |
| DELETE | `/records/:id/attachments/:attachmentId` | Technician+ |

## ระบบ

| Method | Path | สิทธิ์ |
|---|---|---|
| GET | `/health` | สาธารณะ (503 ถ้า DB / Redis / NAS ใช้ไม่ได้) |
