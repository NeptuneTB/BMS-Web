# `frontend/src/api/auth.api.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/auth.api.ts`](../../../../../frontend/src/api/auth.api.ts)

## ไฟล์นี้ทำอะไร

ฟังก์ชันเรื่องเข้าสู่ระบบ 3 ตัว: login (เข้าสู่ระบบ), logout (ออกจากระบบ), me (ถามว่าใครล็อกอินอยู่)
ถูกเรียกจาก context/AuthContext.tsx เท่านั้น ตอนนี้ตอบจาก backend ปลอม (mocks/handlers.ts)

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/config/env.ts`](../config/env.ts.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/types/user.ts`](../types/user.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/context/AuthContext.tsx`](../context/AuthContext.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import type { User } from '../types/user'
```

ดึงชนิดข้อมูลผู้ใช้ (บอกว่าผลที่ได้กลับมามีหน้าตาแบบไหน)

**บรรทัด 2**

```ts
import { env } from '../config/env'
```

ดึงค่าตั้ง (ดูว่าใช้ข้อมูลจำลองไหม)

**บรรทัด 4**

```ts
/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
```

คอมเมนต์อธิบายบรรทัดถัดไป

**บรรทัด 5**

```ts
const mock = () => import('../mocks/handlers')
```

ฟังก์ชันย่อ mock: โหลดไฟล์ backend ปลอมเมื่อถูกเรียกครั้งแรกเท่านั้น (import แบบนี้ทำให้ตอนใช้ backend จริง ไฟล์ปลอมจะไม่ถูกโหลดเลย เว็บจึงเบาลง)

**บรรทัด 7**

```ts
/** เข้าสู่ระบบ — คืนบัญชีที่ล็อกอินสำเร็จ */
```

คอมเมนต์

**บรรทัด 8**

```ts
export async function login(username: string, password: string): Promise<User | null> {
```

ฟังก์ชัน login รับ username และ password — async = ทำงานแบบรอผล, Promise<User | null> = ผลที่ได้คือผู้ใช้ หรือ null ถ้ารหัสผิด

**บรรทัด 9**

```ts
  if (env.useMock) return (await mock()).login(username, password)
```

ถ้าใช้ข้อมูลจำลอง: รอโหลด backend ปลอม แล้วให้มันตรวจรหัส ส่งผลกลับทันที (await = รอจนเสร็จ)

**บรรทัด 10**

```ts
  // TODO: POST /auth/login
```

ที่อยู่ API จริงที่จะเรียกในอนาคต: POST /auth/login

**บรรทัด 11**

```ts
  return null
```

ตอนนี้ยังไม่มี backend จริง จึงคืน null (เท่ากับ "ล็อกอินไม่สำเร็จ")

**บรรทัด 12**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 14**

```ts
/** ออกจากระบบ */
```

คอมเมนต์

**บรรทัด 15**

```ts
export async function logout(): Promise<void> {
```

ฟังก์ชัน logout ไม่คืนค่าอะไร (void)

**บรรทัด 16**

```ts
  if (env.useMock) return (await mock()).logout()
```

ถ้าใช้ข้อมูลจำลอง ให้ backend ปลอมล้างสถานะล็อกอิน

**บรรทัด 17**

```ts
  // TODO: POST /auth/logout
```

ที่อยู่ API จริงในอนาคต

**บรรทัด 18**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 20**

```ts
/** บัญชีที่ล็อกอินอยู่ (null = ยังไม่ล็อกอิน) */
```

คอมเมนต์

**บรรทัด 21**

```ts
export async function me(): Promise<User | null> {
```

ฟังก์ชัน me — ถามว่าใครล็อกอินอยู่

**บรรทัด 22**

```ts
  if (env.useMock) return (await mock()).me()
```

ถ้าใช้ข้อมูลจำลอง ถาม backend ปลอม

**บรรทัด 23**

```ts
  // TODO: GET /auth/me
```

ที่อยู่ API จริงในอนาคต

**บรรทัด 24**

```ts
  return null
```

ยังไม่มี backend จริง คืน null (ไม่มีใครล็อกอิน)

**บรรทัด 25**

```ts
}
```

ปิดฟังก์ชัน
