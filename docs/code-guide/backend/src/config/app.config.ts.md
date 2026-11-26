# `backend/src/config/app.config.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `backend/src/config/`](README.md) · ไฟล์จริง: [`backend/src/config/app.config.ts`](../../../../../backend/src/config/app.config.ts) · 59 บรรทัด

## ไฟล์นี้ทำอะไร

ค่าตั้งหลักของ API จาก .env (พอร์ต, CORS, token, cookie, ล็อกบัญชี, ชนิด/ขนาดไฟล์, ความยาวรหัสผ่าน, Swagger) และตรวจค่าที่อันตรายก่อนเปิดระบบจริง

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/validators/file-type.validator.ts`](../common/validators/file-type.validator.ts.md) — `KNOWN_FILE_TYPES`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/common/guards/auth.guard.ts`](../common/guards/auth.guard.ts.md)
- [`backend/src/common/utils/date.util.ts`](../common/utils/date.util.ts.md)
- [`backend/src/config/index.ts`](index.ts.md)
- [`backend/src/config/swagger.ts`](swagger.ts.md)
- [`backend/src/database/prisma.service.ts`](../database/prisma.service.ts.md)
- [`backend/src/main.ts`](../main.ts.md)
- [`backend/src/modules/attachments/attachments.controller.ts`](../modules/attachments/attachments.controller.ts.md)
- [`backend/src/modules/attachments/attachments.service.ts`](../modules/attachments/attachments.service.ts.md)
- [`backend/src/modules/auth/auth.service.ts`](../modules/auth/auth.service.ts.md)
- [`backend/src/modules/auth/session.service.ts`](../modules/auth/session.service.ts.md)
- [`backend/src/modules/client-config/client-config.controller.ts`](../modules/client-config/client-config.controller.ts.md)
- [`backend/src/modules/users/users.service.ts`](../modules/users/users.service.ts.md)
- [`backend/src/openapi.ts`](../openapi.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `parseList`

ฟังก์ชัน · [บรรทัด 6](../../../../../backend/src/config/app.config.ts#L6)

```ts
function parseList(v: string)
```

'pdf, .DOCX ,zip' -> ['pdf', 'docx', 'zip']

### `appConfig`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 17](../../../../../backend/src/config/app.config.ts#L17)

```ts
export const appConfig = {
```

### `assertSafeConfig`

ฟังก์ชัน · export · [บรรทัด 44](../../../../../backend/src/config/app.config.ts#L44)

```ts
export function assertSafeConfig()
```

ตรวจค่าตั้งก่อนเปิดระบบ (ค่าผิดรูปแบบ → หยุดทันที, ค่าอันตรายบนเครื่องจริง)
