# ADR-0003: ตัด Keycloak ออก ทำระบบบัญชีและล็อกอินเองใน BMS

**สถานะ:** ตัดสินแล้ว (แทนที่การใช้ Keycloak/OIDC ในเอกสาร architecture หัวข้อ 3.5 และ 11.1)

## บริบท

- ระบบใช้กับองค์กรเดียว ไม่เชื่อม Active Directory/LDAP และไม่ต้องล็อกอินครั้งเดียวใช้หลายระบบ (SSO)
- Admin เป็นผู้เพิ่ม/ลบบัญชีผู้ใช้เองจากหน้า BMS
- Keycloak จึงกลายเป็นระบบที่ต้องดูแลเพิ่มโดยไม่ได้ประโยชน์มากนัก

## การตัดสินใจ

- เก็บบัญชีผู้ใช้ใน PostgreSQL ของ BMS (model `User`) พร้อม password hash (argon2id หรือ bcrypt) — ห้ามเก็บรหัสผ่านแบบอ่านได้
- Backend ทำล็อกอิน / ออกจากระบบ / เปลี่ยนรหัสผ่าน / Admin รีเซ็ตรหัสผ่าน เอง
- บทบาทและสิทธิ์ใช้ model `Role` / `Permission` ในฐานข้อมูลเดียวกัน

## สิ่งที่ต้องทำเองแทน Keycloak

- จำกัดจำนวนครั้งที่ล็อกอินผิด / ล็อกบัญชีชั่วคราว
- กำหนดนโยบายรหัสผ่าน (ความยาวขั้นต่ำ ฯลฯ)
- session หรือ token ที่หมดอายุและเพิกถอนได้ (เช่น ปิดบัญชีแล้วต้องเข้าไม่ได้ทันที)
- บันทึก audit log ของการล็อกอินและการจัดการบัญชี

## ผลที่ตามมา

- ลบแล้ว: Keycloak ใน `docker-compose.yml`, `infrastructure/keycloak/`, `backend/src/integrations/identity`, `backend/src/config/oidc.config.ts`, ตัวแปร `OIDC_*` / `KEYCLOAK_*` ใน `.env.example`
- ลบแล้ว: หน้า `auth-callback` และ `OidcProvider` ฝั่ง Frontend — ใช้หน้า Login ตาม mockup ส่งชื่อผู้ใช้/รหัสผ่านให้ backend
- แก้เอกสาร architecture ให้ไม่อ้างถึง Keycloak/OIDC แล้ว
