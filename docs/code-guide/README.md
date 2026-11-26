# คู่มืออ่านโค้ด BMS

คู่มือนี้อธิบายว่าโค้ดแต่ละไฟล์ทำอะไร มีฟังก์ชันอะไรบ้าง และเชื่อมกับไฟล์ไหน — อ่านได้โดยไม่ต้องเปิดโค้ด และใช้เป็นแผนที่ก่อนลงมือแก้โค้ด

## วิธีอ่านคู่มือ

ทุกไฟล์โค้ดมีหน้า `.md` คู่กัน อยู่ในตำแหน่งเดียวกับโค้ดจริง (ต่อท้ายด้วย `.md`) และทุกโฟลเดอร์มี `README.md` เป็นสารบัญ

| โค้ดจริง | หน้าคู่มือ |
|---|---|
| `backend/src/main.ts` | [`docs/code-guide/backend/src/main.ts.md`](backend/src/main.ts.md) |
| `frontend/src/pages/work-orders/index.tsx` | [`docs/code-guide/frontend/src/pages/work-orders/index.tsx.md`](frontend/src/pages/work-orders/index.tsx.md) |
| โฟลเดอร์ `backend/src/modules/` | [`docs/code-guide/backend/src/modules/README.md`](backend/src/modules/README.md) |

หน้าของแต่ละไฟล์มี 3 ส่วน:

1. **ไฟล์นี้ทำอะไร** — ภาพรวมเป็นภาษาคน
2. **เชื่อมกับไฟล์อื่น** — ใช้ของจากไฟล์ไหน (พร้อมชื่อสิ่งที่ใช้), ใช้ไลบรารีภายนอกอะไร และไฟล์ไหนเรียกใช้ไฟล์นี้ (กดลิงก์ไปหน้านั้นได้)
3. **ฟังก์ชัน / ส่วนประกอบในไฟล์** — ทุกฟังก์ชัน / class / method / ชนิดข้อมูล ตามลำดับในไฟล์ พร้อมเลขบรรทัด (กดแล้วไปบรรทัดนั้นในโค้ดจริง), หน้าตาของฟังก์ชัน และคำอธิบายจากคอมเมนต์ในโค้ด
   - ฟังก์ชันใน controller บอก **URL ของ API** และ **สิทธิ์ที่ต้องมี** ด้วย เช่น `POST /api/v1/work-orders` — ต้องมีสิทธิ์ `workOrders.create`
   - ไฟล์ที่ไม่ใช่ TypeScript (shell, Docker, Nginx, Prisma, `.env.example`) แสดงเป็นตาราง: ฟังก์ชัน / service / ตาราง / ค่าตั้ง พร้อมบรรทัดและคำอธิบาย

---

## 1. ภาพใหญ่ของระบบ

```mermaid
flowchart LR
    U[ผู้ใช้<br/>เบราว์เซอร์] -->|HTTP พอร์ต 80| N[Nginx<br/>container web]
    N -->|หน้าเว็บ| FE[ไฟล์หน้าเว็บ<br/>frontend/]
    N -->|/api/...| API[API<br/>backend/src/main.ts]
    API --> DB[(PostgreSQL)]
    API --> NAS[(NAS<br/>ไฟล์แนบ)]
    API -->|เขียน event ลง outbox| DB
    W[Worker<br/>backend/src/worker.ts] -->|ดึง event / งานตามเวลา| DB
    W <-->|คิวงาน| R[(Redis)]
```

