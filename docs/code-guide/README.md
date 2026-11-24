# คู่มืออ่านโค้ด BMS สำหรับคนที่ไม่เขียนโค้ด

โฟลเดอร์นี้อธิบายว่าโค้ดแต่ละส่วนทำอะไร เชื่อมกันอย่างไร และ **อธิบายทีละบรรทัดทุกไฟล์** — อ่านได้โดยไม่ต้องมีพื้นฐานการเขียนโปรแกรม

## โครงสร้างของคู่มือ = โครงสร้างโค้ดจริง

ทุกไฟล์โค้ดมีไฟล์ `.md` คู่กัน อยู่ในตำแหน่งเดียวกับโค้ดจริง (ต่อท้ายชื่อด้วย `.md`) และทุกโฟลเดอร์มี `README.md` เป็นสารบัญ

| โค้ดจริง | คำอธิบาย |
|---|---|
| `frontend/src/main.tsx` | [`docs/code-guide/frontend/src/main.tsx.md`](frontend/src/main.tsx.md) |
| `backend/src/main.ts` | [`docs/code-guide/backend/src/main.ts.md`](backend/src/main.ts.md) |
| โฟลเดอร์ `frontend/src/pages/` | [`docs/code-guide/frontend/src/pages/README.md`](frontend/src/pages/README.md) |

ไฟล์ `.md` ของแต่ละไฟล์มี 3 ส่วน:

1. **ไฟล์นี้ทำอะไร** — ภาพรวมเป็นภาษาคน
2. **เชื่อมกับไฟล์อื่น** — ไฟล์นี้ดึงไฟล์ไหนมาใช้ และไฟล์ไหนเรียกใช้มัน (กดลิงก์ไปไฟล์นั้นได้)
3. **อธิบายทีละบรรทัด** — โค้ดจริงทีละช่วง พร้อมคำอธิบายใต้แต่ละช่วง (เลขบรรทัดตรงกับไฟล์จริง)

### เริ่มอ่านจากตรงไหน

| ส่วน | สารบัญ |
|---|---|
| หน้าเว็บ | [`frontend/`](frontend/README.md) → [`frontend/src/`](frontend/src/README.md) |
| ระบบหลังบ้าน (API + Worker) | [`backend/`](backend/README.md) → [`backend/src/`](backend/src/README.md) |
| โครงสร้างพื้นฐาน (Docker, Nginx, Monitoring) | [`infrastructure/`](infrastructure/README.md) |

---

## 1. ภาพใหญ่: ระบบมี 4 ส่วน

```mermaid
flowchart LR
    U[ผู้ใช้<br/>เปิดเว็บในเบราว์เซอร์] --> FE[หน้าเว็บ<br/>frontend/]
    FE -- ขอข้อมูล / ส่งข้อมูล --> BE[ระบบหลังบ้าน API<br/>backend/src/main.ts]
    BE -- อ่าน / เขียน --> DB[(ฐานข้อมูล<br/>PostgreSQL)]
    W[งานเบื้องหลัง Worker<br/>backend/src/worker.ts] -- อ่าน / เขียน --> DB
    W -- รับงานจากคิว --> R[(Redis<br/>ที่พักคิวงาน)]
```

| ส่วน | เปรียบเทียบ | อยู่ที่ |
|---|---|---|
| **หน้าเว็บ (frontend)** | หน้าร้าน: สิ่งที่ผู้ใช้เห็นและกด | `frontend/` |
| **API (backend)** | พนักงานหลังร้าน: รับคำขอ ตรวจสิทธิ์ ทำงานตามกฎ | `backend/src/` |
| **ฐานข้อมูล** | ตู้เก็บเอกสาร: เก็บข้อมูลทั้งหมดถาวร | PostgreSQL (เปิดด้วย `infrastructure/docker/`) |
| **Worker** | พนักงานกะดึก: ทำงานตามเวลาเองโดยไม่ต้องมีคนกด เช่น สร้างรอบตรวจล่วงหน้า แจ้งเตือนงานใกล้ถึงกำหนด | `backend/src/worker/` |

> **สถานะตอนนี้:** หน้าเว็บตาม mockup ใช้งานได้แล้ว แต่ backend ยังเป็นโครงเปล่า (มีแค่ชื่อฟังก์ชันกับคำว่า TODO)
> หน้าเว็บจึงใช้ **"backend ปลอม"** (`frontend/src/mocks/`) ที่เก็บข้อมูลไว้ในเบราว์เซอร์แทน

---

## 2. ศัพท์ที่จะเจอบ่อย

