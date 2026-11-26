# `frontend/src/context/auth-context.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/context/`](README.md) · ไฟล์จริง: [`frontend/src/context/auth-context.ts`](../../../../../frontend/src/context/auth-context.ts) · 13 บรรทัด

## ไฟล์นี้ทำอะไร

กล่องข้อมูลการล็อกอิน (AuthContext) และรูปแบบข้อมูลในกล่อง

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/user.ts`](../types/user.ts.md) — `User`

**ใช้ไลบรารีภายนอก:** `react`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/context/AuthContext.tsx`](AuthContext.tsx.md)
- [`frontend/src/hooks/useAuth.ts`](../hooks/useAuth.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `AuthState`

ชนิดข้อมูล (type) · export · [บรรทัด 4](../../../../../frontend/src/context/auth-context.ts#L4)

```ts
export interface AuthState {
```

### `AuthContext`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 12](../../../../../frontend/src/context/auth-context.ts#L12)

```ts
export const AuthContext = createContext<AuthState | null>(null)
```
