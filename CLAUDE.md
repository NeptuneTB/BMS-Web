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
| `infrastructure/docker/` | Docker Compose (PostgreSQL, Redis) + Dockerfile ของ api / worker / web |
| `infrastructure/nginx/` | Reverse proxy |
| `infrastructure/monitoring/` | Prometheus, Grafana, Loki, Alertmanager |
| `infrastructure/database/` | init SQL + สคริปต์ backup / restore |
| `docs/` | architecture + ADR, requirements (role-permission matrix, acceptance criteria, open questions), database (ERD, data dictionary, state diagrams), api, security, deployment, runbooks |

### Backend (`backend/src/`)

- `modules/` — โมดูลธุรกิจ แต่ละโมดูลมี `*.module / *.controller / *.service / *.repository.ts`
  - `auth`, `users` (เดิม accounts), `equipment` (เดิม devices), `equipment-catalog`, `maintenance-plans`, `inspection-templates`, `inspection-occurrences` (รวม records / my-requests / calendar เดิม), `work-orders`, `attachments`, `notifications`, `roles-permissions`, `audit-logs`, `settings`, `reports`, `dashboard`, `health`, `outbox`, `seed`
  - ไม่มี `organizations` / `buildings` / `locations` (องค์กรเดียว, ตำแหน่งเป็นข้อความ) และ `data-transfer` (ไม่มี Import)
- `worker/` — scheduler + processors (inspection-scheduler, notification, report, file-processing) + outbox dispatcher (BullMQ บน Redis)
- `integrations/` — `file-storage` (interface เดียว; ใช้ NAS ผ่าน NFS — ไม่ใช้ Cloud, ADR-0004) — ไม่มี email (แจ้งเตือนแค่กระดิ่งบนเว็บ)
- `database/` — `PrismaService` (ต่อ DB ผ่าน `@prisma/adapter-pg`)
- `common/` — guards, decorators, permissions, filters, interceptors, pipes, dto, enums, utils
- `config/` — app / redis / storage config

## สถานะปัจจุบัน

- **Frontend**: หน้าตาม mockup ทำเสร็จแล้ว ใช้ข้อมูลจำลอง (`VITE_USE_MOCK=true`) เพราะ backend ยังไม่พร้อม; หน้าตาม architecture (buildings, work-orders, dashboard ฯลฯ) ยังเป็นโครงว่าง
- **Backend**: เป็นโครงเปล่าทั้งหมด — method ใน service มีแค่คอมเมนต์ `// TODO`
- **Database**: `schema.prisma` ยังไม่มี model (มีแค่รายชื่อ model ที่ต้องทำเป็น TODO) ยังไม่มี migration
- ตัดสินแล้ว: รวมโมดูลตาม mockup เข้าโมดูลตาม architecture (ADR-0002); ใช้กับองค์กรเดียว; ตัด Keycloak (ADR-0003); รายละเอียดดู `docs/requirements/open-questions.md`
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

เป็น npm workspaces (`frontend`, `backend`): ติดตั้งแพ็กเกจที่ root ครั้งเดียว มี `node_modules/` และ `package-lock.json` ชุดเดียวที่ root

```bash
npm install                                                          # ที่ root เท่านั้น (ห้ามรันในโฟลเดอร์ย่อย)
cp infrastructure/docker/.env.example infrastructure/docker/.env   # ใส่รหัสผ่าน
./infrastructure/scripts/dev-up.sh                                   # PostgreSQL :5432, Redis :6379
cp backend/.env.example backend/.env && npm run dev:api              # API :3000 (prefix /api/v1)
npm run dev:worker                                                   # Worker
cp frontend/.env.example frontend/.env && npm run dev:web            # Web :5173 (proxy /api -> :3000)
```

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

- คอมเมนต์และข้อความบนหน้าจอเป็นภาษาไทย (ชื่อตัวแปร/คำศัพท์เทคนิคเป็นภาษาอังกฤษ)
- Backend เป็น ESM: import แบบ relative ต้องลงท้าย `.ts` (tsconfig เปิด `rewriteRelativeImportExtensions` ให้ตอน build แปลงเป็น `.js`), ไม่มี `__dirname` (ใช้ `import.meta.dirname`), mock ในเทสใช้ `vi.fn()`
- ห้าม commit ไฟล์ `.env` (มีแค่ `.env.example`)