| ส่วน | เปรียบเทียบ | โค้ดอยู่ที่ | container |
|---|---|---|---|
| **หน้าเว็บ (frontend)** | หน้าร้าน: สิ่งที่ผู้ใช้เห็นและกด | `frontend/` | `web` |
| **Nginx** | ประตูหน้าอาคาร: จุดเดียวที่ผู้ใช้เข้าถึง ส่งหน้าเว็บ และส่งต่อ `/api` ให้ API | `infrastructure/nginx/` | `web` |
| **API (backend)** | พนักงานหน้าเคาน์เตอร์: รับคำขอ ตรวจล็อกอินและสิทธิ์ ทำงานตามกฎ | `backend/src/` (`main.ts`) | `api` |
| **Worker** | พนักงานกะดึก: ทำงานเบื้องหลังเองโดยไม่ต้องมีคนกด เช่น สร้างแจ้งเตือน สร้างรอบตรวจถัดไป ยืนยันงานอัตโนมัติ | `backend/src/worker.ts`, `backend/src/worker/` | `worker` |
| **ฐานข้อมูล (PostgreSQL)** | ตู้เอกสาร: เก็บข้อมูลทั้งหมดถาวร | `backend/prisma/schema.prisma` (พิมพ์เขียว) | `postgres` |
| **Redis** | กระดานคิวงาน: พักงานที่รอ Worker ทำ | — | `redis` |
| **NAS** | ห้องเก็บของ: ตัวไฟล์แนบ (รูป / เอกสาร) | `backend/src/integrations/file-storage/` | — |
| **@bms/shared** | คู่มือกลางที่ทั้งหน้าร้านและหลังร้านใช้: รายการอุปกรณ์ สิทธิ์ ข้อความไทย กฎตรวจข้อมูล | `packages/shared/` | — |
| **Uptime Kuma** (ทางเลือก) | ยามเฝ้าระบบ: แจ้งเตือนเมื่อระบบล่ม / backup ไม่ผ่าน | `infrastructure/monitoring/` | `monitor` |

ตอนพัฒนา หน้าเว็บเปิดด้วย Vite (`npm run dev:web`) และใช้ **backend จำลอง** ในเบราว์เซอร์ได้ (`frontend/src/mocks/`, ตั้ง `VITE_USE_MOCK=true`) ส่วนระบบจริงต่อ backend จริงเสมอ

## 2. ศัพท์ที่จะเจอบ่อย

| คำ | ความหมายแบบง่าย |
|---|---|
| **ไฟล์ / import** | โค้ดแบ่งเป็นหลายไฟล์ ไฟล์หนึ่ง "import" ของจากอีกไฟล์มาใช้ (เหมือนอ้างอิงเอกสารอีกฉบับ) |
| **export** | ของที่ไฟล์เปิดให้ไฟล์อื่นนำไปใช้ |
| **ฟังก์ชัน** | ชุดคำสั่งที่มีชื่อ เรียกใช้ซ้ำได้ เช่น `listUsers()` ขอรายชื่อผู้ใช้ |
| **คอมเมนต์** | ข้อความอธิบายในโค้ดที่คอมพิวเตอร์ไม่สนใจ — ในโปรเจกต์นี้เขียนไว้เหนือฟังก์ชันและ export เท่านั้น และคู่มือนี้ดึงมาแสดง |
| **TypeScript (.ts / .tsx)** | ภาษาที่ใช้เขียนทั้งหน้าเว็บและ backend; `.tsx` คือไฟล์ที่มีหน้าตา (HTML) ปนอยู่ |
| **React / Component** | เครื่องมือสร้างหน้าเว็บจากชิ้นส่วน (component) เช่น ปุ่ม ตาราง แผง แล้วนำมาประกอบเป็นหน้า |
| **Route / URL** | ที่อยู่ของหน้า เช่น `/work-orders` คือหน้า Work Order |
| **API / endpoint** | ช่องบริการของ backend ที่หน้าเว็บส่งคำขอมา เช่น `GET /api/v1/work-orders` |
| **GET / POST / PATCH / DELETE** | ชนิดคำขอ: ขอดู / ขอสร้างหรือสั่งทำ / ขอแก้ / ขอลบ |
| **NestJS / Module** | เครื่องมือสร้าง backend ที่แบ่งงานเป็นโมดูล — หนึ่งโมดูลดูแลหนึ่งเรื่อง เช่น `work-orders` |
| **Controller** | พนักงานรับเรื่อง: กำหนดว่า URL ไหนเรียกฟังก์ชันอะไร แล้วส่งต่อให้ service |
| **Service** | พนักงานทำงานจริง: ใช้กฎธุรกิจ เช่น "ช่างตั้งสถานะ เสร็จสิ้น เองไม่ได้" |
| **Repository** | เจ้าหน้าที่ห้องเอกสาร: อ่าน / เขียนฐานข้อมูลให้ service |
| **DTO** | แบบฟอร์มที่กำหนดว่าคำขอต้องมีข้อมูลช่องไหน รูปแบบไหน (ไม่ผ่าน = ตอบ 400) |
| **Entity / Type** | รูปร่างของข้อมูล เช่น ผู้ใช้หนึ่งคนมี ชื่อ username บทบาท |
| **Enum** | รายการตัวเลือกตายตัว เช่น บทบาทมีได้แค่ 4 แบบ |
| **Guard** | ยามตรวจบัตร: ตรวจว่าล็อกอินแล้วและมีสิทธิ์ก่อนให้ผ่าน |
| **Decorator** | ป้ายที่ติดเหนือฟังก์ชัน (ขึ้นต้นด้วย `@`) เช่น `@Get(':id')`, `@RequirePermissions('records.edit')` |
| **Prisma / schema / migration** | เครื่องมือคุยกับฐานข้อมูล; `schema.prisma` คือพิมพ์เขียวของตาราง, migration คือคำสั่ง SQL ที่สร้าง / แก้ตารางจริง |
| **Transaction** | ชุดการเขียนฐานข้อมูลที่ "สำเร็จทั้งหมดหรือไม่เกิดเลย" |
| **Outbox / event** | บันทึกว่า "มีเรื่องเกิดขึ้น" (เช่น ช่างส่งงาน) ลงฐานข้อมูลพร้อมกับข้อมูลหลัก แล้ว Worker นำไปทำต่อ — งานไม่ตกหล่นแม้ Redis ล่มชั่วคราว |
| **BullMQ / Queue** | ระบบคิวงานบน Redis ที่ Worker ดึงงานไปทำ |
| **TanStack Query** | ตัวช่วยฝั่งหน้าเว็บที่โหลดข้อมูลจาก API เก็บไว้ และโหลดใหม่เมื่อข้อมูลเปลี่ยน |
| **Mock (ข้อมูลจำลอง)** | backend ปลอมในเบราว์เซอร์ ไว้ลองหน้าเว็บโดยไม่ต้องเปิด backend |

