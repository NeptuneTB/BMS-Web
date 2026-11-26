# `frontend/src/pages/login/index.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/login/`](README.md) · ไฟล์จริง: [`frontend/src/pages/login/index.tsx`](../../../../../../frontend/src/pages/login/index.tsx) · 68 บรรทัด

## ไฟล์นี้ทำอะไร

หน้าเข้าสู่ระบบ: username / password แล้วไปหน้าที่ตั้งใจจะเปิด

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md) — `Button`
- [`frontend/src/config/routes.ts`](../../config/routes.ts.md) — `ROUTES`
- [`frontend/src/hooks/useAuth.ts`](../../hooks/useAuth.ts.md) — `useAuth`
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md) — `toast`

**ใช้ไลบรารีภายนอก:** `react`, `react-router-dom`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/routes.tsx`](../../app/router/routes.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `LoginPage`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 9](../../../../../../frontend/src/pages/login/index.tsx#L9)

```tsx
export default function LoginPage()
```

หน้าเข้าสู่ระบบ

#### `LoginPage › handleSubmit`

ฟังก์ชันย่อย · [บรรทัด 24](../../../../../../frontend/src/pages/login/index.tsx#L24)

```tsx
async function handleSubmit(e: React.FormEvent)
```

ส่งฟอร์มเข้าสู่ระบบ
