# `backend/src/common/utils/token.util.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/utils/`](README.md) · ไฟล์จริง: [`backend/src/common/utils/token.util.ts`](../../../../../../backend/src/common/utils/token.util.ts) · 74 บรรทัด

## ไฟล์นี้ทำอะไร

token ล็อกอิน: สร้างและตรวจ token แบบลงลายเซ็น HMAC (มีวันหมดอายุ และรุ่นของ token) และอ่าน cookie จากคำขอ

## เชื่อมกับไฟล์อื่น

**ใช้ไลบรารีภายนอก:** `node:crypto`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/common/guards/auth.guard.ts`](../guards/auth.guard.ts.md)
- [`backend/src/common/utils/token.util.spec.ts`](token.util.spec.ts.md)
- [`backend/src/modules/auth/session.service.ts`](../../modules/auth/session.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `TokenPayload`

ชนิดข้อมูล (type) · export · [บรรทัด 4](../../../../../../backend/src/common/utils/token.util.ts#L4)

```ts
export interface TokenPayload {
```

ข้อมูลใน token ล็อกอิน: รหัสผู้ใช้, รุ่นของ token (ตรงกับ users.token_version), เวลาหมดอายุ (วินาที)

### `b64url`

ฟังก์ชัน · [บรรทัด 10](../../../../../../backend/src/common/utils/token.util.ts#L10)

```ts
const b64url = (buf: Buffer | string) => Buffer.from(buf).toString('base64url');
```

### `parseDuration`

ฟังก์ชัน · export · [บรรทัด 13](../../../../../../backend/src/common/utils/token.util.ts#L13)

```ts
export function parseDuration(s: string): number
```

แปลง "15m" / "12h" / "1d" / "3600" เป็นวินาที

### `signToken`

ฟังก์ชัน · export · [บรรทัด 26](../../../../../../backend/src/common/utils/token.util.ts#L26)

```ts
export function signToken(payload: TokenPayload, secret: string): string
```

สร้าง token แบบ HMAC-SHA256 (รูปแบบ payload.signature)

### `verifyToken`

ฟังก์ชัน · export · [บรรทัด 33](../../../../../../backend/src/common/utils/token.util.ts#L33)

```ts
export function verifyToken( token: string, secret: string, nowSec = Math.floor(Date.now() / 1000), ): TokenPayload | null
```

ตรวจลายเซ็นและวันหมดอายุ — ไม่ผ่านคืน null

### `readCookie`

ฟังก์ชัน · export · [บรรทัด 62](../../../../../../backend/src/common/utils/token.util.ts#L62)

```ts
export function readCookie( header: string | undefined, name: string, ): string | null
```

อ่านค่า cookie ตามชื่อจาก header Cookie
