# `backend/src/common/decorators/`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์แม่](../README.md)

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`audit.decorator.ts`](audit.decorator.ts.md) | ป้าย @Audit(การกระทำ, ชนิดข้อมูล) ติดเหนือ endpoint ที่ต้องบันทึกลง audit log (ใครทำอะไรเมื่อไร) |
| [`current-user.decorator.ts`](current-user.decorator.ts.md) | ป้าย @CurrentUser() ใส่ในพารามิเตอร์ของ controller เพื่อหยิบ "ผู้ใช้ที่ส่งคำขอนี้" |
| [`permissions.decorator.ts`](permissions.decorator.ts.md) | ป้าย @RequirePermissions(...) บอกว่า endpoint ต้องมีสิทธิ์อะไร |
| [`public.decorator.ts`](public.decorator.ts.md) | ป้าย @Public() ติดเหนือ endpoint ที่ไม่ต้องล็อกอิน (เช่น หน้า login, ตรวจสุขภาพระบบ) |
| [`roles.decorator.ts`](roles.decorator.ts.md) | ป้าย @Roles(...) ติดเหนือ endpoint เพื่อบอกว่าบทบาทไหนเข้าได้ |
