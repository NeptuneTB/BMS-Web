# Building Maintenance System (BMS)

ระบบบำรุงรักษาอาคาร (UPS / Battery / Chiller / ระบบไฟฟ้า) — ติดตั้งแบบ On-premise, Monorepo

รายละเอียดเฉพาะส่วน:
- `frontend/CLAUDE.md` — หน้าเว็บ (ข้อตกลงด้าน UI, ข้อมูลจำลอง)
- `backend/AGENTS.md` — ข้อควรรู้ของ NestJS เวอร์ชันที่ใช้
- `docs/architecture/building-maintenance-system-architecture.md` — สถาปัตยกรรมฉบับเต็ม (อ่านก่อนออกแบบอะไรใหม่)

## โครงสร้าง

| โฟลเดอร์ | หน้าที่ |
|---|---|
| `frontend/` | React 19 + TypeScript + Vite, react-router-dom 7, TanStack Query 5 |
| `backend/` | NestJS 12 API (`src/main.ts`) + Background Worker (`src/worker.ts`) แยก process |
| `backend/prisma/` | Prisma 7 schema / migrations / seed (PostgreSQL) |
| `packages/shared/` | `@bms/shared` — ข้อมูลและกฎที่ใช้ร่วมกันทั้งสองฝั่ง (ดูหัวข้อด้านล่าง) |
| `infrastructure/docker/` | Docker Compose (PostgreSQL, Redis) + Dockerfile ของ api / worker / web |
| `infrastructure/nginx/` | Reverse proxy |
| `infrastructure/monitoring/` | Prometheus, Grafana, Loki, Alertmanager |
| `infrastructure/database/` | สคริปต์ backup / restore / check-backup + ตัวอย่าง cron (`docs/runbooks/`) |
| `docs/` | architecture + ADR, requirements (role-permission matrix, acceptance criteria, open questions), database (ERD, data dictionary, state diagrams), api, security, deployment, runbooks |

### Backend (`backend/src/`)

- `modules/` — โมดูลธุรกิจ แต่ละโมดูลมี `*.module / *.controller / *.service / *.repository.ts`
  - `auth`, `users` (เดิม accounts), `equipment` (เดิม devices), `inspection-occurrences` (Request + รอบตรวจ + คำขอเลื่อน/ข้ามรอบ + my-requests / calendar), `work-orders`, `attachments`, `notifications`, `roles-permissions`, `audit-logs`, `reports`, `dashboard`, `outbox`, `health`, `client-config`
  - ยังไม่สร้าง (รอยืนยัน): `maintenance-plans`, `inspection-templates`, `equipment-catalog`, `settings` — สร้างใหม่ตอนยืนยันแล้ว (ไม่มีไฟล์โครงค้างไว้)
  - ไม่มี `organizations` / `buildings` / `locations` (องค์กรเดียว, ตำแหน่งเป็นข้อความ) และ `data-transfer` (ไม่มี Import)
- `worker/` — `scheduler.service.ts` (งานประจำ) + `outbox-dispatcher.service.ts` (outbox → BullMQ → แจ้งเตือน / รอบถัดไป)
- `integrations/` — `file-storage` (interface เดียว; ใช้ NAS ผ่าน NFS — ไม่ใช้ Cloud, ADR-0004) — ไม่มี email (แจ้งเตือนแค่กระดิ่งบนเว็บ)
- `database/` — `PrismaService` (ต่อ DB ผ่าน `@prisma/adapter-pg`)
- `common/` — guards, decorators, permissions, filters, interceptors, pipes, dto, enums, utils
- `config/` — app / redis / storage config

## สถานะปัจจุบัน

