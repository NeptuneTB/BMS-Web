# `backend/src/modules/client-config/client-config.controller.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/client-config/`](README.md) · ไฟล์จริง: [`backend/src/modules/client-config/client-config.controller.ts`](../../../../../../backend/src/modules/client-config/client-config.controller.ts) · 20 บรรทัด

## ไฟล์นี้ทำอะไร

API GET /client-config: ส่งค่าตั้งที่หน้าเว็บใช้ตรวจข้อมูลก่อนส่ง (ความยาวรหัสผ่าน ชนิด/ขนาดไฟล์)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/validators/file-type.validator.ts`](../../common/validators/file-type.validator.ts.md) — `IMAGE_EXTENSIONS`
- [`backend/src/config/app.config.ts`](../../config/app.config.ts.md) — `appConfig`

**ใช้ไลบรารีภายนอก:** `@nestjs/swagger`, `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/client-config/client-config.module.ts`](client-config.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ClientConfigController`

Controller (รับคำขอ API) · export · [บรรทัด 7](../../../../../../backend/src/modules/client-config/client-config.controller.ts#L7)

```ts
export class ClientConfigController
```

ค่าตั้งที่หน้าเว็บต้องใช้ตรวจข้อมูลก่อนส่ง (อ่านจาก .env ของ backend ที่เดียว) — ต้องล็อกอิน

#### `ClientConfigController.get`

method · [บรรทัด 10](../../../../../../backend/src/modules/client-config/client-config.controller.ts#L10)

**API:** `GET /api/v1/client-config`

```ts
get()
```
