# `backend/src/common/guards/`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์แม่](../README.md)

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`auth.guard.ts`](auth.guard.ts.md) | ยามตรวจการล็อกอิน: token ถูกต้องไหม บัญชียังใช้งานได้ไหม |
| [`data-scope.guard.ts`](data-scope.guard.ts.md) | ยามตรวจขอบเขตข้อมูล: กันไม่ให้ดู/แก้ข้อมูลที่ไม่ใช่ของตัวเองด้วยการเดารหัส (IDOR) |
| [`permissions.guard.ts`](permissions.guard.ts.md) | ยามตรวจสิทธิ์ตามป้าย @RequirePermissions() |
| [`roles.guard.ts`](roles.guard.ts.md) | ยามตรวจบทบาทตามป้าย @Roles() |
