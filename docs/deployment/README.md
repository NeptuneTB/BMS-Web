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

## ยังต้องทำ

TODO: VM layout, network/VLAN, Nginx, container runtime, CI/CD
