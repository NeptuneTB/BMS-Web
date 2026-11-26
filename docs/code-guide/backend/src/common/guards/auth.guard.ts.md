# `backend/src/common/guards/auth.guard.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/guards/`](README.md) · ไฟล์จริง: [`backend/src/common/guards/auth.guard.ts`](../../../../../../backend/src/common/guards/auth.guard.ts) · 69 บรรทัด

## ไฟล์นี้ทำอะไร

ยามหน้าประตู API: ตรวจ token ใน cookie ว่าถูกต้อง ไม่หมดอายุ บัญชียังใช้งานได้ และรุ่น token ตรงกัน (เปลี่ยนรหัสผ่าน / ระงับบัญชี = token เก่าใช้ไม่ได้ทันที) แล้วแนบผู้ใช้ + สิทธิ์ไว้กับคำขอ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/config/app.config.ts`](../../config/app.config.ts.md) — `appConfig`
- [`backend/src/database/prisma.service.ts`](../../database/prisma.service.ts.md) — `PrismaService`
- [`backend/src/modules/roles-permissions/permissions.service.ts`](../../modules/roles-permissions/permissions.service.ts.md) — `PermissionsService`
- [`backend/src/common/auth/auth-user.ts`](../auth/auth-user.ts.md) — `AuthUser`
- [`backend/src/common/decorators/public.decorator.ts`](../decorators/public.decorator.ts.md) — `IS_PUBLIC_KEY`
- [`backend/src/common/utils/token.util.ts`](../utils/token.util.ts.md) — `readCookie`, `verifyToken`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`, `@nestjs/core`, `express`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/app.module.ts`](../../app.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `AuthGuard`

Service / Provider · export · [บรรทัด 20](../../../../../../backend/src/common/guards/auth.guard.ts#L20)

```ts
export class AuthGuard implements CanActivate
```

ยามหน้าประตู API (ใช้กับทุก endpoint ยกเว้นที่ติด @Public)
ตรวจ token ใน cookie → บัญชียังใช้งานได้ และรุ่น token ตรงกับในฐานข้อมูล (เปลี่ยนรหัสผ่าน / ระงับแล้ว token เก่าใช้ไม่ได้ทันที)

#### `AuthGuard.canActivate`

method · [บรรทัด 28](../../../../../../backend/src/common/guards/auth.guard.ts#L28)

```ts
async canActivate(context: ExecutionContext): Promise<boolean>
```

#### `AuthGuard.resolveUser`

method · [บรรทัด 44](../../../../../../backend/src/common/guards/auth.guard.ts#L44)

```ts
private async resolveUser(req: Request): Promise<AuthUser | null>
```

อ่านผู้ใช้จาก cookie (ไม่มี / ไม่ถูกต้อง = null)
