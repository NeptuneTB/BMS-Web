# `backend/src/common/interceptors/`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์แม่](../README.md)

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`audit-log.interceptor.ts`](audit-log.interceptor.ts.md) | ด่านดักผ่านที่จะบันทึก audit log อัตโนมัติเมื่อมีการเปลี่ยนข้อมูล |
| [`logging.interceptor.ts`](logging.interceptor.ts.md) | ด่านดักผ่านที่จะเขียน log คำขอ/คำตอบ และเวลาที่ใช้ |
| [`request-id.interceptor.ts`](request-id.interceptor.ts.md) | ด่านดักผ่านที่จะติดเลขประจำคำขอ (ใช้ตามรอยปัญหาใน log) |
| [`transform-response.interceptor.ts`](transform-response.interceptor.ts.md) | ด่านดักผ่านที่จะห่อคำตอบทุกครั้งให้อยู่ในรูปแบบเดียวกัน { data, meta } |
