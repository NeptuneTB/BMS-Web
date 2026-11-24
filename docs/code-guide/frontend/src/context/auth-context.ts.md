# `frontend/src/context/auth-context.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/context/`](README.md) · ไฟล์จริง: [`frontend/src/context/auth-context.ts`](../../../../../frontend/src/context/auth-context.ts)

## ไฟล์นี้ทำอะไร

สร้าง "กล่องข้อมูลกลาง" ของการล็อกอิน (AuthContext) — หน้าไหนก็หยิบไปถามได้ว่าใครล็อกอินอยู่
ไฟล์นี้แค่ "สร้างกล่องเปล่า" กับบอกว่าในกล่องมีอะไร ส่วนการใส่ของจริงอยู่ใน AuthContext.tsx

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/types/user.ts`](../types/user.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/context/AuthContext.tsx`](AuthContext.tsx.md)
- [`frontend/src/hooks/useAuth.ts`](../hooks/useAuth.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { createContext } from 'react'
```

ดึง createContext — ใช้สร้างกล่องข้อมูลกลาง

**บรรทัด 2**

```ts
import type { User } from '../types/user'
```

ดึงชนิดข้อมูลผู้ใช้

**บรรทัด 4**

```ts
export interface AuthState {
```

เริ่มบอกว่าในกล่อง (AuthState) มีอะไรบ้าง

**บรรทัด 5**

```ts
  user: User | null
```

user — ผู้ใช้ที่ล็อกอินอยู่ หรือ null ถ้ายังไม่มีใครล็อกอิน

**บรรทัด 6–7**

```ts
  /** ตรวจสถานะล็อกอินครั้งแรกเสร็จแล้ว */
  ready: boolean
```

ready — ตรวจสถานะล็อกอินตอนเปิดเว็บเสร็จแล้วหรือยัง (true/false)

**บรรทัด 8**

```ts
  login: (username: string, password: string) => Promise<void>
```

login — ฟังก์ชันเข้าสู่ระบบ รับ username และ password (Promise = ทำงานแบบรอผล)

**บรรทัด 9**

```ts
  logout: () => Promise<void>
```

logout — ฟังก์ชันออกจากระบบ

**บรรทัด 10**

```ts
  refresh: () => Promise<void>
```

refresh — ฟังก์ชันโหลดข้อมูลผู้ใช้ใหม่ (เช่น หลังแก้โปรไฟล์)

**บรรทัด 11**

```ts
}
```

ปิดคำบอก

**บรรทัด 13**

```ts
export const AuthContext = createContext<AuthState | null>(null)
```

สร้างกล่องจริงและส่งออก ค่าเริ่มต้นคือ null (ยังไม่มีของ) จนกว่า AuthProvider จะใส่ของให้
