# ADR-0004: เข้าเว็บได้จาก Internet + เก็บไฟล์บน NAS (ไม่ใช้ Cloud)

**สถานะ:** ตัดสินแล้ว — แทนข้อตัดสินเดิม "ใช้งานได้เฉพาะเครือข่ายภายในองค์กร / VPN" และยกเลิกตัวเลือก Cloudflare R2

## การตัดสินใจ

1. **การเข้าถึง:** ผู้ใช้เข้าเว็บได้จาก Internet ที่ไหนก็ได้ ผ่าน HTTPS — ไม่ต้องอยู่ในเน็ตองค์กรหรือต่อ VPN
2. **ที่ตั้งระบบ:** Server, PostgreSQL, Redis และไฟล์ยังอยู่ในองค์กร (On-premise 100%) ไม่ขึ้น Cloud
3. **ที่เก็บไฟล์:** NAS ที่ต่อกับ Server ผ่าน NFS — ไม่ใช้ Cloudflare R2 / S3

## ผลที่ตามมา

- เปิดออก Internet เฉพาะ Nginx (443 และ 80 สำหรับ redirect) ส่วนอื่นอยู่หลัง Firewall
- ต้องมี Public DNS และใบรับรอง TLS จาก CA สาธารณะ
- ความปลอดภัยต้องเข้มขึ้น: จำกัดการล็อกอินผิด, rate limit, security headers, audit log, อัปเดตแพตช์, พิจารณา MFA สำหรับ Admin (`docs/deployment/README.md`)
- อัปโหลด/ดาวน์โหลดไฟล์วิ่งผ่าน Backend เสมอ (ไม่มี Presigned URL) — Backend ตรวจสิทธิ์ก่อนอ่าน/เขียน NAS
- `FileStorageService` ใช้ `NfsStorageService` เป็นตัวหลัก (`FILE_STORAGE_PROVIDER=nfs`)
