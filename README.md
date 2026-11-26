# Building Maintenance System (BMS)

ระบบบำรุงรักษาอาคาร สำหรับงานตรวจ / บำรุงรักษา / ซ่อม อุปกรณ์ UPS, Battery, Chiller และระบบไฟฟ้า — ติดตั้งในองค์กร (On-premise) ใช้ผ่านเว็บเบราว์เซอร์

- [ภาพรวมการใช้งาน](#ภาพรวมการใช้งาน)
- [โครงสร้างโปรเจกต์](#โครงสร้างโปรเจกต์)
- [ติดตั้งระบบ dev](#ติดตั้งระบบ-dev)
- [ติดตั้งระบบจริง](#ติดตั้งระบบจริง) — [Ubuntu](#ubuntu--ubuntu-server) / [Windows Server](#windows-server-ผ่าน-wsl2) / [ชื่อเว็บ (Domain)](#ชื่อเว็บ-domain) / [เปิดสู่ Internet](#เปิดสู่-internet)
- [ดูแลระบบจริง](#ดูแลระบบจริง) — คำสั่ง, อัปเดต, Backup / Restore, แก้ปัญหา
- [ค่าตั้ง](#ค่าตั้ง)
- [สำหรับนักพัฒนา](#สำหรับนักพัฒนา)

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
  monitoring/             Prometheus / Grafana / Loki / Alertmanager (ยังไม่ได้ตั้งค่า)
scripts/                  build-shared.mjs (build @bms/shared หลัง npm install)
```

ส่วนประกอบตอนรันจริง:

```
เบราว์เซอร์ ──HTTP:80──► web (Nginx: หน้าเว็บ + /api) ──► api (NestJS) ──► postgres (ข้อมูล)
                                                         │            └─► NAS (ไฟล์แนบ)
                                                         └─► redis ◄── worker (งานเบื้องหลัง)
```

- **api**: REST API `/api/v1` — ล็อกอินด้วย cookie HttpOnly, ตรวจสิทธิ์ทุก endpoint
- **worker**: ยืนยันอัตโนมัติ (ทุก 5 นาที), แจ้งเตือนใกล้ถึง / เลยกำหนด (ทุก 15 นาที), ส่งงานจากตาราง `outbox_events` (แจ้งเตือน + สร้างรอบตรวจถัดไป)
- **postgres**: ข้อมูลทั้งหมด / **redis**: คิวงานของ worker เท่านั้น
- **ไฟล์แนบ**: ไม่เก็บในฐานข้อมูล — อยู่บนโฟลเดอร์ / NAS (`NAS_PATH`)

---

## ติดตั้งระบบ dev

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

## ติดตั้งระบบจริง

ระบบจริงรันด้วย Docker ทั้งหมด (api, worker, web, postgres, redis) จัดการด้วย `infrastructure/scripts/bms.sh` — ขั้นตอนเหมือนกันทั้ง Ubuntu และ Windows Server (ใน WSL)

**ความต้องการขั้นต่ำ**: CPU 2 core, RAM 4 GB (แนะนำ 8 GB), ดิสก์ 20 GB + พื้นที่ไฟล์แนบ (ประมาณรูปละ ~3 MB), เครื่อง build ครั้งแรกต้องต่อ Internet (ดาวน์โหลด image / แพ็กเกจ)

> **HTTP เท่านั้น**: ระบบนี้ไม่เข้ารหัส (ไม่มี HTTPS) รหัสผ่านและข้อมูลวิ่งบนเครือข่ายแบบอ่านได้ — ใช้ในเครือข่ายภายในองค์กร / ผ่าน VPN เท่านั้น **ห้ามเปิดพอร์ตออก Internet**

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
8. **backup ทุกคืน** — ใน Ubuntu: `sudo systemctl enable --now cron` แล้ว `crontab -e` ใส่บรรทัดเดียวกับ Ubuntu ข้อ 6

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
3. Server ควรใช้ **IP คงที่** (fix IP / DHCP reservation) ไม่อย่างนั้น DNS จะชี้ผิดเมื่อ IP เปลี่ยน
4. ตรวจ: `nslookup bms.company.local` จากเครื่องผู้ใช้ ต้องได้ IP ของ Server แล้วเปิด `http://bms.company.local`

ชื่อที่ลงท้าย `.local` บางเครือข่ายสงวนไว้ให้ mDNS — ถ้ามีปัญหาให้ใช้ชื่อในโดเมนขององค์กร เช่น `bms.corp.company.co.th`

### เปิดสู่ Internet

ตอนนี้ระบบตั้งไว้สำหรับเครือข่ายภายใน (HTTP) — **ยังเปิดออก Internet ไม่ได้** ต้องทำเพิ่ม:

| สิ่งที่ต้องทำ | ใคร | ทำไม |
|---|---|---|
| **เปิด HTTPS** (ใบรับรอง Let's Encrypt ฟรี + ต่ออายุอัตโนมัติ), บังคับ HTTP → HTTPS, `COOKIE_SECURE=true`, เปิด HSTS | นักพัฒนา (ยังไม่ได้ทำในโค้ดนี้) | HTTP ส่งรหัสผ่าน / session cookie แบบอ่านได้ ใครดักเครือข่ายระหว่างทางก็ขโมยบัญชีได้ — เบราว์เซอร์ยังขึ้น "ไม่ปลอดภัย" ที่หน้าล็อกอิน |
| **ชื่อโดเมนจริง** เช่น `bms.company.co.th` + DNS สาธารณะชี้ไป Public IP | ฝ่ายไอที | Let's Encrypt ออกใบรับรองให้เฉพาะชื่อที่เข้าถึงได้จาก Internet (ใช้กับ IP หรือ `.local` ไม่ได้) |
| **Public IP คงที่** + firewall / port forward เฉพาะพอร์ต 80 และ 443 มาที่ Server | ฝ่ายไอที | ห้ามเปิดพอร์ตอื่น (PostgreSQL / Redis เปิดเฉพาะในเครื่องอยู่แล้ว) |
| Server แยก (ไม่ใช่เครื่องที่ใช้งานอื่น), อัปเดต OS / Docker สม่ำเสมอ | ฝ่ายไอที | ลดความเสี่ยงถ้ามีช่องโหว่ |
| Super Admin / Admin ใช้รหัสผ่านยาว, ลบบัญชีที่ไม่ใช้, ไม่มีบัญชีทดสอบ (`SEED_DEMO_USERS=false`) | ผู้ดูแลระบบ | บัญชีถูกเดารหัสได้จากทั่วโลก |
| Monitoring + แจ้งเตือนเมื่อระบบล่ม / backup ไม่ผ่าน | ผู้ดูแลระบบ | รู้ตัวเร็วเมื่อมีปัญหา |
| (แนะนำ) MFA สำหรับ Admin | นักพัฒนา (ยังไม่ได้ทำ) | รหัสผ่านหลุดแล้วยังเข้าไม่ได้ |

ที่มีอยู่แล้วในระบบ: ล็อกบัญชีเมื่อใส่รหัสผิด 5 ครั้ง, Nginx จำกัดความถี่การล็อกอิน (5 ครั้ง/นาที/IP), cookie HttpOnly + SameSite, security headers, ตรวจเนื้อไฟล์ที่อัปโหลด, ปิด Swagger, ฐานข้อมูล / Redis ไม่เปิดออกนอกเครื่อง

**ทางเลือกที่ไม่ต้องเปิดพอร์ต**: ให้ผู้ใช้นอกองค์กรต่อ **VPN** ขององค์กร (หรือ Tailscale / WireGuard) แล้วใช้ระบบเหมือนอยู่ในเครือข่ายภายใน — ปลอดภัยกว่าและใช้ระบบปัจจุบัน (HTTP) ได้เลย

---

## ดูแลระบบจริง

### คำสั่ง (`infrastructure/scripts/bms.sh`)

| คำสั่ง | ทำอะไร |
|---|---|
| `init` | สร้างไฟล์ค่าตั้ง `infrastructure/docker/.env.production` + `backend/.env.production` (สุ่มรหัสผ่าน / secret) |
| `deploy` | build → migrate → ใส่อุปกรณ์ → เปิดระบบ (ใช้ทั้งติดตั้งครั้งแรกและอัปเดต) |
| `create-admin` | สร้าง Super Admin คนแรก (ใช้ได้ตอนยังไม่มีบัญชี) |
| `start` / `stop` | เปิด / ปิดระบบ (ข้อมูลไม่หาย) |
| `restart [api\|worker\|web\|postgres\|redis]` | เริ่มใหม่ |
| `status` | สถานะ container + health check |
| `logs [service]` | ดู log ต่อเนื่อง |
| `backup` / `check-backup` | backup / ตรวจว่า backup ล่าสุดไม่เก่ากว่า 26 ชม. |
| `verify-backup <ไฟล์>` | ทดสอบ restore ลงฐานข้อมูลชั่วคราว (ไม่แตะของจริง) |
| `restore <ไฟล์>` | restore ทับฐานข้อมูลจริง |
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
- ไฟล์แนบ (ถ้า NAS เสีย): `rsync -a $FILES_BACKUP_DIR/<วันเดียวกับ backup>/ <NAS_PATH>/`
- Server ใหม่: ติดตั้งตามขั้นตอนถึง `bms.sh deploy` (ข้าม `create-admin`) แล้ว `bms.sh restore <ไฟล์>`
- ไม่ต้อง backup Redis (เป็นแค่คิว — งานค้างอยู่ในตาราง `outbox_events`)

### แก้ปัญหา

เริ่มจาก `bms.sh status` (health: `{"status":"ok","checks":{"api","database","redis","storage"}}`) และ `bms.sh logs api`

| อาการ | สาเหตุ / วิธีแก้ |
|---|---|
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

## ค่าตั้ง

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
| `POSTGRES_PORT` / `REDIS_PORT` | พอร์ตที่เปิดเฉพาะ 127.0.0.1 ของ Server |

**`backend/.env.production`** (api / worker)

| ตัวแปร | ค่าเริ่มต้น | ความหมาย |
|---|---|---|
| `JWT_SECRET` | สุ่ม | กุญแจ session (≥ 32 ตัวอักษร) — เปลี่ยน = ทุกคนต้องล็อกอินใหม่ |
| `JWT_EXPIRES_IN` | `1d` | อายุ session |
| `COOKIE_SECURE` | `false` | ใช้ HTTP ต้องเป็น false (ถ้าเปิด HTTPS ภายหลังตั้ง true) |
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

### ยังไม่ได้ทำ

Maintenance Plan / Inspection Template แยกจาก Request, ผลตรวจแบบ checklist + อนุมัติผลตรวจ, หน้าจัดการหมวด / รุ่นอุปกรณ์, MFA, HTTPS, monitoring (Prometheus / Grafana)
