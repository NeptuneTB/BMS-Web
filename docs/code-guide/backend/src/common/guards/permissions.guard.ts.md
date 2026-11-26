# `backend/src/common/guards/permissions.guard.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/guards/`](README.md) · ไฟล์จริง: [`backend/src/common/guards/permissions.guard.ts`](../../../../../../backend/src/common/guards/permissions.guard.ts) · 29 บรรทัด

## ไฟล์นี้ทำอะไร

ยามตรวจสิทธิ์: อ่านป้าย @RequirePermissions แล้วดูว่าผู้ใช้มีสิทธิ์นั้นหรือไม่ ไม่มี → 403

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../auth/auth-user.ts.md) — `AuthUser`
- [`backend/src/common/decorators/permissions.decorator.ts`](../decorators/permissions.decorator.ts.md) — `PERMISSIONS_KEY`
- [`packages/shared/src/index.ts`](../../../../packages/shared/src/index.ts.md) — `Permission`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`, `@nestjs/core`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/app.module.ts`](../../app.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `PermissionsGuard`

Service / Provider · export · [บรรทัด 13](../../../../../../backend/src/common/guards/permissions.guard.ts#L13)

```ts
export class PermissionsGuard implements CanActivate
```

ตรวจสิทธิ์ตาม @RequirePermissions() (สิทธิ์ของผู้ใช้ AuthGuard โหลดไว้ใน request.user)

#### `PermissionsGuard.canActivate`

method · [บรรทัด 17](../../../../../../backend/src/common/guards/permissions.guard.ts#L17)

```ts
canActivate(context: ExecutionContext): boolean
```
