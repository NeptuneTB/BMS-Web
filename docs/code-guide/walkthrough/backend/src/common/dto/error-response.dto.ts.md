# `backend/src/common/dto/error-response.dto.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/dto/error-response.dto.ts`](../../../../../../../backend/src/common/dto/error-response.dto.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

รูปแบบข้อผิดพลาดกลางที่ backend ตอบหน้าเว็บ (ตรงกับ types/api.ts ฝั่งหน้าเว็บ)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
/** Error Response Format กลาง */
```

คอมเมนต์

**บรรทัด 11**

```ts
export interface ErrorResponse {
```

เริ่มนิยาม

**บรรทัด 12**

```ts
  statusCode: number;
```

รหัสสถานะ HTTP

**บรรทัด 13**

```ts
  code: string;
```

รหัสข้อผิดพลาดของระบบ

**บรรทัด 14**

```ts
  message: string;
```

ข้อความอธิบาย

**บรรทัด 15**

```ts
  details?: unknown;
```

รายละเอียดเพิ่มเติม (ไม่บังคับ)

**บรรทัด 16**

```ts
  requestId?: string;
```

เลขประจำคำขอ (ไม่บังคับ)

**บรรทัด 17**

```ts
  timestamp: string;
```

เวลาที่เกิด

**บรรทัด 18**

```ts
}
```

ปิดนิยาม
