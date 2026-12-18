# Building Maintenance System (BMS)

ระบบบำรุงรักษาอาคาร สำหรับงานตรวจ / บำรุงรักษา / ซ่อม อุปกรณ์ UPS, Battery, Chiller และระบบไฟฟ้า — ติดตั้งในองค์กร (On-premise) ใช้ผ่านเว็บเบราว์เซอร์

**เทคโนโลยี:** React 19 · NestJS · PostgreSQL 16 · Redis · Docker Compose

## สารบัญ

1. [ภาพรวมระบบ](#ภาพรวมระบบ) — สถาปัตยกรรม, การเข้าสู่ระบบ, วงจร Request / Work Order, การแจ้งเตือน
2. [ภาพรวมการใช้งาน](#ภาพรวมการใช้งาน) — เมนู, สถานะ, บทบาทและสิทธิ์, แจ้งเตือน
3. [โครงสร้างโปรเจกต์](#โครงสร้างโปรเจกต์)
4. [เริ่มต้นใช้งาน (Quick Start)](#เริ่มต้นใช้งาน-quick-start) — รันบนเครื่องนักพัฒนา
5. [ติดตั้งระบบจริง (Deployment)](#ติดตั้งระบบจริง-deployment)
   - [Ubuntu](#ubuntu--ubuntu-server) · [Windows Server](#windows-server-ผ่าน-wsl2) · [ชื่อเว็บ (Domain)](#ชื่อเว็บ-domain) · [Internet (Cloudflare Tunnel)](#เปิดสู่-internet-ผ่าน-cloudflare-tunnel)
6. [ดูแลระบบจริง (Operations)](#ดูแลระบบจริง-operations)
   - [คำสั่ง](#คำสั่ง-infrastructurescriptsbmssh) · [อัปเดตเวอร์ชัน](#อัปเดตเวอร์ชัน) · [Backup / Restore](#backup--restore) · [Monitoring + แจ้งเตือน](#monitoring--แจ้งเตือน) · [แก้ปัญหา](#แก้ปัญหา)
7. [ค่าตั้ง (Configuration)](#ค่าตั้ง-configuration)
8. [สำหรับนักพัฒนา](#สำหรับนักพัฒนา)

---

## ภาพรวมระบบ

BMS เป็นเว็บแอปสำหรับบริหารงานตรวจ / บำรุงรักษา / ซ่อม อุปกรณ์ UPS, Battery, Chiller และระบบไฟฟ้า ทำงานแบบ 3 ชั้น: **หน้าเว็บ (React)** → **API (NestJS)** → **ฐานข้อมูล (PostgreSQL)** โดยมี **worker** แยก process ทำงานเบื้องหลัง (ยืนยันอัตโนมัติ, สร้างรอบถัดไป, แจ้งเตือน) และทั้งหมดรันด้วย Docker Compose

| หน้าแรก (Home) | Dashboard |
| :---: | :---: |
| ![หน้าแรก](Simple%20pages/Screenshot%20From%202026-12-17%2008-50-26.png) | ![Dashboard](Simple%20pages/Screenshot%20From%202026-12-17%2008-50-42.png) |
| **รายละเอียด Request** | **ส่วน Customer / Report (แนบรูป-ไฟล์)** |
| ![รายละเอียด Request](Simple%20pages/Screenshot%20From%202026-12-17%2008-51-23.png) | ![Customer และ Report](Simple%20pages/Screenshot%20From%202026-12-17%2008-51-40.png) |
| **บัญชีของฉัน (My Account)** | |
| ![My Account](Simple%20pages/Screenshot%20From%202026-12-17%2008-59-57.png) | |

### 1. สถาปัตยกรรมระบบ

```mermaid
flowchart LR
    user(["ผู้ใช้<br/>(เบราว์เซอร์)"])

    subgraph access["ช่องทางเข้าถึง"]
        lan["เครือข่ายภายใน<br/>HTTP :80"]
        remote["จากภายนอก<br/>Cloudflare Tunnel / Tailscale<br/>(ทางเลือก)"]
    end

    subgraph server["Server — Docker Compose"]
        web["web<br/>Nginx + React SPA"]
        api["api<br/>NestJS /api/v1<br/>AuthGuard + PermissionsGuard"]
        worker["worker<br/>NestJS + BullMQ"]
        pg[("postgres 16<br/>ข้อมูลทั้งหมด")]
        redis[("redis 7<br/>คิวงานของ worker")]
        kuma["Uptime Kuma<br/>(ทางเลือก)"]
    end

    nas[/"ไฟล์แนบ / รูป<br/>NAS หรือโฟลเดอร์ในเครื่อง"/]
    backup["backup.sh<br/>(cron ทุกคืน)"]
    check["check.sh<br/>(cron ทุก 5 นาที)"]

    user --> lan --> web
    user -.-> remote -.-> web
    web -->|"/api"| api
    api -->|"Prisma"| pg
    api -->|"อ่าน / เขียนไฟล์"| nas
    worker -->|"Prisma"| pg
    worker <-->|"ส่งงาน / รับงาน"| redis
    backup --> pg
    backup --> nas
    check -.->|"ส่งสถานะ"| kuma
    kuma -.->|"แจ้งเตือนผู้ดูแล"| admin(["ผู้ดูแลระบบ<br/>(อีเมล / Teams / Telegram)"])
```

| ส่วนประกอบ | หน้าที่ | เก็บข้อมูลที่ |
|---|---|---|
| **web** | เสิร์ฟหน้าเว็บ และส่งต่อ `/api` ไปยัง api (HTTP พอร์ต 80) | — |
| **api** | REST API `/api/v1` — ล็อกอินด้วย cookie HttpOnly, ตรวจสิทธิ์ทุก endpoint | — |
| **worker** | ยืนยันอัตโนมัติ (ทุก 5 นาที), แจ้งเตือนใกล้ถึง / เลยกำหนด (ทุก 15 นาที), ส่งงานจากตาราง `outbox_events` (แจ้งเตือน + สร้างรอบตรวจถัดไป) | — |
| **postgres** | ข้อมูลทั้งหมด (บัญชีผู้ใช้, อุปกรณ์, Request, Work Order, แจ้งเตือน, audit log) | volume `pgdata` |
| **redis** | คิวงานของ worker เท่านั้น | volume `redisdata` |
| **ไฟล์แนบ** | ไม่เก็บในฐานข้อมูล — อยู่บนโฟลเดอร์ / NAS (`NAS_PATH`) | โฟลเดอร์ / NAS |
| **monitor** (Uptime Kuma, ทางเลือก — `MONITORING=true`) | ตรวจว่าระบบทำงาน / backup ผ่าน แล้วแจ้งเตือนผู้ดูแลทางช่องทางที่เลือก (อีเมล / Teams / Telegram ฯลฯ) | volume `kumadata` |

### 2. การเข้าสู่ระบบและตรวจสิทธิ์

```mermaid
flowchart TD
    A(["ผู้ใช้กรอก username / password"]) --> B{"บัญชีถูกล็อกอยู่?<br/>(lockedUntil)"}
    B -->|ใช่| X1["ปฏิเสธ — รอจนพ้นเวลาล็อก"]
    B -->|ไม่| C{"รหัสผ่านถูกต้อง?<br/>(bcrypt)"}
    C -->|ไม่| D["นับ failedLogins +1<br/>ครบ LOGIN_MAX_FAILURES → ล็อกชั่วคราว"]
    C -->|ใช่| E{"บัญชีใช้งานอยู่?<br/>(active)"}
    E -->|ไม่| X2["ปฏิเสธ — บัญชีถูกระงับ"]
    E -->|ใช่| F["ล้าง failedLogins<br/>ออก token เก็บใน cookie HttpOnly"]
    F --> G["ทุกคำขอถัดไป: AuthGuard"]
    G --> H{"token ถูกต้อง + active +<br/>tokenVersion ตรงกับฐานข้อมูล?"}
    H -->|ไม่| X3["401 — ต้องล็อกอินใหม่"]
    H -->|ใช่| I["โหลดสิทธิ์ของบทบาท (role_permissions)<br/>ต่ออายุ cookie ถ้า token เหลือไม่ถึงครึ่ง"]
    I --> J{"PermissionsGuard<br/>มีสิทธิ์ของ endpoint นี้?"}
    J -->|ไม่| X4["403 — ไม่มีสิทธิ์"]
    J -->|ใช่| K(["ทำงานตามคำขอ + บันทึก audit log"])
```

เปลี่ยนรหัสผ่าน / ระงับบัญชี / ลบบัญชี จะเพิ่ม `tokenVersion` ทำให้ token เก่าใช้ไม่ได้ทันที

### 3. วงจรงานตรวจ / บำรุงรักษา (Request)

```mermaid
flowchart TD
    S(["สร้าง Request<br/>(กำหนดรอบ + ยืนยันอัตโนมัติ)"]) --> P["รอดำเนินการ"]
    P -->|"ช่างเริ่มงาน"| I["กำลังดำเนินการ"]
    I -->|"ช่างส่งงาน"| W["รอการยืนยัน"]
    W -->|"Admin ยืนยัน"| C["เสร็จสิ้น"]
    W -->|"ครบเวลายืนยันอัตโนมัติ<br/>(worker ตรวจทุก 5 นาที)"| C
    W -->|"Admin ส่งกลับให้แก้"| I
    P -->|"Admin ปิดเอง (Mark as Completed)"| C
    I -->|"Admin ปิดเอง (Mark as Completed)"| C
    P -->|"ยกเลิกงาน"| X["ยกเลิก"]
    I -->|"ยกเลิกงาน"| X

    P -.->|"ช่างขอเลื่อน / ขอข้ามรอบ"| R{"Admin พิจารณา"}
    R -->|"อนุมัติเลื่อน"| P
    R -->|"อนุมัติข้ามรอบ"| K["ข้ามรอบ"]
    R -->|"ปฏิเสธ"| P

    C -->|"มีรอบตรวจ"| N["worker สร้างรอบถัดไป<br/>(นับจากวันที่กำหนด)"]
    K -->|"มีรอบตรวจ"| N
    N --> P
```

### 4. วงจรงานซ่อม (Work Order)

```mermaid
flowchart TD
    S(["เปิดงาน<br/>(เมนู Work Order หรือจาก Request)"]) --> O["เปิดงาน"]
    O -->|"Admin มอบหมาย"| A["มอบหมายแล้ว"]
    O -->|"ช่างกด เริ่มงาน (รับงานเอง)"| G["กำลังดำเนินการ"]
    A -->|"ช่างเริ่มงาน"| G
    G <-->|"พักงาน / ทำต่อ"| H["พักงาน"]
    G -->|"ช่างขอปิดงาน + กรอกผลการซ่อม"| Q["รออนุมัติปิดงาน"]
    Q -->|"Admin อนุมัติ"| D["ปิดงาน"]
    Q -->|"Admin ส่งกลับแก้ไข"| G
    O -->|"Admin ยกเลิก"| X["ยกเลิก"]
    A -->|"Admin ยกเลิก"| X
    G -->|"Admin ยกเลิก"| X
    H -->|"Admin ยกเลิก"| X
    Q -->|"Admin ยกเลิก"| X
```

ทุกขั้นตอนบันทึกเป็นประวัติ (`work_order_events`) และแนบรูป / เอกสารได้ — Work Order ปิดแล้วไม่ได้ปิด Request ที่เปิดงานนั้นให้

### 5. การแจ้งเตือนและงานเบื้องหลัง

```mermaid
flowchart LR
    subgraph trigger["ตัวกระตุ้น"]
        ev["การกระทำในระบบ<br/>ส่งงาน / ขอเลื่อน-ข้ามรอบ /<br/>มอบหมาย-ขอปิด-อนุมัติ Work Order /<br/>ปิดรอบตรวจ"]
        sch["worker scheduler<br/>• ยืนยันอัตโนมัติ ทุก 5 นาที<br/>• ตรวจใกล้ถึง / เลยกำหนด ทุก 15 นาที"]
    end

    ev -->|"transaction เดียวกับข้อมูลหลัก"| ob[("outbox_events<br/>PENDING")]
    ob -->|"outbox dispatcher<br/>claim แล้วส่งเข้าคิว"| q[("redis<br/>BullMQ")]
    q --> w["worker process<br/>(retry อัตโนมัติ)"]
    w -->|"request.round-closed"| nx["สร้างรอบตรวจถัดไป"]
    w -->|"เหตุการณ์อื่น"| gen["สร้างแจ้งเตือน<br/>ตาม notification_rules"]
    sch --> gen
    sch -->|"ครบเวลายืนยันอัตโนมัติ"| ac["ตั้งงานเป็น เสร็จสิ้น<br/>+ เขียน outbox_events"]
    ac --> ob
    gen --> nt[("notifications")]
    nt --> bell(["กระดิ่งบนเว็บ<br/>(อ่านแล้ว / ยังไม่อ่าน)"])
```

- เขียน `outbox_events` ใน transaction เดียวกับข้อมูลหลัก — งานจึงไม่หายแม้ worker ล่ม และส่งซ้ำได้ปลอดภัย
- กฎแจ้งเตือน (เปิด-ปิด, เตือนล่วงหน้ากี่วัน, ส่งถึงบทบาทไหน) ตั้งได้ที่ ตั้งค่า > กฎแจ้งเตือน

---

## ภาพรวมการใช้งาน

### เมนูหลัก

| เมนู | ทำอะไร |
|---|---|
| Home | ภาพอาคาร, ปฏิทินรวมทุกอุปกรณ์, งานที่กำลังจะมาถึง |
| UPS / Battery / Chiller / Electrical System | รายการอุปกรณ์ของหมวด → แผงรายละเอียด: Request, แบบฟอร์มตรวจ (ระบบไฟฟ้า), ลายเซ็น Service Person / Customer, รูป / เอกสาร |
| Dashboard | งานค้าง, ใกล้ถึงกำหนด, เลยกำหนด, รอยืนยัน, % ทำเสร็จ, Work Order ค้าง, งานค้างรายหมวด |
| Work Order | งานซ่อม: เปิดงาน → มอบหมาย → ทำงาน → ขอปิดงาน → Admin อนุมัติ |
| คำขอเลื่อน / ข้ามรอบ | Admin อนุมัติ / ปฏิเสธคำขอของช่าง |
| รายงาน | สรุปงานประจำเดือน, ประวัติบำรุงรักษาของอุปกรณ์ — ออกเป็น PDF หรือ Excel |
| จัดการบัญชี | ช่าง / ผู้ใช้ทั่วไป / Admin |
| ตั้งค่า | กฎแจ้งเตือน, สิทธิ์ตามบทบาท |
| My Request | Admin แจ้งงานตรวจ / บำรุงรักษา |
| กระดิ่ง (มุมขวาบน) | แจ้งเตือนของผู้ใช้แต่ละคน (อ่านแล้ว / ยังไม่อ่าน) |

อุปกรณ์มี 17 ตัว ล็อกไว้ตายตัว (ไม่มีหน้าเพิ่ม / ลบ) — แก้ได้แค่ Model / S/N / ตำแหน่ง

### Request (งานตรวจ / บำรุงรักษาตามแผน)

| สถานะ | ความหมาย |
|---|---|
| รอดำเนินการ | สร้างแล้ว ยังไม่เริ่ม |
| กำลังดำเนินการ | ช่างกำลังทำ / Admin ส่งกลับให้แก้ |
| รอการยืนยัน | ช่างส่งงานแล้ว รอ Admin ยืนยัน |
| เสร็จสิ้น | Admin ยืนยัน / ยืนยันอัตโนมัติ / Admin ปิดเอง (Mark as Completed) |
| ยกเลิก | ยกเลิกงาน |
| ข้ามรอบ | Admin อนุมัติคำขอข้ามรอบ |

- **ยืนยันอัตโนมัติ**: ตอนสร้าง Request เลือกได้ว่าหลังช่างส่งงานกี่ชั่วโมง / วัน ระบบจะยืนยันเป็น เสร็จสิ้น เอง
- **รอบตรวจ**: ตั้งได้ ทุก N วัน / สัปดาห์ / เดือน / ปี — เมื่อรอบนี้ เสร็จสิ้น หรือ ข้ามรอบ ระบบสร้างรอบถัดไปให้ นับจากวันที่กำหนด (ไม่ใช่วันที่ทำเสร็จ)
- **เลื่อน / ข้ามรอบ**: ช่างเปลี่ยนวันที่เองไม่ได้ ต้องกด More → ขอเลื่อนรอบ / ขอข้ามรอบ พร้อมเหตุผล ให้ Admin อนุมัติ (Admin ทำได้ทันที)
- ช่างตั้งสถานะ เสร็จสิ้น เองไม่ได้ ต้องส่งงานเป็น รอการยืนยัน

### Work Order (งานซ่อมเมื่อพบปัญหา)

`เปิดงาน → มอบหมายแล้ว → กำลังดำเนินการ ⇄ พักงาน → รออนุมัติปิดงาน → ปิดงาน` (หรือ ยกเลิก)

- เปิดจากเมนู Work Order หรือจาก More → "เปิด Work Order" ในแผงรายละเอียดของ Request (ลิงก์กลับไปที่ Request)
- งานที่ยังไม่มีคนรับ ช่างกด "เริ่มงาน" = รับงานเอง
- ขอปิดงานต้องกรอกผลการซ่อม → Admin อนุมัติ หรือส่งกลับแก้ไข
- ทุกขั้นตอนเก็บเป็นประวัติ + แนบรูป / เอกสารได้
- Work Order ปิดแล้ว **ไม่ได้** ปิด Request ที่เปิดงานนั้นให้ — Request ต้องส่งงาน / ยืนยันแยก

### บทบาทและสิทธิ์ (ค่าตั้งต้น)

ทุกบทบาทที่ล็อกอินดูอุปกรณ์ / Request / ปฏิทิน / Work Order ได้ — Super Admin ปรับสิทธิ์ได้ที่ ตั้งค่า > สิทธิ์ตามบทบาท

| สิทธิ์ | Super Admin | Admin | Technician | Viewer |
|---|:---:|:---:|:---:|:---:|
| แก้ไข Request / แบบฟอร์มตรวจ / ลายเซ็น / ไฟล์แนบ | ✓ | ✓ | ✓ | |
| ส่งงานเป็น รอการยืนยัน | | | ✓ | |
| ยืนยัน / ส่งกลับงาน, ตั้ง เสร็จสิ้น, เปลี่ยนวันที่โดยตรง | ✓ | ✓ | | |
| ลบ Request, My Request | ✓ | ✓ | | |
| ขอเลื่อน / ข้ามรอบ | | | ✓ | |
| อนุมัติคำขอเลื่อน / ข้ามรอบ | ✓ | ✓ | | |
| เปิด Work Order / ทำงานที่ได้รับมอบหมาย | ✓ | ✓ | ✓ | |
| มอบหมาย / ยกเลิก / อนุมัติปิด Work Order | ✓ | ✓ | | |
| Dashboard, ออกรายงาน | ✓ | ✓ | ✓ | ✓ |
| จัดการบัญชีช่าง / ผู้ใช้ทั่วไป | ✓ | ✓ | | |
| จัดการบัญชี Admin, ตั้งสิทธิ์ตามบทบาท (ล็อก) | ✓ | | | |
| ตั้งกฎแจ้งเตือน | ✓ | ✓ | | |

### แจ้งเตือน

มีแค่กระดิ่งบนเว็บ (ไม่มีอีเมล / LINE) — กฎตั้งได้ที่ ตั้งค่า > กฎแจ้งเตือน (เปิด-ปิด, เตือนล่วงหน้ากี่วัน, ส่งถึงบทบาทไหน)

ใกล้ถึงกำหนด / เลยกำหนด · งานรอการยืนยัน · คำขอเลื่อน / ข้ามรอบ และผลพิจารณา · ได้รับมอบหมาย Work Order · Work Order ขอปิด / ปิด / ส่งกลับ / ยกเลิก

---

## โครงสร้างโปรเจกต์

```
frontend/                 React 19 + TypeScript + Vite (หน้าเว็บ)
backend/                  NestJS 12: API (src/main.ts) + Worker (src/worker.ts) แยก process
  prisma/                 schema / migrations / seed (PostgreSQL, Prisma 7)
  assets/fonts/           ฟอนต์ไทย Sarabun สำหรับรายงาน PDF
packages/shared/          @bms/shared — ข้อมูลและกฎที่ใช้ร่วมกันทั้งสองฝั่ง
infrastructure/
  docker/                 docker-compose.yml + Dockerfile ของ api / worker / web
  nginx/                  reverse proxy (HTTP พอร์ต 80)
  scripts/                bms.sh (จัดการระบบจริง), create-admin.sh, dev-up.sh / dev-down.sh
  database/backup/        backup.sh / restore.sh / check-backup.sh + ตัวอย่าง cron
  windows/                start-bms.ps1 (เปิดระบบใน WSL ตอน Windows Server บูต)
  monitoring/             check.sh (ตรวจระบบทุก 5 นาที) + _push.sh (ส่งสถานะไป Uptime Kuma)
scripts/                  build-shared.mjs (build @bms/shared หลัง npm install)
```

ส่วนประกอบตอนรันจริงและการทำงานร่วมกัน ดูที่ [ภาพรวมระบบ](#ภาพรวมระบบ)

---

## เริ่มต้นใช้งาน (Quick Start)

ต้องมี: Node.js 26 (รุ่นเดียวกับ Docker image), Docker + Docker Compose, Git

```bash
npm install                                                          # ที่ root เท่านั้น (npm workspaces) — build @bms/shared ให้เอง
cp infrastructure/docker/.env.example infrastructure/docker/.env     # ใส่ POSTGRES_PASSWORD
./infrastructure/scripts/dev-up.sh                                   # PostgreSQL + Redis (ใน Docker)
cp backend/.env.example backend/.env                                 # แก้ DATABASE_URL ให้รหัสผ่าน / พอร์ตตรงกับข้างบน
npm run prisma:migrate -w backend                                    # สร้างตาราง
SEED_DEMO_USERS=true npm run prisma:seed -w backend                  # อุปกรณ์ 17 ตัว + บัญชีทดสอบ
npm run dev:api                                                      # API :3000 — terminal 1
npm run dev:worker                                                   # Worker — terminal 2
cp frontend/.env.example frontend/.env                               # VITE_USE_MOCK=false = ต่อ backend จริง
npm run dev:web                                                      # หน้าเว็บ http://localhost:5173 — terminal 3
```

- บัญชีทดสอบ (เฉพาะ dev): `admin1` (Super Admin), `admin2`–`admin3` / `admin1234` · `tech1`–`tech4` / `tech1234` · `user1`–`user4` / `user1234`
- `VITE_USE_MOCK=true` (ค่าเริ่มต้น) = ใช้ข้อมูลจำลองในเบราว์เซอร์ ไม่ต้องรัน backend (หน้า Dashboard / Work Order / รายงาน / ตั้งค่า ใช้ไม่ได้)
- เครื่องที่มี PostgreSQL / Redis อยู่แล้ว: ตั้ง `POSTGRES_PORT` / `REDIS_PORT` ใน `infrastructure/docker/.env` (เช่น 5433) แล้วแก้ `DATABASE_URL`
- เอกสาร API (Swagger): http://localhost:3000/api/v1/docs (ปิดบนระบบจริง)
- ปิด PostgreSQL / Redis: `./infrastructure/scripts/dev-down.sh`

---

## ติดตั้งระบบจริง (Deployment)

ระบบจริงรันด้วย Docker ทั้งหมด (api, worker, web, postgres, redis) จัดการด้วย `infrastructure/scripts/bms.sh` — ขั้นตอนเหมือนกันทั้ง Ubuntu และ Windows Server (ใน WSL)

**ความต้องการขั้นต่ำ**: CPU 2 core, RAM 4 GB (แนะนำ 8 GB), ดิสก์ 20 GB + พื้นที่ไฟล์แนบ (ประมาณรูปละ ~3 MB), เครื่อง build ครั้งแรกต้องต่อ Internet (ดาวน์โหลด image / แพ็กเกจ)

> **ในเครือข่ายภายในเป็น HTTP**: ตัว Server ไม่ทำ HTTPS เอง รหัสผ่านและข้อมูลที่วิ่งในแลนจึงไม่ถูกเข้ารหัส — ถ้าจะให้ใช้จาก Internet ให้ใช้ [Cloudflare Tunnel](#เปิดสู่-internet-ผ่าน-cloudflare-tunnel) (HTTPS ที่ Cloudflare) หรือเข้าผ่าน VPN โดยใช้ Tailscale **ห้ามเปิดพอร์ตของ Server ออก Internet ตรงๆ**

### Ubuntu / Ubuntu Server

ทดสอบแล้วบน Ubuntu (Docker Engine 29)

```bash
# 1) Docker Engine + Git
sudo apt update && sudo apt install -y git openssl curl
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER        # ออกจากระบบแล้วเข้าใหม่ 1 ครั้ง

# 2) โค้ด
sudo mkdir -p /opt/bms && sudo chown $USER: /opt/bms
git clone <URL ของ repo> /opt/bms && cd /opt/bms

# 3) ที่เก็บไฟล์แนบ (NAS) — เลือกแบบใดแบบหนึ่ง แล้วใช้ path นี้ตอน init
#    NFS:  sudo apt install -y nfs-common
#          echo '<NAS>:/export/bms /mnt/nas/bms-files nfs defaults,_netdev 0 0' | sudo tee -a /etc/fstab
#    SMB:  sudo apt install -y cifs-utils   (ดูตัวอย่าง fstab ใน Windows Server ข้อ 6)
#    ไม่มี NAS: ใช้โฟลเดอร์ในเครื่อง เช่น /srv/bms-files
sudo mkdir -p /mnt/nas/bms-files && sudo mount -a
sudo chown 1000:1000 /mnt/nas/bms-files      # container รันเป็น uid 1000
sudo mkdir -p /srv/backup/bms && sudo chown $USER: /srv/backup/bms

# 4) ค่าตั้ง + ติดตั้ง
infrastructure/scripts/bms.sh init           # ถามชื่อเว็บ / path ไฟล์แนบ / พอร์ต / ที่เก็บ backup — สุ่มรหัสผ่าน / secret ให้
infrastructure/scripts/bms.sh deploy         # build + migrate + ใส่อุปกรณ์ + เปิดระบบ (ครั้งแรก 5–15 นาที)
infrastructure/scripts/bms.sh create-admin   # Super Admin คนแรก (รหัสผ่าน ≥ 12 ตัวอักษร)

# 5) firewall (ถ้าเปิด ufw) — เปิดเฉพาะพอร์ตเว็บ
sudo ufw allow 80/tcp

# 6) backup ทุกคืน (crontab -e)
30 2 * * * /opt/bms/infrastructure/scripts/bms.sh backup >> /srv/backup/bms/backup.log 2>&1
#    + ถ้าเปิด Monitoring: ตรวจระบบทุก 5 นาที
*/5 * * * * /opt/bms/infrastructure/scripts/bms.sh check > /dev/null 2>&1

# 7) (ทางเลือก) ตั้งแจ้งเตือน — ดูหัวข้อ Monitoring + แจ้งเตือน
```

เปิดเว็บที่ `http://<IP ของ Server>` — ระบบเปิดเองหลังรีบูต (Docker เปิดตอนบูต + container ตั้ง `restart: unless-stopped`)

### Windows Server (ผ่าน WSL2)

Docker Desktop ไม่รองรับ Windows Server จึงรัน Ubuntu ใน WSL2 แล้วติดตั้ง Docker Engine ข้างใน — ใช้ Windows Server 2022 (อัปเดตล่าสุด) หรือ 2025

> ขั้นตอนส่วน Windows ยังไม่ได้ทดสอบบน Windows Server จริง (ทดสอบเฉพาะส่วนที่รันใน Ubuntu) — ควรลองบนเครื่องทดสอบก่อน

1. **ติดตั้ง WSL + Ubuntu** (PowerShell แบบ Administrator) แล้วรีสตาร์ท:
   ```powershell
   wsl --install -d Ubuntu-24.04
   wsl -l -v                        # ดูชื่อ distro (ใช้ในข้อ 7)
   ```
2. **เปิด systemd ใน Ubuntu** (Docker / cron ต้องใช้) — ในหน้าต่าง Ubuntu:
   ```bash
   printf '[boot]\nsystemd=true\n' | sudo tee /etc/wsl.conf
   ```
   แล้วใน PowerShell: `wsl --shutdown` และเปิด Ubuntu ใหม่
3. **ตั้งค่า WSL** — สร้างไฟล์ `C:\Users\<ผู้ใช้>\.wslconfig`:
   ```ini
   [wsl2]
   memory=8GB
   # Windows Server 2025: ให้ WSL ใช้ IP เดียวกับ Windows (ไม่ต้องส่งต่อพอร์ต) — 2022 ไม่รองรับ ให้ลบบรรทัดนี้
   networkingMode=mirrored
   ```
   แล้ว `wsl --shutdown`
4. **ติดตั้ง Docker / โค้ด / ค่าตั้ง** — ทำตาม [Ubuntu](#ubuntu--ubuntu-server) ข้อ 1–4 ในหน้าต่าง Ubuntu
   - เก็บโค้ดในระบบไฟล์ของ Ubuntu (เช่น `/opt/bms`) **ไม่ใช่** `/mnt/c/...` (ช้ามาก)
   - clone บน Windows แล้วคัดลอกเข้าไปก็ได้ — repo บังคับ LF ไว้แล้ว สคริปต์จึงรันได้
   - ฐานข้อมูล / image อยู่ในดิสก์เสมือนของ WSL (บนไดรฟ์ C:)
5. **พอร์ตเว็บควรเป็น 80** (ตอบตอน `bms.sh init`) — ถ้า IIS ใช้พอร์ต 80 อยู่ ให้ใช้พอร์ตอื่น เช่น 8080
6. **ไฟล์แนบบน NAS แบบ SMB (Windows share)** — ใน Ubuntu:
   ```bash
   sudo apt install -y cifs-utils
   printf 'username=<ผู้ใช้ NAS>\npassword=<รหัสผ่าน>\n' | sudo tee /root/.smb-bms && sudo chmod 600 /root/.smb-bms
   echo '//<NAS>/<share> /mnt/nas/bms-files cifs credentials=/root/.smb-bms,uid=1000,gid=1000,file_mode=0660,dir_mode=0770,_netdev 0 0' | sudo tee -a /etc/fstab
   sudo mkdir -p /mnt/nas/bms-files && sudo mount -a
   ```
7. **เปิดเองตอน Windows บูต** — คัดลอก `infrastructure\windows\start-bms.ps1` ไปไว้ที่ `C:\bms\` (เปิดได้จาก `\\wsl$\Ubuntu-24.04\opt\bms\infrastructure\windows\`) แล้วสร้าง Task Scheduler:
   - Trigger: At startup
   - Run whether user is logged on or not + Run with highest privileges (ใช้บัญชีที่ติดตั้ง WSL)
   - Action: `powershell.exe -ExecutionPolicy Bypass -File C:\bms\start-bms.ps1 -Distro Ubuntu-24.04 -WebPort 80`
   - Settings: ยกเลิก "Stop the task if it runs longer than" (สคริปต์ค้าง WSL ไว้ไม่ให้ปิดตัวเอง)

   สคริปต์จะ: เปิด Docker ใน WSL → ส่งต่อพอร์ตเว็บจาก Windows เข้า WSL (เมื่อไม่ได้ใช้ mirrored) → เปิด Windows Firewall พอร์ตเว็บ → ค้าง WSL ไว้
8. **backup (+ ตรวจระบบ ถ้าเปิด Monitoring)** — ใน Ubuntu: `sudo systemctl enable --now cron` แล้ว `crontab -e` ใส่บรรทัดเดียวกับ Ubuntu ข้อ 6
9. **(ทางเลือก) ตั้งแจ้งเตือน** — ดูหัวข้อ [Monitoring + แจ้งเตือน](#monitoring--แจ้งเตือน) (เปิดหน้า Uptime Kuma ได้ที่ `http://localhost:3001` บน Windows Server)

เปิดเว็บที่ `http://<IP ของ Windows Server>` (จากเครื่องอื่นในเครือข่าย)

### ชื่อเว็บ (Domain)

ให้ผู้ใช้เปิด `http://bms.company.local` แทน IP ของ Server — เข้าทาง IP ยังได้เหมือนเดิม

1. **ตั้งชื่อในระบบ**: ตอบชื่อตอน `bms.sh init` หรือแก้ไฟล์ค่าตั้งที่มีอยู่แล้ว
   - `infrastructure/docker/.env.production`: `DOMAIN=bms.company.local`
   - `backend/.env.production`: `CORS_ORIGIN=http://bms.company.local` (ใส่ `:พอร์ต` ถ้า `WEB_PORT` ไม่ใช่ 80)
   - แล้ว `bms.sh start` (สร้าง container web ใหม่ด้วยชื่อใหม่ — `restart` ไม่อ่านค่าใหม่) และ `bms.sh restart api`
2. **ให้ชื่อชี้มาที่ Server (DNS)** — เลือกอย่างใดอย่างหนึ่ง:
   - **DNS ขององค์กร** (แนะนำ): เพิ่ม A record `bms.company.local → <IP ของ Server>` เช่นใน Windows Server: DNS Manager → Forward Lookup Zones → โซนขององค์กร → New Host (A)
   - **Router / Firewall** ที่มี DNS ในตัว: เพิ่ม Static DNS / Host override
   - **ทดลองบางเครื่อง**: แก้ไฟล์ hosts ของเครื่องผู้ใช้ — Windows `C:\Windows\System32\drivers\etc\hosts`, Linux / macOS `/etc/hosts`: `<IP ของ Server>  bms.company.local`
3. Server ควรใช้ **IP คงที่** ไม่อย่างนั้น DNS จะชี้ผิดเมื่อ IP เปลี่ยน — ดู [เมื่อ IP ของ Server เปลี่ยน](#เมื่อ-ip-ของ-server-เปลี่ยน)
4. ตรวจ: `nslookup bms.company.local` จากเครื่องผู้ใช้ ต้องได้ IP ของ Server แล้วเปิด `http://bms.company.local`

ชื่อที่ลงท้าย `.local` บางเครือข่ายสงวนไว้ให้ mDNS — ถ้ามีปัญหาให้ใช้ชื่อในโดเมนขององค์กร เช่น `bms.corp.company.co.th`

#### เมื่อ IP ของ Server เปลี่ยน

ระบบไม่ได้ผูกกับ IP (Nginx รับทุกชื่อ / IP, `CORS_ORIGIN` ใช้ชื่อเว็บ) — **ไม่ต้องแก้ไฟล์ค่าตั้งหรือรันคำสั่งใหม่** แค่ให้ชื่อชี้ไป IP ที่ถูก เลือกอย่างใดอย่างหนึ่ง (เรียงจากแนะนำ):

| วิธี | ทำที่ไหน | หมายเหตุ |
|---|---|---|
| **ล็อก IP ไม่ให้เปลี่ยน** — DHCP reservation (ผูก MAC ของ Server กับ IP) | Router / DHCP Server | ดีที่สุด ทำครั้งเดียวจบ DNS ไม่ต้องแก้อีก |
| ตั้ง **Static IP** ในเครื่อง Server (นอกช่วงที่ DHCP แจก) | Ubuntu: netplan (`/etc/netplan/*.yaml`) · Windows: Network adapter → IPv4 → Use the following IP address | ต้องเลือก IP ที่ไม่ชนเครื่องอื่น |
| **Dynamic DNS ของ Windows / Active Directory** — Server ที่ join domain ลงชื่อตัวเองใน DNS อัตโนมัติ แล้วเพิ่ม CNAME `bms → <ชื่อเครื่อง Server>` | DNS Manager → New Alias (CNAME) | IP เปลี่ยน → record ของเครื่องอัปเดตเอง ชื่อ `bms` ตามไปด้วย |
| แก้ A record เอง (`bms.company.local → IP ใหม่`) | DNS Manager / Router | ต้องทำทุกครั้งที่ IP เปลี่ยน, เครื่องผู้ใช้อาจจำค่าเก่า → `ipconfig /flushdns` |
| ใช้ **Tailscale** — IP `100.x` และชื่อ MagicDNS ของเครื่องไม่เปลี่ยนตาม IP ในแลน | เข้าผ่าน VPN ด้วย Tailscale | ผู้ใช้ทุกเครื่องต้องลง Tailscale |

ถ้าใช้ไฟล์ hosts ทดลองไว้ ต้องแก้ IP ในไฟล์ hosts ของทุกเครื่องด้วย

### เปิดสู่ Internet ผ่าน Cloudflare Tunnel

ให้ผู้ใช้ภายนอกเปิด `https://bms.company.co.th` ได้ **โดยไม่ต้องเปิดพอร์ต / ไม่ต้องมี Public IP / ไม่ต้องทำ HTTPS บน Server เอง** — container `tunnel` (cloudflared) เปิดการเชื่อมต่อ**ขาออก**ไปหา Cloudflare แล้ว Cloudflare ส่งคำขอของผู้ใช้ย้อนเข้ามาทางอุโมงค์นั้น ส่วนทางเข้าในแลน (`http://<IP ของ Server>`) **ใช้ได้ตามเดิม**

```
ผู้ใช้ภายนอก ──HTTPS──► Cloudflare ◄──อุโมงค์ขาออก── tunnel ──HTTP:8080──► web (Nginx) ──► api
ผู้ใช้ในแลน  ──HTTP:80─────────────────────────────────────────────────────► web (Nginx) ──► api
```

เป็นทางเลือก (ปิดไว้ตามค่าเริ่มต้น) — เปิดด้วย `TUNNEL=true`

**สิ่งที่ต้องมี**: ชื่อโดเมนจริงที่ย้าย nameserver ไปอยู่ใน Cloudflare (ฟรี) เช่น `company.co.th`, บัญชี Cloudflare (แผน Free ใช้ Tunnel ได้), Server ออก Internet ได้

**ขั้นตอน**

1. **สร้าง Tunnel** ที่ Cloudflare → Zero Trust → Networks → Tunnels → Create a tunnel → เลือก Cloudflared → ตั้งชื่อ เช่น `bms` → คัดลอก **token** (ชื่อเมนูอาจต่างไปเล็กน้อยตามเวอร์ชันของ Cloudflare)
2. **ตั้งปลายทาง (Public hostname)** ของ Tunnel นั้น: Subdomain `bms`, Domain `company.co.th`, Service Type `HTTP`, URL **`web:8080`** (Cloudflare สร้าง DNS ให้เอง)
3. **เปิดบน Server**
   - ติดตั้งใหม่: `bms.sh init` ตอบ `y` ที่ข้อ Cloudflare Tunnel แล้วใส่ชื่อเว็บบน Internet กับ token
   - ใช้งานอยู่แล้ว: `git pull` → `bms.sh deploy` (Nginx ต้องมีทางเข้า 8080) แล้วแก้ 2 ไฟล์
     - `infrastructure/docker/.env.production`: `TUNNEL=true` และ `TUNNEL_TOKEN=<token>`
     - `backend/.env.production`: `CORS_ORIGIN=http://<IP หรือชื่อในแลน>,https://bms.company.co.th` และ `COOKIE_SECURE=auto`
     - แล้ว `bms.sh stop` และ `bms.sh start`
4. **ตรวจ**: `bms.sh logs tunnel` ต้องเห็น `Registered tunnel connection` → เปิด `https://bms.company.co.th` จากนอกแลน และ `http://<IP ของ Server>` จากในแลน ต้องล็อกอินได้ทั้งสองทาง

**ที่ระบบจัดการให้เมื่อเปิด Tunnel**

| เรื่อง | ทำงานอย่างไร |
|---|---|
| ทางเข้า | Nginx มีสองทางเข้า: พอร์ต 80 (แลน) และพอร์ต 8080 (เฉพาะ container `tunnel` — ไม่เปิดออกนอก Docker) |
| IP ของผู้ใช้ | ทางเข้า 8080 อ่านจาก header `CF-Connecting-IP` — ทำให้ rate limit ล็อกอิน (5 ครั้ง/นาที) และการล็อกบัญชีนับ**รายคน** ไม่ใช่นับรวมทั้งองค์กร · ทางเข้า 80 **ไม่เชื่อ** header นี้ จึงปลอม IP เลี่ยง limit ไม่ได้ |
| cookie ล็อกอิน | `COOKIE_SECURE=auto`: เข้าทาง HTTPS (Cloudflare) = `Secure`, เข้าทาง HTTP ในแลน = ไม่ `Secure` (ไม่งั้นล็อกอินทางแลนไม่ติด) |
| HSTS | ส่งเฉพาะทางเข้า Tunnel (1 ปี) — ไม่กระทบการเข้าทาง IP ในแลน |

**ความปลอดภัยที่ควรเพิ่ม** (เพราะเปิดให้คนทั่วโลกเข้าถึงได้)

- **Cloudflare Access** (Zero Trust → Access → Applications → Self-hosted): ใส่ด่านยืนยันตัวตนก่อนถึงหน้าเว็บ เช่น ส่งรหัสเข้าอีเมลองค์กร (ฟรีถึง 50 คน) — ช่วยมากเพราะระบบยังไม่มี MFA
- **WAF / Rate limiting rules** ของ Cloudflare: กันบอทและการเดารหัสผ่านก่อนถึง Server
- Super Admin / Admin ใช้รหัสผ่านยาว, ลบบัญชีที่ไม่ใช้, `SEED_DEMO_USERS=false`, อัปเดต OS / Docker สม่ำเสมอ
- ตั้งแจ้งเตือนใน Uptime Kuma ([Monitoring + แจ้งเตือน](#monitoring--แจ้งเตือน)) — `bms.sh check` ตรวจ container `tunnel` ด้วยเมื่อเปิดอยู่

ที่มีอยู่แล้วในระบบ: ล็อกบัญชีเมื่อใส่รหัสผิด 5 ครั้ง, Nginx จำกัดความถี่การล็อกอิน, cookie HttpOnly + SameSite=Strict, security headers, ตรวจเนื้อไฟล์ที่อัปโหลด, ปิด Swagger, ฐานข้อมูล / Redis ไม่เปิดออกนอกเครื่อง

**ข้อควรรู้**

- Cloudflare **ถอดรหัส HTTPS ที่ปลายทางของเขา** จึงเห็นข้อมูลที่วิ่งผ่าน (รวมรหัสผ่านตอนล็อกอิน) — ถ้าองค์กรรับไม่ได้ ใช้ VPN (Tailscale) แทน
- คนนอกแลนเข้าไม่ได้เมื่อ Cloudflare ล่มหรืออินเทอร์เน็ตของ Server ขาด (ในแลนเข้าทาง IP ได้ตามปกติ)
- ทางในแลนยังเป็น HTTP ไม่เข้ารหัสเหมือนเดิม
- แผน Free: ส่งไฟล์ได้ครั้งละไม่เกิน 100 MB (ระบบจำกัดที่ 25 MB อยู่แล้ว) และคำขอที่นานเกิน 100 วินาทีจะถูกตัด
- เลิกใช้: ตั้ง `TUNNEL=false` แล้ว `bms.sh start` (เอา container ออก) และลบ Tunnel ในหน้า Cloudflare — เบราว์เซอร์ที่เคยเข้าชื่อนั้นจะจำว่าต้องใช้ HTTPS (HSTS) ได้นานสูงสุด 1 ปี
- เปิดพอร์ตออก Internet เองพร้อมทำ HTTPS ที่ Server (Let's Encrypt) ระบบไม่ได้เตรียมไว้ให้ — ใช้ Tunnel หรือ VPN แทน

---

## ดูแลระบบจริง (Operations)

### คำสั่ง (`infrastructure/scripts/bms.sh`)

| คำสั่ง | ทำอะไร |
|---|---|
| `init` | สร้างไฟล์ค่าตั้ง `infrastructure/docker/.env.production` + `backend/.env.production` (สุ่มรหัสผ่าน / secret) |
| `deploy` | build → migrate → ใส่อุปกรณ์ → เปิดระบบ (ใช้ทั้งติดตั้งครั้งแรกและอัปเดต) |
| `create-admin` | สร้าง Super Admin คนแรก (ใช้ได้ตอนยังไม่มีบัญชี) |
| `start` / `stop` | เปิด / ปิดระบบ (ข้อมูลไม่หาย) |
| `restart [api\|worker\|web\|postgres\|redis\|monitor\|tunnel]` | เริ่มใหม่ (`monitor` / `tunnel` เมื่อเปิดใช้) |
| `status` | สถานะ container + health check |
| `logs [service]` | ดู log ต่อเนื่อง |
| `backup` / `check-backup` | backup / ตรวจว่า backup ล่าสุดไม่เก่ากว่า 26 ชม. |
| `check` | ตรวจระบบ (health / container / งานค้าง / ดิสก์) — ถ้าเปิด Monitoring ส่งสถานะไป Uptime Kuma |
| `verify-backup <ไฟล์> [--files <โฟลเดอร์ snapshot>]` | ทดสอบ restore ลงฐานข้อมูลชั่วคราว (ไม่แตะของจริง) — ใส่ `--files` เพื่อตรวจว่าไฟล์แนบทุกไฟล์ในฐานข้อมูลมีอยู่ใน snapshot |
| `restore <ไฟล์> [--files <โฟลเดอร์ snapshot>]` | restore ทับฐานข้อมูลจริง — ใส่ `--files` เพื่อคัดลอกไฟล์แนบจาก snapshot กลับ `NAS_PATH` ด้วย |
| `psql` | เข้าฐานข้อมูล |

ข้อมูลอยู่ใน Docker volume `bms-prod_pgdata` + โฟลเดอร์ไฟล์แนบ — **ห้ามรัน `docker compose down -v`** (ลบฐานข้อมูล)

### อัปเดตเวอร์ชัน

```bash
cd /opt/bms
infrastructure/scripts/bms.sh backup     # backup ก่อนเสมอ
git pull
infrastructure/scripts/bms.sh deploy     # build ใหม่ + migrate + เปิด (ผู้ใช้ไม่ต้องล็อกอินใหม่)
```

### Backup / Restore

- `backup` ทำ: dump ฐานข้อมูล → `$BACKUP_DIR/db/bms-<เวลา UTC>.dump` (+ checksum, ตรวจว่าอ่านได้), snapshot ไฟล์แนบ → `$FILES_BACKUP_DIR` (ถ้าตั้ง), ลบชุดที่เก่ากว่า 14 วัน (`BACKUP_RETENTION_DAYS`)
- เก็บ backup คนละดิสก์ / คนละเครื่องกับฐานข้อมูล และคัดลอกออกนอก Server สัปดาห์ละครั้ง — ไฟล์ backup มี hash รหัสผ่าน ให้เก็บแบบจำกัดสิทธิ์
- ทดสอบทุกเดือน: `bms.sh verify-backup /srv/backup/bms/db/<ไฟล์ล่าสุด>.dump`
- **กู้คืน**: `bms.sh restore <ไฟล์>` — หยุด api / worker → สร้างฐานข้อมูลใหม่จาก backup → migrate → เปิดกลับ (ข้อมูลหลัง backup นั้นหาย สูงสุด 24 ชม.)
- ไฟล์แนบ: ใช้ `--files` ให้ restore กู้ไฟล์ให้ เช่น `bms.sh restore <ไฟล์>.dump --files $FILES_BACKUP_DIR/<เวลาเดียวกับ dump>` — ขั้นตอน: restore ฐานข้อมูล → คัดลอก snapshot กลับ `NAS_PATH` (ไม่ลบไฟล์ที่มีอยู่) → ตรวจว่าทุกแถวใน `attachments` มีไฟล์จริง (ขาด = รายงานและ exit 1) ควรใช้ snapshot เวลาเดียวกับ dump และทดสอบก่อนด้วย `verify-backup ... --files ...`
- ก่อนทับฐานข้อมูลจริง `restore` จะลอง restore dump ลงฐานข้อมูลชั่วคราว (`bms_restore_precheck`) และตรวจไฟล์แนบกับ snapshot (หรือ `NAS_PATH` ที่มีอยู่แล้ว) ก่อน — ถ้า dump เสียหรือไฟล์ขาดจะหยุดโดยไม่แตะฐานข้อมูลจริง (ใช้เวลาเพิ่มเล็กน้อย)
- Server ใหม่: ติดตั้งตามขั้นตอนถึง `bms.sh deploy` (ข้าม `create-admin`) แล้ว `bms.sh restore <ไฟล์>`
- ไม่ต้อง backup Redis (เป็นแค่คิว — งานค้างอยู่ในตาราง `outbox_events`)

### Monitoring + แจ้งเตือน

**ทางเลือก** — ใช้ **Uptime Kuma** (container `monitor`) แจ้งเตือนผู้ดูแลเมื่อระบบล่มหรือ backup ไม่ผ่าน — แจ้งออกนอกระบบ (กระดิ่งในเว็บใช้ไม่ได้ตอนระบบล่ม)

- **เปิด / ปิด**: ตอบตอน `bms.sh init` หรือแก้ `MONITORING=true` / `false` ใน `infrastructure/docker/.env.production` แล้ว `bms.sh start`
- ปิดแล้ว: container `monitor` ถูกเอาออก (ตั้งค่าของ Kuma ใน volume `bms-prod_kumadata` ยังอยู่ — เปิดกลับมาใช้ต่อได้), `backup.sh` ไม่ส่งสถานะ, ไม่ต้องตั้ง cron `bms.sh check` (สั่งรันเองยังได้ — แสดงผลตรวจบนจอ)

| ตัวตรวจ | ชนิดใน Kuma | แจ้งเตือนเมื่อ |
|---|---|---|
| BMS เว็บ | HTTP — `http://web/api/v1/health` ทุก 60 วินาที | เว็บ / API / ฐานข้อมูล / Redis / ที่เก็บไฟล์ ล่ม |
| BMS ระบบ | Push — `bms.sh check` (cron ทุก 5 นาที) | container ใดหยุด (รวม worker), งานเบื้องหลังค้าง / ล้มเหลว, ดิสก์ใช้เกิน `DISK_ALERT_PERCENT` (85%) — หรือ cron ไม่ส่งมาเกิน 10 นาที |
| BMS backup | Push — `backup.sh` ส่งทุกครั้งที่รัน | backup ล้มเหลว (แจ้งทันที) หรือไม่มี backup สำเร็จเกิน 26 ชม. |

**ตั้งค่าครั้งแรก** (ทำทันทีหลัง `deploy` — คนแรกที่เปิดหน้านี้จะได้สร้างบัญชีผู้ดูแล Kuma)

1. เปิดหน้า Uptime Kuma (เปิดเฉพาะบนเครื่อง Server — `MONITOR_BIND=127.0.0.1`)
   - Windows Server: เปิด `http://localhost:3001` บนเครื่อง Server
   - Ubuntu Server (ไม่มีหน้าจอ): จากเครื่องผู้ดูแล `ssh -L 3001:localhost:3001 <user>@<IP ของ Server>` แล้วเปิด `http://localhost:3001`
   - สร้างบัญชีผู้ดูแล Kuma (คนละชุดกับบัญชี BMS) + เลือกภาษาไทยได้ที่ Settings > General
2. **ช่องทางแจ้งเตือน**: Settings > Notifications > Setup Notification → เลือก เช่น Email (SMTP ขององค์กร), Microsoft Teams, Telegram, LINE Messaging API, Discord → กด Test → ติ๊ก "Default enabled" และ "Apply on all existing monitors"
3. **เพิ่มตัวตรวจ** (Add New Monitor):
   - Monitor Type `HTTP(s)`, Friendly Name `BMS เว็บ`, URL `http://web/api/v1/health`, Heartbeat Interval `60`, Retries `2`
   - Monitor Type `Push`, Friendly Name `BMS ระบบ`, Heartbeat Interval `600` → คัดลอก Push URL
   - Monitor Type `Push`, Friendly Name `BMS backup`, Heartbeat Interval `93600` (26 ชม.) → คัดลอก Push URL
4. ใส่ Push URL ใน `infrastructure/docker/.env.production` (เปลี่ยนส่วนหน้าเป็น `http://127.0.0.1:3001` ถ้าคัดลอกมาจากชื่ออื่น):
   ```
   MONITOR_PUSH_SYSTEM=http://127.0.0.1:3001/api/push/xxxxxxxx
   MONITOR_PUSH_BACKUP=http://127.0.0.1:3001/api/push/yyyyyyyy
   ```
5. ตั้ง cron (Ubuntu ข้อ 6) แล้วทดสอบ: `bms.sh check` และ `bms.sh backup` → ตัวตรวจใน Kuma ต้องเป็นสีเขียว
6. ทดสอบแจ้งเตือนจริง: `bms.sh stop` → ภายใน ~2 นาทีต้องได้แจ้งเตือน "BMS เว็บ" ล่ม → `bms.sh start`

- ข้อมูลของ Kuma อยู่ใน volume `bms-prod_kumadata` (ไม่อยู่ใน backup ของระบบ — ถ้าหายแค่ตั้งใหม่)
- **ข้อจำกัด**: Kuma อยู่บน Server เดียวกัน ถ้าทั้งเครื่องดับ / เครือข่ายขาด จะไม่มีใครแจ้ง — แนะนำติดตั้ง Uptime Kuma อีกตัวบนเครื่องอื่นในองค์กร (`docker run -d -p 3001:3001 louislam/uptime-kuma:1.23.16`) ให้ตรวจ `http://<IP ของ Server>/api/v1/health`
- อยากเปิดหน้า Kuma จากเครื่องอื่น: ตั้ง `MONITOR_BIND=0.0.0.0` แล้ว `bms.sh start` (ตั้งรหัสผ่าน Kuma ให้แข็งแรงก่อน)

### แก้ปัญหา

เริ่มจาก `bms.sh status` (health: `{"status":"ok","checks":{"api","database","redis","storage"}}`) และ `bms.sh logs api`

| อาการ | สาเหตุ / วิธีแก้ |
|---|---|
| ได้แจ้งเตือน "BMS ระบบ" | ข้อความแจ้งเตือนบอกสาเหตุ (container ไหนหยุด / งานค้าง / ดิสก์ไหนเต็ม) — แก้ตามแถวด้านล่าง; ถ้าเป็น "No heartbeat" = cron ไม่ได้รัน `bms.sh check` |
| เปิดผ่านชื่อบน Internet ไม่ได้ (เปิดสู่ Internet ไว้) | `bms.sh logs tunnel` ต้องเห็น `Registered tunnel connection` — ไม่เห็น: token ผิด (`TUNNEL_TOKEN`) หรือ Server ออก Internet ไม่ได้; เห็นแล้วแต่ขึ้น 502 จาก Cloudflare: ปลายทาง (Public hostname) ต้องเป็น `http://web:8080` (ไม่ใช่ `localhost` หรือพอร์ต 80) |
| ล็อกอินทางชื่อบน Internet ไม่ติด (เข้าทาง IP ในแลนได้) | `COOKIE_SECURE` ใน `backend/.env.production` ต้องเป็น `auto` และแก้แล้วต้อง `bms.sh stop` + `start` — ดูว่าเบราว์เซอร์ไม่บล็อก cookie ของโดเมนนั้น |
| เปิดเว็บไม่ได้เลย | `bms.sh status` — container หยุด: `bms.sh start`; Windows: ดูว่า Task ใน Task Scheduler ทำงาน / firewall เปิดพอร์ต |
| 502 Bad Gateway | api ไม่ทำงาน: `bms.sh logs api` — ค่าตั้งผิด (JWT_SECRET สั้นกว่า 32, UPLOAD_FILE_EXTENSIONS ผิด) API จะไม่ยอมเริ่ม; หลังอัปเดตแล้วพัง: `bms.sh deploy` อีกครั้ง |
| health `database: down` | `bms.sh logs postgres` — ดิสก์เต็ม (`df -h`), รหัสผ่านใน 2 ไฟล์ค่าตั้งไม่ตรงกัน; แก้แล้ว `bms.sh restart` |
| health `redis: down` / ไม่มีแจ้งเตือนใหม่ / รอบถัดไปไม่ถูกสร้าง | `bms.sh restart redis` แล้ว `bms.sh restart worker` — งานที่ค้างจะทำต่อเองไม่ซ้ำ |
| worker หยุด | `bms.sh logs worker` (ต้องมี "Worker พร้อมทำงาน") → `bms.sh restart worker` |
| health `storage: down` / อัปโหลดไม่ได้ | NAS หลุด: `mount \| grep bms-files` → `sudo mount -a` แล้ว `bms.sh restart api`; สิทธิ์: `sudo chown 1000:1000 <NAS_PATH>`; เต็ม: ขยายพื้นที่ (ห้ามลบไฟล์ใน `requests/` / `work-orders/` เอง) |
| มีงานค้างใน outbox | `bms.sh psql` → `select status, count(*) from outbox_events group by status;` — มี `FAILED` ดู `last_error` แก้สาเหตุแล้ว `update outbox_events set status='PENDING', attempts=0, available_at=now() where status='FAILED';` |
| `check-backup` ไม่ผ่าน | ดู `backup.log` — postgres ไม่ทำงาน / ดิสก์ backup เต็ม / cron ไม่ได้รัน (`systemctl status cron`); แก้แล้วรัน `bms.sh backup` |
| ผู้ใช้ถูกล็อก | ล็อกอินผิด 5 ครั้ง = ล็อก 15 นาที (หรือ Admin รีเซ็ตรหัสผ่านให้) |
| ลืมรหัสผ่าน | Admin / Super Admin คนอื่นรีเซ็ตให้ที่หน้าจัดการบัญชี — ควรมี Super Admin อย่างน้อย 2 คน |
| build ล้ม `failed to receive status` | Docker build service ค้าง: `sudo systemctl restart docker` แล้ว `bms.sh deploy` ใหม่ |

---

## ค่าตั้ง (Configuration)

`bms.sh init` สร้างให้ — แก้แล้วรัน `bms.sh restart` (หรือ `deploy` ถ้าแก้พอร์ต)

**`infrastructure/docker/.env.production`** (docker compose)

| ตัวแปร | ความหมาย |
|---|---|
| `COMPOSE_PROJECT_NAME` | ชื่อชุด (`bms-prod`) — volume ชื่อ `<ชื่อชุด>_pgdata` |
| `POSTGRES_PASSWORD` | รหัสผ่านฐานข้อมูล (ต้องตรงกับใน `DATABASE_URL`) |
| `DOMAIN` | ชื่อเว็บ เช่น `bms.company.local` (ว่าง = เข้าด้วย IP) — ดู [ชื่อเว็บ (Domain)](#ชื่อเว็บ-domain) |
| `WEB_PORT` | พอร์ตเว็บ (80) |
| `NAS_PATH` | โฟลเดอร์ไฟล์แนบบน Server |
| `BACKUP_DIR` / `FILES_BACKUP_DIR` / `BACKUP_RETENTION_DAYS` | ที่เก็บ backup / snapshot ไฟล์แนบ (ว่าง = ไม่ทำ) / เก็บกี่วัน (14) |
| `TUNNEL` / `TUNNEL_TOKEN` | เปิดสู่ Internet ผ่าน Cloudflare Tunnel — `true` / `false` และ token (เป็นความลับ) — ดู [เปิดสู่ Internet](#เปิดสู่-internet-ผ่าน-cloudflare-tunnel) |
| `MONITORING` | เปิด Monitoring + แจ้งเตือน (Uptime Kuma) — `true` / `false` |
| `MONITOR_BIND` / `MONITOR_PORT` | หน้า Uptime Kuma (`127.0.0.1` / 3001) |
| `MONITOR_PUSH_SYSTEM` / `MONITOR_PUSH_BACKUP` | Push URL จาก Kuma (ว่าง = ไม่ส่ง) |
| `DISK_ALERT_PERCENT` | แจ้งเตือนเมื่อดิสก์ใช้เกิน (85) |
| `POSTGRES_PORT` / `REDIS_PORT` | พอร์ตที่เปิดเฉพาะ 127.0.0.1 ของ Server |

**`backend/.env.production`** (api / worker)

| ตัวแปร | ค่าเริ่มต้น | ความหมาย |
|---|---|---|
| `JWT_SECRET` | สุ่ม | กุญแจ session (≥ 32 ตัวอักษร) — เปลี่ยน = ทุกคนต้องล็อกอินใหม่ |
| `JWT_EXPIRES_IN` | `1d` | อายุ session (sliding: ใช้งานอยู่จะต่ออายุให้เมื่อเหลือไม่ถึงครึ่ง; ไม่ใช้งานเกินอายุนี้ = ต้องล็อกอินใหม่) |
| `CORS_ORIGIN` | ที่อยู่เว็บ | ที่อยู่ที่ผู้ใช้เปิด คั่นด้วย `,` — เปิด Tunnel ใส่ทั้ง `http://<ในแลน>` และ `https://<ชื่อบน Internet>` |
| `COOKIE_SECURE` | `auto` | `auto` = `Secure` เมื่อผู้ใช้เข้าทาง HTTPS (Tunnel) ไม่งั้นไม่ใส่ · `true` ตายตัว (เข้าทาง HTTP ในแลนจะล็อกอินไม่ติด) · `false` ไม่ใส่เสมอ |
| `LOGIN_MAX_FAILURES` / `LOGIN_LOCK_MINUTES` | 5 / 15 | ล็อกบัญชีเมื่อใส่รหัสผิด |
| `PASSWORD_MIN_LENGTH` | 6 | รหัสผ่านขั้นต่ำ (หน้าเว็บใช้ค่าเดียวกัน) |
| `MAX_UPLOAD_MB` | 20 | ขนาดไฟล์แนบสูงสุด (Nginx รับได้ 25 MB) |
| `UPLOAD_FILE_EXTENSIONS` | pdf, doc(x), xls(x), ppt(x), csv, txt, zip | นามสกุลไฟล์ที่ปุ่ม + File รับ (รูปรับ jpg / png / webp เสมอ) |
| `SWAGGER_ENABLED` | ปิด | เปิดหน้าเอกสาร API `/api/v1/docs` |
| `SEED_DEMO_USERS` | `false` | **ห้ามเปิดบนระบบจริง** (บัญชีทดสอบรหัสผ่านง่าย) |

ไฟล์ `.env*` ทั้งหมด (ยกเว้น `.env.example`) ไม่ถูก commit

---

## สำหรับนักพัฒนา

### คำสั่ง

```bash
npm run build                         # build ทุก workspace
npm run lint                          # oxlint (backend) + eslint (frontend)
npm test                              # unit test (Vitest)
npm run test:e2e -w backend           # e2e (ต้องรัน dev-up.sh + seed แล้ว)
npm run prisma:migrate -w backend     # สร้าง migration หลังแก้ schema.prisma
npm run openapi:export -w backend     # OpenAPI → backend/openapi.json
npm run dev:shared                    # tsc --watch ของ @bms/shared (แก้ shared ระหว่างรัน dev)
npm install <pkg> -w backend          # เพิ่มแพ็กเกจ (ห้าม npm install ในโฟลเดอร์ย่อย)
```

### ข้อตกลง

- **ของที่ต้องตรงกันทั้งสองฝั่งอยู่ใน `packages/shared/src` ที่เดียว**: อุปกรณ์ / แบบฟอร์มตรวจ (`devices.ts`), ข้อความไทยของสถานะ (`labels.ts`), รายการสิทธิ์ (`permissions.ts`), กฎตรวจข้อมูล (`validation.ts`), บัญชีทดสอบ (`demo.ts` — import จาก `@bms/shared/demo` เฉพาะ seed / ข้อมูลจำลอง) — ห้ามมี dependency หรือใช้ API ของ Node / เบราว์เซอร์
- API ส่งสถานะ / บทบาทเป็นรหัสอังกฤษ (`PENDING_CONFIRMATION`) — หน้าเว็บแปลงเป็นไทยที่ `frontend/src/api/status-codes.ts`
- ทุก endpoint ต้องล็อกอิน ยกเว้น `@Public()`; จำกัดสิทธิ์ด้วย `@RequirePermissions('records.edit')`, ใน service ใช้ `can(actor, '...')` — ห้ามเช็กบทบาทตรง ๆ; เพิ่มสิทธิ์ใหม่ต้องเขียน migration ใส่ค่าตั้งต้นลง `role_permissions`
- ข้อมูลเข้าตรวจด้วย DTO + class-validator; การเปลี่ยนแปลงสำคัญบันทึก `AuditLogsService.record()`
- งานต่อเนื่อง (แจ้งเตือน / รอบถัดไป) เขียน `OutboxService.add(tx, ...)` ใน `$transaction` เดียวกับข้อมูล แล้วให้ worker ทำ — handler ต้องทำซ้ำได้โดยไม่เกิดผลซ้ำ
- controller ใส่ `@ApiTags`, คำอธิบาย method กลายเป็น summary ใน Swagger
- เวลาเก็บเป็น UTC (`timestamptz`) แสดงผล Asia/Bangkok; วันที่ของงานเป็น `date`
- ไฟล์แนบเก็บแค่ `storage_key` + metadata ในฐานข้อมูล ตัวไฟล์อยู่ที่ `FILE_STORAGE_ROOT`
- Backend เป็น ESM: import แบบ relative ลงท้าย `.ts`
- ข้อความบนหน้าจอเป็นภาษาไทย; คอมเมนต์ในโค้ดมีแค่คำอธิบายเหนือ export และ function / method
- ห้าม commit ไฟล์ `.env`


### รายการ Request แบบแบ่งหน้า

`GET /api/v1/records?deviceId=&cat=&page=1&limit=50` — `limit` ค่าเริ่มต้น 50 สูงสุด 200; body เป็น array ของหน้านั้น ยอดรวม/หน้า/ขนาดหน้าอยู่ใน header `X-Total-Count`, `X-Page`, `X-Limit`