## 3. ตัวอย่างเส้นทางข้อมูล

### 3.1 เปิดเว็บครั้งแรก

```mermaid
flowchart TD
    A[frontend/index.html] --> B[src/main.tsx<br/>โหลดสไตล์]
    B --> C[src/App.tsx]
    C --> D[app/providers/AppProviders.tsx<br/>Query + ล็อกอิน + toast]
    D --> E[context/AuthContext.tsx<br/>ถาม GET /auth/me ว่าใครล็อกอินอยู่]
    C --> F[app/router/routes.tsx<br/>ดู URL แล้วเลือกหน้า]
    F --> P[app/router/ProtectedRoute.tsx<br/>ยังไม่ล็อกอิน → หน้า Login]
    F --> G[components/layout/AppLayout.tsx<br/>เมนูซ้าย + แถบบน]
    G --> H[pages/home/index.tsx<br/>หน้า Home]
```

### 3.2 คำขอหนึ่งเดินทางผ่าน backend อย่างไร

```mermaid
flowchart LR
    R[หน้าเว็บ<br/>api/work-orders.api.ts] -->|PATCH /api/v1/work-orders/:id| N[Nginx]
    N --> G1[guards/auth.guard.ts<br/>ตรวจ cookie ล็อกอิน]
    G1 --> G2[guards/permissions.guard.ts<br/>ตรวจสิทธิ์]
    G2 --> C[work-orders.controller.ts<br/>รับเรื่อง + ตรวจแบบฟอร์ม DTO]
    C --> S[work-orders.service.ts<br/>กฎธุรกิจ]
    S --> D[(PostgreSQL<br/>ผ่าน database/prisma.service.ts)]
    C -. error .-> F[filters/http-exception.filter.ts<br/>จัดรูปแบบข้อความ error]
```

ทุกโมดูลใน `backend/src/modules/` ใช้รูปแบบเดียวกัน: **controller → service → (repository) → ฐานข้อมูล**

