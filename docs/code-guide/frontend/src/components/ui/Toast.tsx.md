# `frontend/src/components/ui/Toast.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/ui/`](README.md) · ไฟล์จริง: [`frontend/src/components/ui/Toast.tsx`](../../../../../../frontend/src/components/ui/Toast.tsx) · 19 บรรทัด

## ไฟล์นี้ทำอะไร

กล่องข้อความแจ้งชั่วคราวมุมขวาล่าง (เรียกด้วย toast())

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md) — `useToastItems`

**ใช้ไลบรารีภายนอก:** `react-dom`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/providers/AppProviders.tsx`](../../app/providers/AppProviders.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ToastHost`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 5](../../../../../../frontend/src/components/ui/Toast.tsx#L5)

```tsx
export default function ToastHost()
```

กล่องแสดง toast มุมขวาล่าง (วางครั้งเดียวใน App) — เรียกแสดงด้วย toast() จาก hooks/useToast
