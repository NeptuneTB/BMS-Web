# `frontend/src/app/providers/AppProviders.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/app/providers/`](README.md) · ไฟล์จริง: [`frontend/src/app/providers/AppProviders.tsx`](../../../../../../frontend/src/app/providers/AppProviders.tsx) · 20 บรรทัด

## ไฟล์นี้ทำอะไร

รวมบริการกลางที่ครอบทั้งแอป: TanStack Query, สถานะล็อกอิน และกล่อง toast

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/components/ui/Toast.tsx`](../../components/ui/Toast.tsx.md) — `ToastHost`
- [`frontend/src/context/AuthContext.tsx`](../../context/AuthContext.tsx.md) — `AuthProvider`
- [`frontend/src/app/providers/QueryProvider.tsx`](QueryProvider.tsx.md) — `QueryProvider`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/App.tsx`](../../App.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `AppProviders`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 10](../../../../../../frontend/src/app/providers/AppProviders.tsx#L10)

```tsx
export default function AppProviders({ children }: AppProvidersProps)
```

รวม provider ทั้งหมด: Query / Auth + กล่อง Toast
