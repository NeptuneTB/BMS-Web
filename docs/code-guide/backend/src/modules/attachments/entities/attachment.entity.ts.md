# `backend/src/modules/attachments/entities/attachment.entity.ts`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/attachments/entities/`](README.md) · ไฟล์จริง: [`backend/src/modules/attachments/entities/attachment.entity.ts`](../../../../../../../backend/src/modules/attachments/entities/attachment.entity.ts) · 8 บรรทัด

## ไฟล์นี้ทำอะไร

รูปแบบข้อมูลไฟล์แนบที่ส่งให้หน้าเว็บ (ชื่อ ชนิด ขนาด เวลา)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/attachments/attachments.service.ts`](../attachments.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `AttachmentDto`

ชนิดข้อมูล (type) · export · [บรรทัด 2](../../../../../../../backend/src/modules/attachments/entities/attachment.entity.ts#L2)

```ts
export interface AttachmentDto {
```

ไฟล์แนบที่ส่งให้หน้าเว็บ (หน้าเว็บสร้าง URL ดาวน์โหลดจาก id เอง)
