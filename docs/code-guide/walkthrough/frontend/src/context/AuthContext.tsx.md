# `frontend/src/context/AuthContext.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/context/AuthContext.tsx`](../../../../../../frontend/src/context/AuthContext.tsx) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

ตัวจัดการการล็อกอินจริง (AuthProvider) — ตอนเปิดเว็บจะถาม backend ว่าใครล็อกอินอยู่ แล้วใส่ข้อมูลผู้ใช้
และฟังก์ชัน login / logout ลงในกล่องข้อมูลกลาง ให้ทุกหน้าใช้ผ่าน useAuth()

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (16 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 17**

```tsx
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
```

ดึงเครื่องมือของ React: useState (เก็บค่า), useEffect (ทำหลังวาดหน้า), useCallback / useMemo (จำฟังก์ชัน/ค่าไว้ไม่สร้างใหม่ทุกรอบ ช่วยให้เร็วขึ้น)

**บรรทัด 18**

```tsx
import * as authApi from '../api/auth.api'
```

ดึงฟังก์ชันทั้งหมดใน auth.api (me, login, logout) มาใช้ในชื่อ authApi

**บรรทัด 19**

```tsx
import type { User } from '../types/user'
```

ดึงชนิดข้อมูลผู้ใช้

**บรรทัด 20**

```tsx
import { AuthContext, type AuthState } from './auth-context'
```

ดึงกล่องข้อมูลกลางและคำบอกว่าในกล่องมีอะไร

**บรรทัด 22**

```tsx
/** เก็บบัญชีที่ล็อกอิน + login / logout / สลับบัญชี (ใช้ AuthContext จาก ./auth-context) */
```

คอมเมนต์อธิบาย

**บรรทัด 23**

```tsx
export function AuthProvider({ children }: { children: ReactNode }) {
```

ประกาศชิ้นส่วน AuthProvider รับ children (หน้าทั้งหมด)

**บรรทัด 24**

```tsx
  const [user, setUser] = useState<User | null>(null)
```

ช่องเก็บผู้ใช้ที่ล็อกอิน เริ่มต้นเป็น null (ยังไม่รู้) — setUser ใช้เปลี่ยนค่า

**บรรทัด 25**

```tsx
  const [ready, setReady] = useState(false)
```

ช่องเก็บว่าตรวจเสร็จหรือยัง เริ่มต้นเป็น false

**บรรทัด 27–29**

```tsx
  const refresh = useCallback(async () => {
    setUser(await authApi.me())
  }, [])
```

ฟังก์ชัน refresh: ถาม backend ว่าใครล็อกอินอยู่ แล้วเก็บผลไว้

**บรรทัด 31**

```tsx
  // ตอนเปิดเว็บ: ถามว่าล็อกอินอยู่หรือไม่
```

คอมเมนต์

**บรรทัด 32–37**

```tsx
  useEffect(() => {
    authApi
      .me()
      .then(setUser)
      .finally(() => setReady(true))
  }, [])
```

ทำครั้งเดียวตอนเปิดเว็บ: ถาม backend (authApi.me) → ได้ผู้ใช้มาเก็บไว้ (setUser) → ไม่ว่าสำเร็จหรือพลาด ตั้ง ready เป็น true
([] ท้ายบรรทัด 21 = ทำครั้งเดียวเท่านั้น)

**บรรทัด 39**

```tsx
  const login = useCallback(async (username: string, password: string) => {
```

ฟังก์ชัน login รับ username และ password

**บรรทัด 40**

```tsx
    const u = await authApi.login(username, password)
```

ส่งให้ backend ตรวจ แล้วรอผล

**บรรทัด 41**

```tsx
    if (!u) throw new Error('Username หรือ Password ไม่ถูกต้อง')
```

ถ้าไม่ได้ผู้ใช้กลับมา (รหัสผิด) ให้แจ้งข้อผิดพลาด "Username หรือ Password ไม่ถูกต้อง" (หน้า Login จะนำข้อความนี้ไปแสดง)

**บรรทัด 42**

```tsx
    setUser(u)
```

ถ้าถูกต้อง เก็บผู้ใช้ไว้ — ทุกหน้าจะเห็นผู้ใช้คนใหม่ทันที

**บรรทัด 43**

```tsx
  }, [])
```

ปิดฟังก์ชัน login

**บรรทัด 45–48**

```tsx
  const logout = useCallback(async () => {
    await authApi.logout()
    setUser(null)
  }, [])
```

ฟังก์ชัน logout: แจ้ง backend ว่าออกจากระบบ แล้วล้างผู้ใช้เป็น null

**บรรทัด 50**

```tsx
  const value = useMemo<AuthState>(() => ({ user, ready, login, logout, refresh }), [user, ready, login, logout, refresh])
```

รวมของทั้งหมดที่จะใส่กล่อง (ผู้ใช้, สถานะตรวจ, login, logout, refresh) — สร้างใหม่เฉพาะเมื่อค่าใดเปลี่ยน

**บรรทัด 51**

```tsx
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
```

ใส่ของลงกล่องข้อมูลกลาง แล้ววางหน้าทั้งหมดไว้ข้างใน ทุกหน้าจึงหยิบของจากกล่องนี้ได้

**บรรทัด 52**

```tsx
}
```

ปิดชิ้นส่วน
