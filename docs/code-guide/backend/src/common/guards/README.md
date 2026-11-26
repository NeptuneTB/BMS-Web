# `backend/src/common/guards/`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์แม่](../README.md)

ยามตรวจคำขอก่อนถึง controller: ล็อกอินแล้วหรือยัง (AuthGuard) และมีสิทธิ์ไหม (PermissionsGuard)

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`auth.guard.ts`](auth.guard.ts.md) | ยามหน้าประตู API: ตรวจ token ใน cookie ว่าถูกต้อง ไม่หมดอายุ บัญชียังใช้งานได้ และรุ่น token ตรงกัน (เปลี่ยนรหัสผ่าน / ระงับบัญชี = token เก่าใช้ไม่ได้ทันที) แล้วแนบผู้ใช้ + สิทธิ์ไว้กับคำขอ |
| [`permissions.guard.ts`](permissions.guard.ts.md) | ยามตรวจสิทธิ์: อ่านป้าย @RequirePermissions แล้วดูว่าผู้ใช้มีสิทธิ์นั้นหรือไม่ ไม่มี → 403 |