### 3.3 ช่างส่งงาน → Admin ได้แจ้งเตือนในกระดิ่ง

1. ช่างกด More → "ส่งงาน (รอการยืนยัน)" ใน `frontend/src/components/detail/MoreMenu.tsx` → เรียก `submitForConfirmation` ใน `frontend/src/api/inspections.api.ts`
2. `records.controller.ts` รับคำขอ → `records.service.ts` เปลี่ยนสถานะเป็น "รอการยืนยัน" และเขียน event ลง outbox **ใน transaction เดียวกัน** (`outbox.service.ts`)
3. Worker (`worker/outbox-dispatcher.service.ts`) ดึง event ทุก 2 วินาที ส่งเข้าคิว แล้วเรียก `notification-generator.service.ts` สร้างแจ้งเตือนตามกฎ (`notification_rules`)
4. กระดิ่งของ Admin (`components/layout/NotificationBell.tsx`) โหลดใหม่ทุก 1 นาที → เห็นแจ้งเตือน → คลิกแล้วเปิดงานนั้น
5. Admin กด "ยืนยันงาน" → สถานะ "เสร็จสิ้น" → ถ้างานนี้ตั้งรอบตรวจไว้ Worker สร้างรายการของรอบถัดไปให้ (`recurrence.service.ts`)

### 3.4 Work Order (งานซ่อม)

เปิดงาน (`WorkOrderForm.tsx`) → Admin มอบหมาย → ช่างเริ่มงาน → ช่างขอปิดงานพร้อมผลการซ่อม → Admin อนุมัติปิด / ส่งกลับ — ทุกขั้นอยู่ใน `backend/src/modules/work-orders/work-orders.service.ts` และบันทึกประวัติไว้ทุกครั้ง หน้าเว็บอยู่ที่ `frontend/src/pages/work-orders/`

---

## 4. เดินดูโฟลเดอร์หลัก

### 4.1 หน้าเว็บ `frontend/src/`

| โฟลเดอร์ | มีอะไร |
|---|---|
| `main.tsx`, `App.tsx` | จุดเริ่มต้นของหน้าเว็บ |
| `app/router/` | ตาราง URL → หน้า และยามเฝ้าหน้า |
| `app/providers/` | บริการกลางที่ครอบทั้งแอป |
| `pages/` | หน้าทั้งหมด หนึ่งโฟลเดอร์ต่อหนึ่งหน้า |
| `components/` | ชิ้นส่วนที่ใช้ซ้ำ: `layout/` (เมนู แถบบน กระดิ่ง), `detail/` (แผงรายละเอียด Request), `calendar/`, `ui/` (ปุ่ม ไอคอน modal ฯลฯ) |
| `api/` | ฟังก์ชันเรียก backend หนึ่งไฟล์ต่อหนึ่งโมดูลของ backend |
| `mocks/` | backend จำลอง (ใช้ตอน `VITE_USE_MOCK=true`) |
| `hooks/`, `context/` | ตัวช่วยที่หลายหน้าใช้: สิทธิ์ ล็อกอิน toast |
| `types/`, `constants/`, `config/`, `utils/`, `schemas/` | ชนิดข้อมูล ค่าคงที่ ค่าตั้ง ตัวช่วยเล็ก ๆ กฎตรวจฟอร์ม — **สถานะแสดงเป็นภาษาไทย** |
| `index.css`, `styles/` | หน้าตา (สี ขนาด ระยะห่าง) |

**ไฟล์ api ↔ โมดูล backend**

| หน้าเว็บ `frontend/src/api/` | backend `backend/src/modules/` |
|---|---|
| `auth.api.ts` | `auth/` |
| `users.api.ts`, `profile.api.ts` | `users/` |
| `equipment.api.ts` | `equipment/` |
| `inspections.api.ts` (Request, My Request, ปฏิทิน, คำขอเลื่อน / ข้ามรอบ) | `inspection-occurrences/` |
| `attachments.api.ts` | `attachments/` |
| `work-orders.api.ts` | `work-orders/` (+ ไฟล์แนบใน `attachments/`) |
| `notifications.api.ts` | `notifications/` |
| `dashboard.api.ts` | `dashboard/` |
| `reports.api.ts` | `reports/` |
| `settings.api.ts` | `notifications/` (กฎแจ้งเตือน), `roles-permissions/` |
| `client-config.api.ts` | `client-config/` |

