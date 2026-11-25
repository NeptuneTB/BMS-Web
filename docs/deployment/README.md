# Deployment (On-premise)

## การเข้าถึงระบบ (ตัดสินแล้ว — ADR-0004)

**เข้าเว็บได้จาก Internet ที่ไหนก็ได้** (เน็ตบ้าน / มือถือ / เน็ตองค์กร) — ส่วน Server, ฐานข้อมูล และ NAS อยู่ในองค์กร ไม่ขึ้น Cloud

| เรื่อง | ข้อกำหนด |
|---|---|
| ผู้ใช้ | เข้าได้จากทุกเครือข่ายผ่าน HTTPS ต้องล็อกอินด้วยบัญชีในระบบ |
| เปิดออก Internet | เฉพาะ Nginx (Reverse Proxy): 443 (HTTPS) และ 80 (redirect ไป 443) — Port อื่นปิดหมด |
| ชื่อเว็บ | Public DNS เช่น `bms.<โดเมนองค์กร>` ชี้ไป Public IP ขององค์กร |
| HTTPS | ใบรับรองจาก CA สาธารณะ (Let's Encrypt หรือซื้อ) — ต่ออายุอัตโนมัติ |
| API / Worker / PostgreSQL / Redis | อยู่หลัง Firewall ไม่มี Public IP เข้าได้เฉพาะจาก Nginx / ภายใน |
| ที่เก็บไฟล์ | NAS ที่ต่อกับ Server ผ่าน NFS — ไม่เปิดออก Internet ไฟล์วิ่งผ่าน API เสมอ |
| Cloud | ไม่ใช้ (ไม่มี Cloudflare R2 / S3 ภายนอก) |

## ความปลอดภัยที่ต้องมีเพราะเปิดสู่ Internet

- จำกัดจำนวนครั้งล็อกอินผิด + ล็อกบัญชีชั่วคราว
- Rate limit ที่ Nginx (โดยเฉพาะ `/api/v1/auth/login`)
- Security headers: HSTS, X-Content-Type-Options, X-Frame-Options / CSP
- นโยบายรหัสผ่านขั้นต่ำ, session/token หมดอายุและเพิกถอนได้
- Audit log การล็อกอินและการจัดการบัญชี
- อัปเดตแพตช์ OS / Nginx / Node.js สม่ำเสมอ
- พิจารณา MFA สำหรับบัญชี Admin / Super Admin

## ที่เก็บไฟล์ (NAS)

- Mount NAS เข้ากับเครื่อง API / Worker ผ่าน NFS แล้วตั้ง `FILE_STORAGE_PROVIDER=nfs` และ `FILE_STORAGE_ROOT=<path ที่ mount>`
- Backup ไฟล์บน NAS แยกจาก Backup ฐานข้อมูล (Snapshot + สำเนาแยกชุด) ตาม RPO 24 ชม. / RTO 4 ชม. — ดูหัวข้อ Backup ด้านล่าง

รายละเอียด: `docs/architecture/building-maintenance-system-architecture.md` หัวข้อ 3.6, 9 และ 12

## ที่ทำในโค้ดแล้ว

| ข้อกำหนด | อยู่ที่ |
|---|---|
| ล็อกบัญชีชั่วคราวเมื่อล็อกอินผิด (ค่าเริ่มต้น 5 ครั้ง / 15 นาที) + จำกัดต่อ IP | `backend/src/modules/auth/auth.service.ts` (`LOGIN_MAX_FAILURES`, `LOGIN_LOCK_MINUTES`) |
| Rate limit ล็อกอิน 5 ครั้ง/นาที/IP, API 20 ครั้ง/วินาที/IP | `infrastructure/nginx/nginx.conf` |
| HTTPS + HSTS + CSP + X-Frame-Options ฯลฯ | `infrastructure/nginx/conf.d/bms.conf` |
| Session เป็น cookie `HttpOnly; Secure; SameSite=Strict` (หน้าเว็บไม่เห็น token), หมดอายุตาม `JWT_EXPIRES_IN` | `backend/src/modules/auth/session.service.ts` |
| เพิกถอน session: เปลี่ยน/รีเซ็ตรหัสผ่าน, ระงับบัญชี, เปลี่ยนบทบาท → session เดิมใช้ไม่ได้ทันที | `users.token_version` |
| รหัสผ่านอย่างน้อย 6 ตัวอักษร (bcrypt) | `PASSWORD_MIN_LENGTH` |
| นามสกุลไฟล์แนบที่อัปโหลดได้ (ค่าเริ่มต้นรวม .zip) + ตรวจเนื้อไฟล์ | `UPLOAD_FILE_EXTENSIONS`, `MAX_UPLOAD_MB` |
| Audit log ล็อกอิน / จัดการบัญชี / แก้ไข Request / ไฟล์แนบ | ตาราง `audit_logs` |
| API ไม่ยอมเริ่มบน production ถ้า `JWT_SECRET` สั้นกว่า 32 ตัว หรือ `COOKIE_SECURE` ไม่ใช่ true | `backend/src/config/app.config.ts` |
| ไฟล์แนบ: allowlist นามสกุล + ตรวจ magic bytes + จำกัดขนาด, เก็บด้วยชื่อที่ server สร้าง (กัน path traversal) | `attachments.service.ts`, `nfs-storage.service.ts` |

ยังไม่ทำ (ยังไม่ยืนยัน): MFA สำหรับ Admin

## ขั้นตอน deploy (docker compose)

ที่ Server (มี Docker + mount NAS ผ่าน NFS ไว้แล้ว เช่น `/mnt/nas/bms-files`):

```bash
# 1) ค่าตั้ง
cp infrastructure/docker/.env.example infrastructure/docker/.env      # POSTGRES_PASSWORD, NAS_PATH, TLS_CERT_DIR
cp backend/.env.example backend/.env.production                        # แก้ตามด้านล่าง
#   NODE_ENV=production, COOKIE_SECURE=true, JWT_SECRET=$(openssl rand -hex 32)
#   DATABASE_URL=postgresql://bms:<POSTGRES_PASSWORD>@postgres:5432/building_maintenance
#   REDIS_HOST=redis, FILE_STORAGE_ROOT=/data/files, CORS_ORIGIN=https://<โดเมน>
#   SEED_DEMO_USERS=false (ห้ามเปิดบนเครื่องจริง)
# ใบรับรอง: fullchain.pem + privkey.pem ใน TLS_CERT_DIR (Nginx รับทุกชื่อ — ไม่ต้องแก้ server_name)

# 2) build + เปิดระบบ
C="docker compose -f infrastructure/docker/docker-compose.yml --env-file infrastructure/docker/.env --profile app"
$C build
$C up -d postgres redis
$C run --rm api npm run prisma:deploy                                  # สร้าง/อัปเดตตาราง
$C run --rm api npm run prisma:seed                                     # อุปกรณ์ 17 ตัว
infrastructure/scripts/create-admin.sh                                 # Super Admin คนแรก (ถามรหัสผ่านแบบไม่แสดงบนจอ)
$C up -d                                                               # api + worker + web (Nginx :80/:443)

# 3) ตรวจ
curl -k https://<โดเมน>/api/v1/health
```

- อัปเดตเวอร์ชัน: `git pull` → `$C build` → `$C run --rm api npm run prisma:deploy` → `$C up -d`
- seed รันซ้ำได้: เพิ่มอุปกรณ์ที่ยังไม่มี ไม่ทับ Model / S/N / ตำแหน่งที่แก้ไว้ และสร้าง Super Admin เฉพาะตอนยังไม่มีบัญชีเลย
- **ต้องรัน Worker เสมอ** — ถ้า Worker หยุด: แจ้งเตือนในกระดิ่งไม่เพิ่ม, รอบตรวจถัดไปไม่ถูกสร้าง (event รอในตาราง `outbox_events` สถานะ `PENDING` แล้วทำต่อเองเมื่อ Worker กลับมา) — ยืนยันอัตโนมัติยังทำงานเพราะ API เช็กตอนอ่านข้อมูล
- ตรวจ outbox: `SELECT status, count(*) FROM outbox_events GROUP BY status;` — มี `FAILED` = ดู `last_error`
- หน้าเอกสาร API (Swagger) ปิดบน production — ถ้าต้องเปิดชั่วคราวให้ตั้ง `SWAGGER_ENABLED=true` (เปิดดูได้โดยไม่ต้องล็อกอิน แต่เรียก API จริงต้องล็อกอิน) และ CSP ของ Nginx อาจต้องผ่อนให้หน้า Swagger
- รายงาน PDF ใช้ฟอนต์ Sarabun ใน `backend/assets/fonts` (คัดลอกเข้า image แล้ว)

## ลองระบบจริงบนเครื่องพัฒนา (ข้างเครื่อง dev)

ใช้ไฟล์ค่าตั้งแยก ให้ชื่อชุด / volume / พอร์ตไม่ชนกับ dev (`bms`):

```bash
mkdir -p ~/bms-data/{files,certs,backup}
# infrastructure/docker/.env.production: COMPOSE_PROJECT_NAME=bms-prod, POSTGRES_PORT=5434, REDIS_PORT=6380,
#   POSTGRES_PASSWORD=<สุ่ม>, NAS_PATH=~/bms-data/files (path เต็ม), TLS_CERT_DIR=~/bms-data/certs, BACKUP_DIR=~/bms-data/backup
# backend/.env.production: ตามข้อ 1 ด้านบน, CORS_ORIGIN=https://bms.localhost
openssl req -x509 -newkey rsa:2048 -sha256 -days 825 -nodes -subj "/CN=bms.localhost" \
  -addext "subjectAltName=DNS:bms.localhost" -keyout ~/bms-data/certs/privkey.pem -out ~/bms-data/certs/fullchain.pem
C="docker compose -f infrastructure/docker/docker-compose.yml --env-file infrastructure/docker/.env.production --profile app"
# ต่อด้วยข้อ 2 (build / migrate / seed / create-admin.sh infrastructure/docker/.env.production / up)
```

- เปิด `https://bms.localhost` (Chrome รู้จัก `*.localhost` เอง) — ใบรับรอง self-signed เบราว์เซอร์จะเตือน ให้กดเข้าต่อ
- ไม่ใช้ `https://localhost` ตรง ๆ: HSTS ของ Nginx จะทำให้เบราว์เซอร์บังคับ HTTPS กับ `http://localhost:5173` (dev) ด้วย
- backup / restore: ใส่ `ENV_FILE=infrastructure/docker/.env.production` หน้าคำสั่ง (อ่าน `BACKUP_DIR` จากไฟล์นั้น)
- เปิด: `$C up -d --no-build` (ใช้ image ที่ build ไว้แล้ว — ไม่ใส่ `--no-build` บางครั้ง compose พยายาม build ใหม่แล้ว error `target web: failed to receive status`)
- ปิด: `$C stop` หรือ `$C down` (ข้อมูลอยู่ใน volume `bms-prod_pgdata` + `~/bms-data`), ลบทั้งหมด: `$C down -v`

### ให้เครื่องอื่นในวง LAN เดียวกันลองใช้

1. ออกใบรับรองใหม่ที่มี IP / ชื่อของเครื่อง (ดู IP: `hostname -I`, ชื่อ mDNS: `<hostname>.local`):
   ```bash
   openssl req -x509 -newkey rsa:2048 -sha256 -days 825 -nodes -subj "/CN=bms.localhost" \
     -addext "subjectAltName=DNS:bms.localhost,DNS:<hostname>.local,IP:<IP ของเครื่อง>" \
     -keyout ~/bms-data/certs/privkey.pem -out ~/bms-data/certs/fullchain.pem
   $C restart web
   ```
2. เปิด firewall ของเครื่อง (ถ้าเปิดใช้ ufw): `sudo ufw allow 80,443/tcp`
3. เครื่องอื่นเปิด `https://<IP ของเครื่อง>` หรือ `https://<hostname>.local` — กดยอมรับคำเตือนใบรับรอง (self-signed)
- IP จาก DHCP เปลี่ยนได้ → ต้องออกใบรับรองใหม่ (ชื่อ `.local` ไม่เปลี่ยน แต่บาง Android / Windows รุ่นเก่าไม่รู้จัก mDNS)
- ใช้ทดสอบภายในเท่านั้น — ใบรับรองจริงและการเปิดสู่ Internet ดูหัวข้อ "การเข้าถึงระบบ" ด้านบน

## Backup (RPO 24 ชม. / RTO 4 ชม.)

สคริปต์อยู่ที่ `infrastructure/database/backup/` — ใช้ docker compose ชุดเดียวกับระบบ (อ่านค่าจาก `infrastructure/docker/.env`)

| สคริปต์ | ทำอะไร |
|---|---|
| `backup.sh` | pg_dump ฐานข้อมูล → `$BACKUP_DIR/db/bms-<เวลา UTC>.dump` (+ `.sha256`, ตรวจว่าอ่านได้), snapshot ไฟล์แนบบน NAS → `$FILES_BACKUP_DIR/<เวลา>/` (rsync + hard link), ลบของเก่ากว่า `BACKUP_RETENTION_DAYS` (14) |
| `check-backup.sh` | backup ล่าสุดต้องไม่เก่ากว่า 26 ชม. (exit 1 = ไม่ผ่าน — ใช้กับ monitoring ได้) |
| `restore.sh --verify <ไฟล์>` | ทดสอบ restore ลงฐานข้อมูลชั่วคราว นับแถว แล้วลบ (ไม่แตะฐานข้อมูลจริง) |
| `restore.sh --yes <ไฟล์>` | restore ทับฐานข้อมูลจริง (หยุด api / worker ระหว่างทำ) — `docs/runbooks/database-restore.md` |

ติดตั้งบน Server:

```bash
sudo mkdir -p /srv/backup/bms /srv/backup/bms-files && sudo chown bms: /srv/backup/bms*   # ควรเป็นดิสก์ / เครื่องแยกจากฐานข้อมูล
sudo cp infrastructure/database/backup/bms-backup.cron /etc/cron.d/bms-backup              # แก้ path / user ในไฟล์ให้ตรงเครื่อง
BACKUP_DIR=/srv/backup/bms FILES_BACKUP_DIR=/srv/backup/bms-files infrastructure/database/backup/backup.sh   # รันครั้งแรกเอง
infrastructure/database/backup/restore.sh --verify /srv/backup/bms/db/<ไฟล์ล่าสุด>.dump
```

- user ที่รัน cron ต้องใช้ `docker` ได้ และอ่านไฟล์บน NAS ได้
- ไม่ backup Redis (เป็นแค่ queue — งานค้างอยู่ใน `outbox_events`)
- ไฟล์ backup มี hash รหัสผ่าน: สคริปต์ตั้งสิทธิ์ให้อ่านได้เฉพาะเจ้าของ — ถ้าคัดลอกออกนอก Server ให้เข้ารหัส
- คัดลอก backup ออกนอกห้อง Server อย่างน้อยสัปดาห์ละครั้ง และซ้อม `--verify` ทุกเดือน
- เหตุขัดข้อง: `docs/runbooks/README.md`

## ยังต้องทำ

TODO: VM layout, network/VLAN, ต่ออายุใบรับรอง Let's Encrypt อัตโนมัติ, CI/CD