| คำ | ความหมายแบบง่าย |
|---|---|
| **ไฟล์ / import** | โค้ดแบ่งเป็นหลายไฟล์ ไฟล์หนึ่ง "import" อีกไฟล์ = หยิบของจากไฟล์นั้นมาใช้ (เหมือนอ้างอิงเอกสารอีกฉบับ) |
| **ฟังก์ชัน** | ชุดคำสั่งที่มีชื่อ เรียกใช้ซ้ำได้ เช่น `listUsers()` = ขอรายชื่อผู้ใช้ |
| **คอมเมนต์** | ข้อความอธิบายในโค้ดที่คอมพิวเตอร์ไม่สนใจ ขึ้นต้นด้วย `//`, `/* */`, `#` หรือ `<!-- -->` |
| **TypeScript (.ts / .tsx)** | ภาษาที่ใช้เขียนทั้งหน้าเว็บและ backend; `.tsx` คือไฟล์ที่มีหน้าตา (HTML) ปนอยู่ |
| **React** | เครื่องมือสร้างหน้าเว็บจาก "ชิ้นส่วน" (component) เช่น ปุ่ม ตาราง แผง แล้วนำมาประกอบเป็นหน้า |
| **Component** | ชิ้นส่วนหน้าเว็บที่ใช้ซ้ำได้ เช่น `Button.tsx` คือปุ่ม |
| **Page (หน้า)** | ชิ้นส่วนใหญ่ที่เป็นทั้งหน้า เช่น `pages/home/index.tsx` คือหน้า Home |
| **Route / URL** | ที่อยู่ของหน้า เช่น `/ups` คือหน้า UPS |
| **API / endpoint** | "ช่องบริการ" ของ backend ที่หน้าเว็บส่งคำขอมา เช่น `GET /users` = ขอรายชื่อผู้ใช้ |
| **GET / POST / PATCH / DELETE** | ชนิดคำขอ: ขอดู / ขอสร้าง / ขอแก้ / ขอลบ |
| **NestJS** | เครื่องมือสร้าง backend ที่แบ่งงานเป็น "โมดูล" |
| **Module (โมดูล)** | ห้องทำงานหนึ่งห้องของ backend เช่น โมดูล `users` ดูแลเรื่องบัญชีผู้ใช้ทั้งหมด |
| **Controller** | พนักงานรับเรื่องหน้าเคาน์เตอร์ของโมดูล: รับคำขอแล้วส่งต่อ |
| **Service** | พนักงานทำงานจริง: ใช้กฎทางธุรกิจ เช่น "ห้ามลบ Super Admin คนสุดท้าย" |
| **Repository** | เจ้าหน้าที่ห้องเก็บเอกสาร: อ่าน/เขียนฐานข้อมูลให้ service |
| **DTO** | แบบฟอร์มที่กำหนดว่าคำขอต้องมีข้อมูลช่องไหนบ้าง |
| **Entity / Type** | รูปร่างของข้อมูล เช่น ผู้ใช้หนึ่งคนมี ชื่อ, username, บทบาท |
| **Enum** | รายการตัวเลือกที่กำหนดตายตัว เช่น บทบาทมีได้แค่ 4 แบบ |
| **Guard** | ยามตรวจบัตร: ตรวจว่าล็อกอินแล้วและมีสิทธิ์ก่อนให้ผ่าน |
| **Mock (ข้อมูลจำลอง)** | backend ปลอมที่ใช้ระหว่างที่ backend จริงยังไม่เสร็จ |
| **localStorage / IndexedDB** | ที่เก็บข้อมูลในเบราว์เซอร์ของผู้ใช้เอง (ใช้กับข้อมูลจำลอง) |
| **Prisma / schema** | เครื่องมือคุยกับฐานข้อมูล; `schema.prisma` คือพิมพ์เขียวของตาราง |
| **TODO** | ป้ายบอกว่า "ยังไม่ได้ทำ" |

---

## 3. ตัวอย่างเส้นทางข้อมูล (กดแล้วเกิดอะไรขึ้น)

### 3.1 เปิดเว็บครั้งแรก

```mermaid
flowchart TD
    A[index.html] --> B[main.tsx<br/>โหลดสีและสไตล์]
    B --> C[App.tsx]
    C --> D[app/providers/AppProviders.tsx<br/>เปิดบริการกลาง]
    D --> E[context/AuthContext.tsx<br/>ถามว่าใครล็อกอินอยู่]
    C --> F[app/router/routes.tsx<br/>ดู URL แล้วเลือกหน้า]
    F --> G[components/layout/AppLayout.tsx<br/>เมนูซ้าย + แถบบน]
    G --> H[pages/home/index.tsx<br/>หน้า Home]
```

### 3.2 Admin เปิดหน้า "จัดการบัญชีช่าง"

