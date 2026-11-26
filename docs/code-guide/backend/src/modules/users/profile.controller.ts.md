# `backend/src/modules/users/profile.controller.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/users/`](README.md) · ไฟล์จริง: [`backend/src/modules/users/profile.controller.ts`](../../../../../../backend/src/modules/users/profile.controller.ts) · 77 บรรทัด

## ไฟล์นี้ทำอะไร

API My Account: ดู / แก้โปรไฟล์, รูปโปรไฟล์, เปลี่ยนรหัสผ่าน (ทุกบทบาท)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/decorators/api-file.decorator.ts`](../../common/decorators/api-file.decorator.ts.md) — `ApiFileUpload`
- [`backend/src/common/auth/auth-user.ts`](../../common/auth/auth-user.ts.md) — `AuthUser`
- [`backend/src/common/decorators/current-user.decorator.ts`](../../common/decorators/current-user.decorator.ts.md) — `CurrentUser`
- [`backend/src/modules/auth/session.service.ts`](../auth/session.service.ts.md) — `SessionService`
- [`backend/src/modules/users/dto/change-password.dto.ts`](dto/change-password.dto.ts.md) — `ChangePasswordDto`
- [`backend/src/modules/users/dto/update-user.dto.ts`](dto/update-user.dto.ts.md) — `UpdateProfileDto`
- [`backend/src/modules/users/users.service.ts`](users.service.ts.md) — `UsersService`

**ใช้ไลบรารีภายนอก:** `@nestjs/swagger`, `@nestjs/common`, `@nestjs/platform-express`, `express`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/users/users.module.ts`](users.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ProfileController`

Controller (รับคำขอ API) · export · [บรรทัด 27](../../../../../../backend/src/modules/users/profile.controller.ts#L27)

```ts
export class ProfileController
```

My Account: Edit profile + Change password (ทุกบทบาท)

#### `ProfileController.getProfile`

method · [บรรทัด 36](../../../../../../backend/src/modules/users/profile.controller.ts#L36)

**API:** `GET /api/v1/profile`

```ts
getProfile(@CurrentUser() user: AuthUser)
```

ข้อมูลโปรไฟล์ตัวเอง

#### `ProfileController.updateProfile`

method · [บรรทัด 42](../../../../../../backend/src/modules/users/profile.controller.ts#L42)

**API:** `PATCH /api/v1/profile`

```ts
updateProfile(@Body() dto: UpdateProfileDto, @CurrentUser() user: AuthUser)
```

แก้ไขโปรไฟล์

#### `ProfileController.uploadAvatar`

method · [บรรทัด 48](../../../../../../backend/src/modules/users/profile.controller.ts#L48)

**API:** `POST /api/v1/profile/avatar`

```ts
uploadAvatar( @UploadedFile() file: UploadedFileLike | undefined, @CurrentUser() user: AuthUser, )
```

อัปโหลดรูปโปรไฟล์ (multipart field "file")

#### `ProfileController.changePassword`

method · [บรรทัด 61](../../../../../../backend/src/modules/users/profile.controller.ts#L61)

**API:** `POST /api/v1/profile/password`

```ts
async changePassword( @Body() dto: ChangePasswordDto, @CurrentUser() user: AuthUser, @Req() req: Request, @Res({ passthrough: true }) res: Response, )
```

เปลี่ยนรหัสผ่าน — session อื่นถูกตัด ส่วนเครื่องนี้ได้ cookie ใหม่
