# `backend/src/modules/auth/session.service.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/auth/`](README.md) · ไฟล์จริง: [`backend/src/modules/auth/session.service.ts`](../../../../../../backend/src/modules/auth/session.service.ts) · 42 บรรทัด

## ไฟล์นี้ทำอะไร

ออก / ลบ cookie ล็อกอิน (HttpOnly — JavaScript อ่านไม่ได้, SameSite — กันเว็บอื่นส่งคำขอแทน)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/config/app.config.ts`](../../config/app.config.ts.md) — `appConfig`
- [`backend/src/common/utils/token.util.ts`](../../common/utils/token.util.ts.md) — `parseDuration`, `signToken`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`, `express`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/auth/auth.controller.ts`](auth.controller.ts.md)
- [`backend/src/modules/auth/auth.module.ts`](auth.module.ts.md)
- [`backend/src/modules/users/profile.controller.ts`](../users/profile.controller.ts.md)
- [`backend/src/modules/users/users.module.ts`](../users/users.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `SessionService`

Service / Provider · export · [บรรทัด 12](../../../../../../backend/src/modules/auth/session.service.ts#L12)

```ts
export class SessionService
```

ออก / ลบ cookie ล็อกอิน
- HttpOnly: JavaScript ฝั่งหน้าเว็บอ่าน token ไม่ได้ (กันขโมยผ่าน XSS)
- SameSite=Strict: เว็บอื่นส่งคำขอพร้อม cookie นี้ไม่ได้ (กัน CSRF)
- Secure: ส่งเฉพาะ HTTPS (production)

#### `SessionService.issue`

method · [บรรทัด 14](../../../../../../backend/src/modules/auth/session.service.ts#L14)

```ts
issue(res: Response, userId: string, tokenVersion: number, _req?: Request)
```

#### `SessionService.clear`

method · [บรรทัด 33](../../../../../../backend/src/modules/auth/session.service.ts#L33)

```ts
clear(res: Response)
```
