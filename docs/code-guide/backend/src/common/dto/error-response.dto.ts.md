# `backend/src/common/dto/error-response.dto.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/dto/`](README.md) · ไฟล์จริง: [`backend/src/common/dto/error-response.dto.ts`](../../../../../../backend/src/common/dto/error-response.dto.ts) · 10 บรรทัด

## ไฟล์นี้ทำอะไร

รูปแบบ error กลางที่ API ส่งกลับทุกครั้ง (statusCode, message, path, เวลา) — ใช้ในเอกสาร API

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/common/filters/http-exception.filter.ts`](../filters/http-exception.filter.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ErrorResponse`

ชนิดข้อมูล (type) · export · [บรรทัด 2](../../../../../../backend/src/common/dto/error-response.dto.ts#L2)

```ts
export interface ErrorResponse {
```

Error Response Format กลาง