```mermaid
sequenceDiagram
    participant U as ผู้ใช้
    participant S as Sidebar.tsx<br/>(เมนูซ้าย)
    participant P as ManageAccountsPage.tsx<br/>(หน้าจัดการบัญชี)
    participant A as api/users.api.ts
    participant M as mocks/handlers.ts<br/>(backend ปลอม)
    participant B as backend: users.controller.ts<br/>(อนาคต)

    U->>S: กด "จัดการบัญชีช่าง"
    S->>P: เปิดหน้า /manage/tech
    P->>A: listUsers(['TECHNICIAN'])
    alt ตอนนี้ (VITE_USE_MOCK=true)
        A->>M: ขอรายชื่อจากข้อมูลจำลอง
        M-->>A: รายชื่อช่าง 4 คน
    else อนาคต (ต่อ backend จริง)
        A->>B: GET /api/v1/users?role=TECHNICIAN
        B-->>A: รายชื่อจากฐานข้อมูล
    end
    A-->>P: รายชื่อ
    P-->>U: แสดงตาราง
```

### 3.3 ช่างกดอุปกรณ์ UPS 1 แล้วแก้ข้อมูล

1. `pages/ups/index.tsx` → เรียก `pages/category/CategoryPage.tsx` ให้แสดงรายการอุปกรณ์หมวด UPS
2. `CategoryPage.tsx` ขอรายการจาก `api/equipment.api.ts` (`listEquipment`)
3. กดแถว "UPS 1" → URL เปลี่ยนเป็น `/ups?device=ups-1` → `components/detail/DetailPanel.tsx` เลื่อนออกมาด้านขวา
4. `DetailPanel.tsx` โหลดข้อมูลอุปกรณ์ (`equipment.api.ts`) และงานตรวจ (`inspections.api.ts`) แล้วแบ่งแสดงเป็นส่วน ๆ ใน `components/detail/sections/`
5. กด Edit ในส่วน Request → `RequestSection.tsx` เปิดช่องแก้ → กด Save → `DetailPanel.tsx` เรียก `updateRecordSection` ใน `inspections.api.ts`
6. ปุ่ม Edit จะแสดงเฉพาะคนที่มีสิทธิ์ (ตรวจใน `hooks/usePermission.ts`)

### 3.4 ฝั่ง backend: คำขอหนึ่งเดินทางอย่างไร (เมื่อทำเสร็จ)

```mermaid
flowchart LR
    R[คำขอจากหน้าเว็บ<br/>PATCH /api/v1/users/A002] --> G[guards/<br/>ตรวจล็อกอิน + บทบาท + สิทธิ์]
    G --> C[users.controller.ts<br/>รับเรื่อง]
    C --> S[users.service.ts<br/>ตรวจกฎ เช่น ห้ามลบ Super Admin คนสุดท้าย]
    S --> P[users.repository.ts<br/>สั่งอ่าน/เขียน]
    P --> D[database/prisma.service.ts] --> DB[(PostgreSQL)]
    C -. ถ้ามี error .-> F[filters/<br/>จัดรูปแบบข้อความ error]
```

ทุกโมดูลใน `backend/src/modules/` ใช้รูปแบบเดียวกัน: **controller → service → repository → ฐานข้อมูล**

---

## 4. เดินดูโฟลเดอร์

### 4.1 หน้าเว็บ `frontend/src/`

| โฟลเดอร์ | มีอะไร | ส่งงานให้ใคร |
|---|---|---|
| `main.tsx`, `App.tsx` | จุดเริ่มต้นของหน้าเว็บ | → `app/` |
| `app/router/` | ตารางว่า URL ไหนแสดงหน้าไหน + ยามเฝ้าหน้า | → `pages/` |
| `app/providers/` | บริการกลางที่ครอบทั้งแอป (โหลดข้อมูล, ล็อกอิน) | → `context/` |
| `pages/` | หน้าทั้งหมด หนึ่งโฟลเดอร์ต่อหนึ่งหน้า | → `components/`, `api/` |
| `components/` | ชิ้นส่วนที่ใช้ซ้ำ: `layout/` (เมนู แถบบน), `detail/` (แผงขวา), `ui/` (ปุ่ม ตาราง ไอคอน), `calendar/` (ปฏิทิน) | → `api/`, `hooks/` |
| `api/` | ฟังก์ชันขอ/ส่งข้อมูล **หนึ่งไฟล์ต่อหนึ่งโมดูลของ backend** | → `mocks/` (ตอนนี้) หรือ backend (อนาคต) |
| `mocks/` | backend ปลอม + ข้อมูลตั้งต้น | — |
| `hooks/` | ตัวช่วยที่หลายหน้าใช้ เช่น สิทธิ์ (`usePermission`), ข้อความแจ้งเตือน (`useToast`) | → `context/` |
| `context/` | กล่องข้อมูลกลาง (ใครล็อกอินอยู่) | → `api/auth.api.ts` |
| `types/` | นิยามรูปร่างข้อมูล (ผู้ใช้ อุปกรณ์ งานตรวจ) — **สถานะทุกตัวเป็นภาษาไทย** | ทุกไฟล์ใช้ |
| `constants/`, `config/`, `utils/` | ค่าคงที่ ค่าตั้ง และตัวช่วยเล็ก ๆ (วันที่ ไฟล์ ชื่อแสดงผล) | ทุกไฟล์ใช้ |
| `index.css`, `styles/` | หน้าตา (สี ขนาด ระยะห่าง) | — |

