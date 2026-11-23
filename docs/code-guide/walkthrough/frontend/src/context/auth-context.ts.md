# `frontend/src/context/auth-context.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/context/auth-context.ts`](../../../../../../frontend/src/context/auth-context.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

สร้าง "กล่องข้อมูลกลาง" ของการล็อกอิน (AuthContext) — หน้าไหนก็หยิบไปถามได้ว่าใครล็อกอินอยู่
ไฟล์นี้แค่ "สร้างกล่องเปล่า" กับบอกว่าในกล่องมีอะไร ส่วนการใส่ของจริงอยู่ใน AuthContext.tsx

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (15 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 16**

```ts
import { createContext } from 'react'
```

ดึง createContext — ใช้สร้างกล่องข้อมูลกลาง

**บรรทัด 17**

```ts
import type { User } from '../types/user'
```

ดึงชนิดข้อมูลผู้ใช้

**บรรทัด 19**

```ts
export interface AuthState {
```

เริ่มบอกว่าในกล่อง (AuthState) มีอะไรบ้าง

**บรรทัด 20**

```ts
  user: User | null
```

user — ผู้ใช้ที่ล็อกอินอยู่ หรือ null ถ้ายังไม่มีใครล็อกอิน

**บรรทัด 21–22**

```ts
  /** ตรวจสถานะล็อกอินครั้งแรกเสร็จแล้ว */
  ready: boolean
```

ready — ตรวจสถานะล็อกอินตอนเปิดเว็บเสร็จแล้วหรือยัง (true/false)

**บรรทัด 23**

```ts
  login: (username: string, password: string) => Promise<void>
```

login — ฟังก์ชันเข้าสู่ระบบ รับ username และ password (Promise = ทำงานแบบรอผล)

**บรรทัด 24**

```ts
  logout: () => Promise<void>
```

logout — ฟังก์ชันออกจากระบบ

**บรรทัด 25**

```ts
  refresh: () => Promise<void>
```

refresh — ฟังก์ชันโหลดข้อมูลผู้ใช้ใหม่ (เช่น หลังแก้โปรไฟล์)

**บรรทัด 26**

```ts
}
```

ปิดคำบอก

**บรรทัด 28**

```ts
export const AuthContext = createContext<AuthState | null>(null)
```

สร้างกล่องจริงและส่งออก ค่าเริ่มต้นคือ null (ยังไม่มีของ) จนกว่า AuthProvider จะใส่ของให้
