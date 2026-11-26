# `backend/src/common/decorators/`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์แม่](../README.md)

ป้ายที่ติดบนฟังก์ชันของ controller เพื่อบอกเงื่อนไข เช่น ไม่ต้องล็อกอิน (@Public) / ต้องมีสิทธิ์ (@RequirePermissions)

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`api-file.decorator.ts`](api-file.decorator.ts.md) | ป้ายสำหรับเอกสาร API: บอกว่า endpoint นี้รับไฟล์อัปโหลดแบบ multipart ช่อง "file" |
| [`current-user.decorator.ts`](current-user.decorator.ts.md) | @CurrentUser() — ดึงผู้ใช้ที่ล็อกอินอยู่มาเป็นพารามิเตอร์ของฟังก์ชันใน controller |
| [`permissions.decorator.ts`](permissions.decorator.ts.md) | @RequirePermissions('...') — ป้ายบอกว่า endpoint นี้ต้องมีสิทธิ์อะไร (PermissionsGuard อ่านป้ายนี้) และใส่คำอธิบาย 403 ในเอกสาร API |
| [`public.decorator.ts`](public.decorator.ts.md) | @Public() — ป้ายบอกว่า endpoint นี้ไม่ต้องล็อกอิน (เช่น /health, /auth/login) |
