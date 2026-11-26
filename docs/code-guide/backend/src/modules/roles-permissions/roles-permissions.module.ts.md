# `backend/src/modules/roles-permissions/roles-permissions.module.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/roles-permissions/`](README.md) · ไฟล์จริง: [`backend/src/modules/roles-permissions/roles-permissions.module.ts`](../../../../../../backend/src/modules/roles-permissions/roles-permissions.module.ts) · 14 บรรทัด

## ไฟล์นี้ทำอะไร

ทะเบียนโมดูลสิทธิ์ตามบทบาท (PermissionsService ใช้ได้ทุกโมดูล)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/modules/roles-permissions/permissions.service.ts`](permissions.service.ts.md) — `PermissionsService`
- [`backend/src/modules/roles-permissions/roles-permissions.controller.ts`](roles-permissions.controller.ts.md) — `RolesPermissionsController`
- [`backend/src/modules/roles-permissions/roles-permissions.service.ts`](roles-permissions.service.ts.md) — `RolesPermissionsService`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/app.module.ts`](../../app.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `RolesPermissionsModule`

Module (ทะเบียนโมดูล) · export · [บรรทัด 7](../../../../../../backend/src/modules/roles-permissions/roles-permissions.module.ts#L7)

```ts
export class RolesPermissionsModule {}
```

สิทธิ์ตามบทบาท — PermissionsService ใช้ได้ทุกโมดูล (global)