### 4.2 ระบบหลังบ้าน `backend/`

| โฟลเดอร์ / ไฟล์ | มีอะไร |
|---|---|
| `src/main.ts` / `src/worker.ts` | จุดเริ่มต้นของ API / Worker |
| `src/app.module.ts` | ทะเบียนโมดูลทั้งหมดของ API + ยามตรวจล็อกอินและสิทธิ์ |
| `src/modules/` | โมดูลธุรกิจ |
| `src/worker/` | งานเบื้องหลัง: ส่ง event จาก outbox, งานตั้งเวลา |
| `src/common/` | ของใช้ร่วม: guards, decorators, enums, filters, utils |
| `src/config/` | ค่าตั้งจาก `.env` และ Swagger |
| `src/database/`, `src/integrations/` | ตัวเชื่อมฐานข้อมูล และที่เก็บไฟล์บน NAS |
| `prisma/` | พิมพ์เขียวฐานข้อมูล, migration, ข้อมูลตั้งต้น |
| `test/` | ชุดทดสอบ e2e (unit test อยู่คู่กับโค้ดเป็น `*.spec.ts`) |

### 4.3 การติดตั้งและดูแลระบบ `infrastructure/`

| โฟลเดอร์ | มีอะไร |
|---|---|
| `scripts/` | `bms.sh` — คำสั่งเดียวจัดการระบบจริงทั้งหมด (init / deploy / start / backup / check …) |
| `docker/` | `docker-compose.yml` และสูตรสร้าง image |
| `nginx/` | ค่าตั้ง Nginx (ชื่อเว็บ, จำกัดความถี่, security headers) |
| `database/backup/` | backup / ตรวจ / restore ฐานข้อมูล |
| `monitoring/` | ตรวจระบบแล้วส่งผลไป Uptime Kuma (ทางเลือก) |
| `windows/` | สคริปต์สำหรับ Windows Server (ผ่าน WSL2) |

## 5. ไฟล์ที่คู่มือแสดงแค่ภาพรวม

ไฟล์ `.json` (`package.json`, `tsconfig*.json` ฯลฯ), ไฟล์ค่าตั้งของเครื่องมือ (`.prettierrc`, `.editorconfig`, `.gitignore`) มีหน้าคู่มือแต่ไม่มีรายการฟังก์ชัน — `package.json` แสดงรายการคำสั่ง `npm run` แทน ส่วนไฟล์ที่ไม่มีหน้าคู่มือ:

| ไฟล์ | เหตุผล |
|---|---|
| `package-lock.json` | สร้างอัตโนมัติ (เลขเวอร์ชันแน่นอนของทุกไลบรารี) ห้ามแก้เอง |
| `backend/src/generated/` | Prisma Client ที่สร้างอัตโนมัติจาก `schema.prisma` |
| รูป / ฟอนต์ / ไฟล์ตัวอย่าง (`frontend/src/mocks/assets/`, `backend/assets/fonts/*.ttf`) | ไม่ใช่โค้ด |
| `README.md` | คู่มือติดตั้งและใช้งาน อ่านได้โดยตรง |

## 6. อัปเดตคู่มือเมื่อโค้ดเปลี่ยน

คู่มือนี้ **สร้างจากโค้ดด้วยสคริปต์** — รายการฟังก์ชัน เลขบรรทัด URL ของ API และความเชื่อมโยงระหว่างไฟล์คำนวณใหม่ทุกครั้ง จึงไม่ล้าสมัยถ้ารันหลังแก้โค้ด

```bash
npm run docs:guide              # สร้าง / อัปเดตคู่มือทั้งหมด
npm run docs:guide -- --check   # ตรวจว่าคู่มือตรงกับโค้ด (ไม่แก้ไฟล์)
```