**ไฟล์ api ↔ โมดูล backend**

| หน้าเว็บ `frontend/src/api/` | backend `backend/src/modules/` |
|---|---|
| `users.api.ts`, `profile.api.ts` | `users/` |
| `equipment.api.ts` | `equipment/` |
| `inspections.api.ts` (Request, My Request, ปฏิทิน, รอบตรวจ) | `inspection-occurrences/` |
| `attachments.api.ts` | `attachments/` |
| `work-orders.api.ts` | `work-orders/` |
| `auth.api.ts` | `auth/` |
| `notifications.api.ts` | `notifications/` |

### 4.2 ระบบหลังบ้าน `backend/src/`

| โฟลเดอร์ | มีอะไร |
|---|---|
| `main.ts` | เปิด API (พอร์ต 3000) |
| `app.module.ts` | ทะเบียนโมดูลทั้งหมด |
| `modules/` | โมดูลธุรกิจ แต่ละโมดูลมี controller / service / repository / dto / entities |
| `common/` | ของใช้ร่วม: ยามตรวจสิทธิ์ (`guards/`), รายการตัวเลือก (`enums/`), ตัวจัดการ error (`filters/`), ตารางสิทธิ์ (`permissions/`) |
| `database/` | ตัวเชื่อมฐานข้อมูล |
| `integrations/file-storage/` | ที่เก็บไฟล์แนบ — NAS ที่ต่อกับ Server ผ่าน NFS (ADR-0004) |
| `worker.ts`, `worker/` | งานเบื้องหลัง: สร้างรอบตรวจ แจ้งเตือน รายงาน |
| `config/` | ค่าตั้ง (พอร์ต Redis ที่เก็บไฟล์) |
| `../prisma/schema.prisma` | พิมพ์เขียวฐานข้อมูล (ยังเป็น TODO) |

### 4.3 โครงสร้างพื้นฐาน `infrastructure/`

| โฟลเดอร์ | มีอะไร |
|---|---|
| `docker/` | เปิดฐานข้อมูลและ Redis ด้วยคำสั่งเดียว + สูตรสร้างกล่องสำหรับรันจริง |
| `scripts/` | `dev-up.sh` / `dev-down.sh` เปิด-ปิดของที่ต้องใช้ตอนพัฒนา |
| `database/` | สคริปต์สำรอง/กู้ฐานข้อมูล |
| `nginx/` | ตัวรับคำขอหน้าบ้านบนเครื่องจริง |
| `monitoring/` | เครื่องมือเฝ้าดูสุขภาพระบบ (Prometheus, Grafana, Loki, Alertmanager) |

---

## 5. ไฟล์ที่ไม่มีคำอธิบายทีละบรรทัด

ไฟล์ `.json` (เช่น `package.json`, `tsconfig.json`) และไฟล์เอกสาร `.md` ไม่ได้อธิบายในคู่มือนี้:

| ไฟล์ | ใช้ทำอะไร |
|---|---|
| `package.json` | รายชื่อเครื่องมือ/ไลบรารีที่โปรเจกต์ใช้ และคำสั่งลัด (`npm run dev` ฯลฯ) |
| `package-lock.json` | เลขเวอร์ชันแน่นอนของทุกไลบรารี (สร้างอัตโนมัติ ห้ามแก้เอง) |
| `tsconfig*.json` | ค่าตั้งของ TypeScript (ตรวจโค้ดเข้มแค่ไหน แปลงโค้ดอย่างไร) |
| `nest-cli.json`, `.oxlintrc.json`, `.prettierrc` | ค่าตั้งของเครื่องมือ NestJS, ตัวตรวจโค้ด และตัวจัดรูปแบบโค้ด |
| รูป / เอกสารตัวอย่างใน `frontend/src/mocks/assets/` | ไฟล์ตัวอย่างของข้อมูลจำลอง |

## 6. ความทันสมัยของคู่มือ

- คู่มือนี้เขียนตามโค้ดบน `main` ณ commit ที่ branch นี้แตกออกมา — ถ้าโค้ดเปลี่ยนหลังจากนั้น คำอธิบายของไฟล์นั้นต้องแก้ตาม
- ในโค้ดไม่มีคอมเมนต์ของคู่มือนี้ปนอยู่ (คู่มืออยู่ในโฟลเดอร์ `docs/code-guide/` อย่างเดียว)
