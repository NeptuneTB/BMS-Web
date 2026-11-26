# `backend/src/modules/auth/auth.service.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/auth/`](README.md) · ไฟล์จริง: [`backend/src/modules/auth/auth.service.ts`](../../../../../../backend/src/modules/auth/auth.service.ts) · 131 บรรทัด

## ไฟล์นี้ทำอะไร

ตรวจ username / รหัสผ่าน, นับครั้งที่ใส่ผิดและล็อกบัญชีชั่วคราว, ออก token และบันทึกการล็อกอิน

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/utils/password.util.ts`](../../common/utils/password.util.ts.md) — `DUMMY_HASH`, `verifyPassword`
- [`backend/src/config/app.config.ts`](../../config/app.config.ts.md) — `appConfig`
- [`backend/src/modules/audit-logs/audit-logs.service.ts`](../audit-logs/audit-logs.service.ts.md) — `AuditLogsService`
- [`backend/src/modules/users/users.repository.ts`](../users/users.repository.ts.md) — `toPublicUser`, `UsersRepository`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/auth/auth.controller.ts`](auth.controller.ts.md)
- [`backend/src/modules/auth/auth.module.ts`](auth.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `AuthService`

Service / Provider · export · [บรรทัด 19](../../../../../../backend/src/modules/auth/auth.service.ts#L19)

```ts
export class AuthService
```

เข้าสู่ระบบ / ออกจากระบบ

#### `AuthService.login`

method · [บรรทัด 32](../../../../../../backend/src/modules/auth/auth.service.ts#L32)

```ts
async login(username: string, password: string, ip: string | null)
```

ตรวจ username/password, บัญชีไม่ถูกระงับ/ไม่ถูกล็อก แล้วคืนบัญชี (controller ออก cookie)

#### `AuthService.me`

method · [บรรทัด 97](../../../../../../backend/src/modules/auth/auth.service.ts#L97)

```ts
async me(userId: string)
```

ข้อมูลบัญชีที่ล็อกอินอยู่

#### `AuthService.logout`

method · [บรรทัด 102](../../../../../../backend/src/modules/auth/auth.service.ts#L102)

```ts
async logout(username: string | null, ip: string | null)
```