| อยากแก้ | แก้ที่ |
|---|---|
| คำอธิบายใต้ฟังก์ชัน | คอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง |
| "ไฟล์นี้ทำอะไร" / คำอธิบายโฟลเดอร์ | `scripts/code-guide/descriptions.json` (ไฟล์ใหม่ที่ยังไม่มีคำอธิบาย สคริปต์จะแจ้งรายชื่อ) |
| หน้าแรกนี้ | `scripts/code-guide/intro.md` |
| รูปแบบของหน้า | `scripts/code-guide/generate.mjs` |

ห้ามแก้ไฟล์ใน `docs/code-guide/` โดยตรง — จะถูกเขียนทับเมื่อรันสคริปต์ครั้งถัดไป

---

## สารบัญทั้งหมด

| โฟลเดอร์ | จำนวนไฟล์ | มีอะไร |
|---|---|---|
| [`.github/`](.github/README.md) | 1 | ค่าตั้งของ GitHub |
| [`backend/`](backend/README.md) | 144 | ระบบหลังบ้าน (NestJS) — มีสองโปรแกรมที่ใช้โค้ดชุดเดียวกัน: API (รับคำขอจากหน้าเว็บ, src/main.ts) และ Worker (งานเบื้องหลังตามเวลา / ตาม event, src/worker.ts) |
| [`frontend/`](frontend/README.md) | 144 | หน้าเว็บ (React + Vite) — build เป็นไฟล์ HTML/JS/CSS แล้วให้ Nginx ส่งให้เบราว์เซอร์ |
| [`infrastructure/`](infrastructure/README.md) | 20 | ทุกอย่างที่ใช้ติดตั้งและดูแลระบบจริง: Docker, Nginx, สคริปต์จัดการ, backup, monitoring และ Windows Server |
| [`packages/`](packages/README.md) | 8 | แพ็กเกจที่ใช้ร่วมกันใน monorepo |
| [`scripts/`](scripts/README.md) | 1 | สคริปต์ของ monorepo |

**ไฟล์ที่ root ของโปรเจกต์**

| ไฟล์ | ทำอะไร |
|---|---|
| [`.dockerignore`](.dockerignore.md) | รายชื่อไฟล์ที่ไม่ส่งเข้า Docker ตอน build image (node_modules, dist, .env, ไฟล์อัปโหลด, Prisma Client ที่สร้างอัตโนมัติ, docs) — image เล็กลงและไม่หลุด secret เข้า image |
| [`.editorconfig`](.editorconfig.md) | ค่าตั้งให้ทุก editor จัดรูปแบบไฟล์เหมือนกัน (UTF-8, เว้นวรรค 2 ช่อง, ขึ้นบรรทัดแบบ LF, ตัดช่องว่างท้ายบรรทัด) |
| [`.gitattributes`](.gitattributes.md) | บังคับให้ git เก็บไฟล์ขึ้นบรรทัดแบบ LF (ยกเว้น .ps1 ที่เป็น CRLF) — กันสคริปต์ shell พังเมื่อ clone บน Windows |
| [`.gitignore`](.gitignore.md) | รายชื่อไฟล์ที่ไม่เก็บใน git: .env ทุกชนิด (รวมค่าตั้งของระบบจริง .env.production), node_modules, ไฟล์ build และ openapi.json ที่ export |
| [`.prettierrc`](.prettierrc.md) | ค่าตั้งเครื่องมือจัดรูปแบบโค้ด Prettier (npm run format): ใช้ ' เดี่ยว, มี , ท้ายรายการ — หน้าเว็บไม่ใส่ ; และบรรทัดยาวได้ 140 ตัวอักษร |
| [`package.json`](package.json.md) | ไฟล์หลักของ monorepo: รวม 3 แพ็กเกจ (packages/shared, frontend, backend) และคำสั่งลัด เช่น npm run dev:web / dev:api / dev:worker |
| [`tsconfig.base.json`](tsconfig.base.json.md) | ค่าตั้ง TypeScript พื้นฐานที่แพ็กเกจอื่นสืบทอด |

---

คู่มือนี้สร้างจากโค้ด 325 ไฟล์ ด้วย `npm run docs:guide` — แก้คำอธิบายที่ `scripts/code-guide/` แล้วรันใหม่ อย่าแก้ไฟล์ใน `docs/code-guide/` โดยตรง
