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
- Backup ไฟล์บน NAS แยกจาก Backup ฐานข้อมูล (Snapshot + สำเนาแยกชุด) ตาม RPO 24 ชม. / RTO 4 ชม.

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
# แก้ server_name ใน infrastructure/nginx/conf.d/bms.conf เป็นโดเมนจริง

# 2) build + เปิดระบบ
C="docker compose -f infrastructure/docker/docker-compose.yml --env-file infrastructure/docker/.env --profile app"
$C build
$C up -d postgres redis
$C run --rm api npm run prisma:deploy                                  # สร้าง/อัปเดตตาราง
$C run --rm -e SEED_ADMIN_USERNAME=<ชื่อ> -e SEED_ADMIN_PASSWORD='<รหัสผ่านยาว>=12>' api npm run prisma:seed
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

## ยังต้องทำ

TODO: VM layout, network/VLAN, ต่ออายุใบรับรอง Let's Encrypt อัตโนมัติ, CI/CD
