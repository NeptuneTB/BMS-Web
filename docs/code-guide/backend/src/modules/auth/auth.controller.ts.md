# `backend/src/modules/auth/auth.controller.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/auth/`](README.md) · ไฟล์จริง: [`backend/src/modules/auth/auth.controller.ts`](../../../../../../backend/src/modules/auth/auth.controller.ts) · 74 บรรทัด

## ไฟล์นี้ทำอะไร

API เข้าสู่ระบบ / ออกจากระบบ / ดูบัญชีที่ล็อกอินอยู่

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../../common/auth/auth-user.ts.md) — `AuthUser`
- [`backend/src/common/decorators/current-user.decorator.ts`](../../common/decorators/current-user.decorator.ts.md) — `CurrentUser`
- [`backend/src/common/decorators/public.decorator.ts`](../../common/decorators/public.decorator.ts.md) — `Public`
- [`backend/src/modules/users/users.repository.ts`](../users/users.repository.ts.md) — `toPublicUser`
- [`backend/src/modules/auth/auth.service.ts`](auth.service.ts.md) — `AuthService`
- [`backend/src/modules/auth/dto/login.dto.ts`](dto/login.dto.ts.md) — `LoginDto`
- [`backend/src/modules/roles-permissions/permissions.service.ts`](../roles-permissions/permissions.service.ts.md) — `PermissionsService`
- [`backend/src/modules/auth/session.service.ts`](session.service.ts.md) — `SessionService`

**ใช้ไลบรารีภายนอก:** `@nestjs/swagger`, `@nestjs/common`, `express`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/auth/auth.module.ts`](auth.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `AuthController`

Controller (รับคำขอ API) · export · [บรรทัด 22](../../../../../../backend/src/modules/auth/auth.controller.ts#L22)

```ts
export class AuthController
```

POST /auth/login, /auth/logout, GET /auth/me

#### `AuthController.login`

method · [บรรทัด 32](../../../../../../backend/src/modules/auth/auth.controller.ts#L32)

**API:** `POST /api/v1/auth/login` (ไม่ต้องล็อกอิน)

```ts
async login( @Body() dto: LoginDto, @Req() req: Request, @Res({ passthrough: true }) res: Response, )
```

เข้าสู่ระบบ — ตั้ง cookie HttpOnly แล้วคืนบัญชี

#### `AuthController.logout`

method · [บรรทัด 53](../../../../../../backend/src/modules/auth/auth.controller.ts#L53)

**API:** `POST /api/v1/auth/logout` (ไม่ต้องล็อกอิน)

```ts
async logout( @CurrentUser() user: AuthUser | undefined, @Req() req: Request, @Res({ passthrough: true }) res: Response, )
```

ออกจากระบบ (ลบ cookie)

#### `AuthController.me`

method · [บรรทัด 66](../../../../../../backend/src/modules/auth/auth.controller.ts#L66)

**API:** `GET /api/v1/auth/me` (ไม่ต้องล็อกอิน)

```ts
async me(@CurrentUser() user: AuthUser | undefined)
```

บัญชีที่ล็อกอินอยู่ (ยังไม่ล็อกอิน = null)
