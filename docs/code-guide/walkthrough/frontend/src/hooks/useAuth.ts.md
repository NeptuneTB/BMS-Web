# `frontend/src/hooks/useAuth.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/hooks/useAuth.ts`](../../../../../../frontend/src/hooks/useAuth.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

ทางลัดให้หน้าไหนก็ได้ถามว่า "ตอนนี้ใครล็อกอินอยู่" และเรียก login / logout ได้ — หยิบของจากกล่องข้อมูลกลาง AuthContext

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (21 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 22**

```ts
import { useContext } from 'react'
```

ดึง useContext — เครื่องมือหยิบของจากกล่องข้อมูลกลาง

**บรรทัด 23**

```ts
import { AuthContext } from '../context/auth-context'
```

ดึงกล่องข้อมูลกลางของการล็อกอิน

**บรรทัด 25**

```ts
/** ใช้ AuthContext */
```

คอมเมนต์

**บรรทัด 26**

```ts
export function useAuth() {
```

ประกาศฟังก์ชัน useAuth และส่งออก

**บรรทัด 27**

```ts
  const ctx = useContext(AuthContext)
```

หยิบของในกล่อง (ผู้ใช้, login, logout ฯลฯ)

**บรรทัด 28**

```ts
  if (!ctx) throw new Error('useAuth ต้องอยู่ภายใน <AuthProvider>')
```

ถ้าไม่มีของ แปลว่าเรียกใช้นอกบริเวณที่ AuthProvider ครอบไว้ — แจ้งข้อผิดพลาดให้คนเขียนโค้ดรู้ทันที

**บรรทัด 29**

```ts
  return ctx
```

ส่งของในกล่องกลับไปให้คนที่เรียก

**บรรทัด 30**

```ts
}
```

ปิดฟังก์ชัน
