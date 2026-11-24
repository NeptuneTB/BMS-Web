# `backend/src/common/dto/error-response.dto.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/dto/`](README.md) · ไฟล์จริง: [`backend/src/common/dto/error-response.dto.ts`](../../../../../../backend/src/common/dto/error-response.dto.ts)

## ไฟล์นี้ทำอะไร

รูปแบบข้อผิดพลาดกลางที่ backend ตอบหน้าเว็บ (ตรงกับ types/api.ts ฝั่งหน้าเว็บ)

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** Error Response Format กลาง */
```

คอมเมนต์

**บรรทัด 2**

```ts
export interface ErrorResponse {
```

เริ่มนิยาม

**บรรทัด 3**

```ts
  statusCode: number;
```

รหัสสถานะ HTTP

**บรรทัด 4**

```ts
  code: string;
```

รหัสข้อผิดพลาดของระบบ

**บรรทัด 5**

```ts
  message: string;
```

ข้อความอธิบาย

**บรรทัด 6**

```ts
  details?: unknown;
```

รายละเอียดเพิ่มเติม (ไม่บังคับ)

**บรรทัด 7**

```ts
  requestId?: string;
```

เลขประจำคำขอ (ไม่บังคับ)

**บรรทัด 8**

```ts
  timestamp: string;
```

เวลาที่เกิด

**บรรทัด 9**

```ts
}
```

ปิดนิยาม
