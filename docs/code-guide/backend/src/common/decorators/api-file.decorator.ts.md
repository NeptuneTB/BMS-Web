# `backend/src/common/decorators/api-file.decorator.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/decorators/`](README.md) · ไฟล์จริง: [`backend/src/common/decorators/api-file.decorator.ts`](../../../../../../backend/src/common/decorators/api-file.decorator.ts) · 17 บรรทัด

## ไฟล์นี้ทำอะไร

ป้ายสำหรับเอกสาร API: บอกว่า endpoint นี้รับไฟล์อัปโหลดแบบ multipart ช่อง "file"

## เชื่อมกับไฟล์อื่น

**ใช้ไลบรารีภายนอก:** `@nestjs/common`, `@nestjs/swagger`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/attachments/attachments.controller.ts`](../../modules/attachments/attachments.controller.ts.md)
- [`backend/src/modules/users/profile.controller.ts`](../../modules/users/profile.controller.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ApiFileUpload`

ฟังก์ชัน · export · [บรรทัด 5](../../../../../../backend/src/common/decorators/api-file.decorator.ts#L5)

```ts
export const ApiFileUpload = (description?: string) =>
```

เอกสาร API: อัปโหลดไฟล์เดียวแบบ multipart ช่อง "file"