- **Frontend**: หน้าตาม mockup + Dashboard / Work Order / คำขอเลื่อน-ข้ามรอบ / รายงาน / ตั้งค่า ต่อ backend จริงได้ (`VITE_USE_MOCK=false`) หรือใช้ข้อมูลจำลอง (`true`, ค่าเริ่มต้น — หน้าใหม่เหล่านี้แสดงข้อความ "ใช้ได้เมื่อต่อ backend จริง")
- **Backend (ทำแล้ว)**: auth (cookie HttpOnly, ล็อกบัญชีเมื่อล็อกอินผิด), users + profile, equipment (แก้ได้แค่ Model/S/N/ตำแหน่ง), Request (records / my-requests / calendar + รอการยืนยัน / ยืนยันอัตโนมัติ + รอบตรวจ + คำขอเลื่อน/ข้ามรอบ), work-orders (+ ประวัติ / ไฟล์แนบ), attachments (ไฟล์บน NAS), notifications (ตาราง + กฎตั้งค่าได้), roles-permissions (สิทธิ์ตั้งได้ในตาราง `role_permissions`), dashboard, reports (PDF / Excel), outbox, audit log, health, client-config
- **Worker**: ยืนยันอัตโนมัติทุก 5 นาที, แจ้งเตือนใกล้ถึง/เลยกำหนดทุก 15 นาที, outbox dispatcher (ทุก 2 วินาที → BullMQ queue `outbox`): แจ้งเตือนจาก event + สร้างรอบตรวจถัดไป
- **Backend (ยังไม่ทำ — รอยืนยันรายละเอียด)**: maintenance-plans, inspection-templates, ผลตรวจ checklist + อนุมัติผลตรวจ, equipment-catalog, settings (ค่าระบบอื่น), MFA — ยังไม่มีไฟล์ (ลบโครงเดิมออกแล้ว)
- **Database**: migration `init` (users, audit_logs, equipment, maintenance_requests, attachments) + `schedule_workorders_notifications` (รอบตรวจใน maintenance_requests, schedule_change_requests, work_orders, work_order_events, notifications, notification_rules, outbox_events, role_permissions; attachments เป็นของ Request หรือ Work Order)
- ตัดสินแล้ว: รวมโมดูลตาม mockup เข้าโมดูลตาม architecture (ADR-0002); ใช้กับองค์กรเดียว; ตัด Keycloak (ADR-0003); รายละเอียดดู `docs/requirements/open-questions.md`
- รอบตรวจตั้งที่ Request (ทุก N วัน/สัปดาห์/เดือน/ปี) — รอบถัดไปสร้างเมื่อรอบก่อน เสร็จสิ้น/ข้ามรอบ นับจากวันแรกของชุด; ช่างเปลี่ยนวันที่เองไม่ได้ ต้องขอเลื่อน (`docs/database/state-diagrams.md`)
- อุปกรณ์ล็อกไว้ตายตัว (รหัส / ชื่อ / หมวด — ไม่มีหน้าเพิ่ม/ลบ) แก้ได้แค่ Model / S/N / ตำแหน่ง
- ไม่มีตารางอาคาร/สถานที่ — ตำแหน่งเป็นข้อความใน Request และ Equipment; แจ้งเตือนมีแค่กระดิ่งบนเว็บ; checklist เป็น true/false; ผลตรวจ, คำขอเลื่อน/ข้ามรอบ และการปิด Work Order ต้องให้ Admin อนุมัติ; งานที่ช่างส่งเป็นสถานะ "รอการยืนยัน" (ช่างตั้ง เสร็จสิ้น เองไม่ได้) Admin ยืนยัน/ส่งกลับ หรือยืนยันอัตโนมัติตามเวลาที่ตั้งตอนสร้าง Request — แจ้งเตือนรายการนี้เห็นเฉพาะ Admin (`docs/database/state-diagrams.md`); สถานะที่แสดงบนเว็บเป็นภาษาไทยทั้งหมด
- Frontend ใช้บทบาท `SUPER_ADMIN` / `ADMIN` / `TECHNICIAN` / `VIEWER` เหมือน backend (ตารางสิทธิ์: `docs/requirements/role-permission-matrix.md` — Viewer ดูอย่างเดียว ไม่มี My Request); ไฟล์ api ตรงกับโมดูล backend: `users.api` (เดิม accounts), `equipment.api` (เดิม devices), `inspections.api` (เดิม records + my-requests + calendar)

## mockup ↔ architecture (ADR-0002)

| mockup | architecture |
|---|---|
| `accounts` | users (+ roles-permissions) |
| `devices` | equipment (+ equipment-catalog) |
| `records` | inspection-occurrences + results (my-requests อยู่ในโมดูลนี้) |
| `calendar` | มุมมองปฏิทินของ inspection-occurrences |
| Role admin L1 / admin L2 / tech / user | Super Admin / Admin / Technician / Viewer |

mockup ต้นฉบับ: `~/Documents/Projects/BMS-mockup.zip`

## รันตอน dev

เป็น npm workspaces (`packages/shared`, `frontend`, `backend`): ติดตั้งแพ็กเกจที่ root ครั้งเดียว มี `node_modules/` และ `package-lock.json` ชุดเดียวที่ root — `npm install` build `@bms/shared` ให้เอง (root postinstall)

