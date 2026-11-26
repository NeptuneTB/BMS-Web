# `backend/src/modules/roles-permissions/`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์แม่](../README.md)

สิทธิ์ตามบทบาท: อ่านจากตาราง role_permissions (มี cache) และหน้า Settings ให้ Super Admin แก้

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`permissions.service.ts`](permissions.service.ts.md) | อ่านสิทธิ์ของแต่ละบทบาทจากตาราง role_permissions (เก็บ cache 30 วินาที) — AuthGuard ใช้แนบสิทธิ์ให้ผู้ใช้ |
| [`roles-permissions.controller.ts`](roles-permissions.controller.ts.md) | API สิทธิ์ตามบทบาท (Super Admin): ดูสิทธิ์ทั้งหมด และตั้งสิทธิ์ของบทบาท |
| [`roles-permissions.module.ts`](roles-permissions.module.ts.md) | ทะเบียนโมดูลสิทธิ์ตามบทบาท (PermissionsService ใช้ได้ทุกโมดูล) |
| [`roles-permissions.service.ts`](roles-permissions.service.ts.md) | กฎของหน้าสิทธิ์ตามบทบาท: สิทธิ์ที่ล็อกไว้เปลี่ยนไม่ได้ (กัน Super Admin ล็อกตัวเองออก) แล้วล้าง cache |
