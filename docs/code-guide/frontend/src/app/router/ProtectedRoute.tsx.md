# `frontend/src/app/router/ProtectedRoute.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/app/router/`](README.md) · ไฟล์จริง: [`frontend/src/app/router/ProtectedRoute.tsx`](../../../../../../frontend/src/app/router/ProtectedRoute.tsx) · 30 บรรทัด

## ไฟล์นี้ทำอะไร

ยามเฝ้าหน้า: ยังไม่ล็อกอิน → ไปหน้า Login, ไม่มีสิทธิ์ → กลับหน้า Home (ซ่อนเพื่อความสะดวก — backend ตรวจสิทธิ์ซ้ำเสมอ)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/config/env.ts`](../../config/env.ts.md) — `env`
- [`frontend/src/config/routes.ts`](../../config/routes.ts.md) — `ROUTES`
- [`frontend/src/hooks/useAuth.ts`](../../hooks/useAuth.ts.md) — `useAuth`
- [`frontend/src/hooks/usePermission.ts`](../../hooks/usePermission.ts.md) — `usePermission`, `PermissionKey`
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md) — `toast`

**ใช้ไลบรารีภายนอก:** `react`, `react-router-dom`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/routes.tsx`](routes.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ProtectedRoute`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 15](../../../../../../frontend/src/app/router/ProtectedRoute.tsx#L15)

```tsx
export default function ProtectedRoute({ permission, children }: ProtectedRouteProps)
```

กันหน้าที่ต้องล็อกอิน / ต้องมี permission (ซ่อนเพื่อ UX เท่านั้น backend ตรวจซ้ำ)