```bash
npm install                                                          # ที่ root เท่านั้น (ห้ามรันในโฟลเดอร์ย่อย)
cp infrastructure/docker/.env.example infrastructure/docker/.env   # ใส่รหัสผ่าน
./infrastructure/scripts/dev-up.sh                                   # PostgreSQL :5432, Redis :6379
cp backend/.env.example backend/.env                                 # แก้ DATABASE_URL ให้ตรงกับ infrastructure/docker/.env
npm run prisma:migrate -w backend                                    # สร้างตาราง
SEED_DEMO_USERS=true npm run prisma:seed -w backend                  # อุปกรณ์ 17 ตัว + บัญชีทดสอบ (admin1/admin1234, tech1/tech1234, user1/user1234 ฯลฯ)
npm run dev:api                                                      # API :3000 (prefix /api/v1)
npm run dev:worker                                                   # Worker
cp frontend/.env.example frontend/.env && npm run dev:web            # Web :5173 (proxy /api -> :3000) — ตั้ง VITE_USE_MOCK=false เพื่อต่อ backend จริง
```

- เครื่องที่มี PostgreSQL / Redis ติดตั้งอยู่แล้ว: ตั้ง `POSTGRES_PORT` / `REDIS_PORT` ใน `infrastructure/docker/.env` (เช่น 5433) แล้วแก้ `DATABASE_URL` ให้ตรง
- `@bms/shared` ใช้ผ่าน `dist/` ที่ build แล้ว: `npm run dev:*` build ให้ก่อนรัน, แก้ shared ระหว่างรัน dev ให้เปิด `npm run dev:shared` (tsc --watch) ไว้อีก terminal
- Prisma Client สร้างไว้ที่ `backend/src/generated/prisma` (ไม่ commit) — `npm run prisma:generate -w backend` หลังแก้ schema (`build` ทำให้เอง)
- deploy จริง: `docs/deployment/README.md` (docker compose `--profile app`)
- เอกสาร API (Swagger): `http://localhost:3000/api/v1/docs` ตอนรัน `dev:api`; แก้ controller / DTO แล้วรัน `npm run openapi:export -w backend` อัปเดต `docs/api/openapi.json`
- แก้ `schema.prisma` แล้วรัน `npm run docs:db -w backend` อัปเดต `docs/database/erd.md` + `data-dictionary.md` (คำอธิบายมาจากคอมเมนต์ `///` ใน schema)

- เพิ่มแพ็กเกจ: `npm install <pkg> -w backend` / `-w frontend` (ห้าม `npm install` ในโฟลเดอร์ย่อย จะได้ lockfile แยก)
- คำสั่งของ backend: `npm run lint -w backend` (oxlint), `npm test -w backend` / `npm run test:e2e -w backend` (Vitest), `npm run prisma:migrate -w backend`, `npm run prisma:seed -w backend`
- ทั้งสองฝั่ง: `npm run build`, `npm run lint`, `npm run format` (prettier)
- install script ของแพ็กเกจต้องอนุญาตทีละตัวใน `allowScripts` ของ `package.json` ที่ root (`npm install-scripts approve <pkg>`)
- config ที่ใช้ร่วมกันอยู่ที่ root: `.prettierrc` (frontend ไม่มี semicolon), `tsconfig.base.json`, `.editorconfig`, `.gitignore`; `.env` และ config เฉพาะเครื่องมือ (vite, nest, prisma, eslint/oxlint, tsconfig) อยู่ในโฟลเดอร์ของแต่ละฝั่ง

## หลักการออกแบบที่ตกลงแล้ว

- Modular Monolith + Worker แยก process (ADR-0001) — ไม่ทำ microservices
- เข้าเว็บได้จาก Internet ที่ไหนก็ได้ ผ่าน HTTPS (เปิดออกนอกเฉพาะ Nginx) แต่ Server / DB / NAS อยู่ในองค์กร ไม่ขึ้น Cloud (ADR-0004, `docs/deployment/README.md`) — ความปลอดภัยด้านล็อกอินต้องเข้มเพราะเปิดสู่ Internet
- บัญชีและล็อกอินทำเองใน backend เก็บใน PostgreSQL (password เป็น bcrypt hash) — ไม่ใช้ Keycloak (ADR-0003); ห้ามมี secret ฝั่ง browser
- เวลาเก็บเป็น `TIMESTAMPTZ` (UTC) แสดงผลเป็น Asia/Bangkok
- ไฟล์แนบไม่เก็บใน DB — เก็บแค่ `storage_key` + metadata ส่วนไฟล์อยู่บน NAS ที่ต่อกับ Server ผ่าน NFS (ADR-0004)
- แยก Maintenance Plan ออกจาก Inspection Occurrence; กันสร้างซ้ำด้วย unique (`maintenancePlanId`, `scheduledAt`); รอบถัดไปนับจากวันที่กำหนด
- งานส่งแจ้งเตือน/งานเบื้องหลังใช้ Outbox pattern + idempotency

