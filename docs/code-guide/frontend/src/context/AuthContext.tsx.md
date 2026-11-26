# `frontend/src/context/AuthContext.tsx`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/context/`](README.md) · ไฟล์จริง: [`frontend/src/context/AuthContext.tsx`](../../../../../frontend/src/context/AuthContext.tsx) · 36 บรรทัด

## ไฟล์นี้ทำอะไร

เก็บบัญชีที่ล็อกอินอยู่ และ login / logout ให้ทุกหน้าใช้ (เปลี่ยนบัญชีแล้วล้างข้อมูลที่โหลดไว้)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/auth.api.ts`](../api/auth.api.ts.md) — `* as authApi`
- [`frontend/src/types/user.ts`](../types/user.ts.md) — `User`
- [`frontend/src/context/auth-context.ts`](auth-context.ts.md) — `AuthContext`, `AuthState`

**ใช้ไลบรารีภายนอก:** `react`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/providers/AppProviders.tsx`](../app/providers/AppProviders.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `AuthProvider`

Component (หน้าจอ / ชิ้นส่วน) · export · [บรรทัด 7](../../../../../frontend/src/context/AuthContext.tsx#L7)

```tsx
export function AuthProvider({ children }: { children: ReactNode })
```

เก็บบัญชีที่ล็อกอิน + login / logout (ใช้ AuthContext จาก ./auth-context) — เปลี่ยนบัญชีต้อง Logout แล้ว Login ใหม่