## ข้อตกลงในโค้ด

- ของที่ทั้งสองฝั่งต้องตรงกันอยู่ใน `packages/shared/src` ที่เดียว — ห้ามคัดลอกไปไว้ฝั่งใดฝั่งหนึ่ง:
  - `devices.ts` ชนิดข้อมูลอุปกรณ์ / แบบฟอร์มตรวจ, `DEVICES` 17 ตัว, `FORMS`, `serviceOptions`, `CATEGORIES`, `catLabel`, `devLabel`
  - `labels.ts` ข้อความไทยของสถานะ Request / Work Order / ความเร่งด่วน / หน่วยรอบตรวจ / บทบาท / เดือน, `fmtDate`
  - `permissions.ts` รายการสิทธิ์ + ค่าตั้งต้น, `validation.ts` กฎตรวจข้อมูล (Username, Model/S/N/ตำแหน่ง, วันที่, ขีดจำกัด)
  - `demo.ts` บัญชีทดสอบ — import จาก `@bms/shared/demo` เท่านั้น (ใช้ได้แค่ seed และ `frontend/src/mocks`)
  - shared ต้องไม่มี dependency และไม่ใช้ API ของ Node / เบราว์เซอร์; ของที่ขึ้นกับฝั่งใดฝั่งหนึ่งไม่ต้องย้าย เช่น วันที่ (backend ใช้ UTC กับคอลัมน์ @db.Date, frontend ใช้เวลาของเครื่อง), token / รหัสผ่าน, ไฟล์ / zip
- คอมเมนต์และข้อความบนหน้าจอเป็นภาษาไทย (ชื่อตัวแปร/คำศัพท์เทคนิคเป็นภาษาอังกฤษ)
- Backend: สถานะ / บทบาทใน API เป็นรหัสภาษาอังกฤษ (`PENDING_CONFIRMATION`, `SUPER_ADMIN`) — หน้าเว็บแปลงเป็นภาษาไทยที่ `frontend/src/api/status-codes.ts` (ข้อความจาก `@bms/shared`); enum ใน `common/enums` เป็น const object (ให้ seed รันด้วย Node strip-types ได้)
- Backend: controller ใหม่ใส่ `@ApiTags('...')`; คอมเมนต์ JSDoc ของ method / field ใน DTO กลายเป็นคำอธิบายใน Swagger (Nest CLI plugin ใน `nest-cli.json`) — ใช้ `@ApiFileUpload()` กับ endpoint อัปโหลดไฟล์
- Backend: ทุก endpoint ต้องล็อกอิน (global `AuthGuard`) ยกเว้นติด `@Public()`; จำกัดสิทธิ์ด้วย `@RequirePermissions('records.edit', ...)` (มีข้อใดข้อหนึ่ง) — รหัสสิทธิ์ทั้งหมดอยู่ใน `common/permissions/permissions.ts` (เพิ่มสิทธิ์ใหม่ต้องเขียน migration ใส่ค่าตั้งต้นลง `role_permissions`), ใน service ใช้ `can(actor, 'xxx')`; ห้ามเช็กบทบาทตรง ๆ; ตรวจข้อมูลเข้าด้วย DTO + class-validator; การเปลี่ยนแปลงสำคัญบันทึก `AuditLogsService.record()`; งานต่อเนื่อง (แจ้งเตือน / สร้างรอบถัดไป) เขียน `OutboxService.add(tx, ...)` ใน `$transaction` เดียวกับข้อมูล แล้วให้ Worker ทำ (handler ต้อง idempotent)
- Backend เป็น ESM: import แบบ relative ต้องลงท้าย `.ts` (tsconfig เปิด `rewriteRelativeImportExtensions` ให้ตอน build แปลงเป็น `.js`), ไม่มี `__dirname` (ใช้ `import.meta.dirname`), mock ในเทสใช้ `vi.fn()`
- ห้าม commit ไฟล์ `.env` (มีแค่ `.env.example`)
