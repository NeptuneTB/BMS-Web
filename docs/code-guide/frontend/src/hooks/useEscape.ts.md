# `frontend/src/hooks/useEscape.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/hooks/`](README.md) · ไฟล์จริง: [`frontend/src/hooks/useEscape.ts`](../../../../../frontend/src/hooks/useEscape.ts) · 29 บรรทัด

## ไฟล์นี้ทำอะไร

useEscape() — ปิดกล่องด้วยปุ่ม Esc (เฉพาะกล่องที่เปิดล่าสุด)

## เชื่อมกับไฟล์อื่น

**ใช้ไลบรารีภายนอก:** `react`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/calendar/CalendarModal.tsx`](../components/calendar/CalendarModal.tsx.md)
- [`frontend/src/components/detail/SlidePanel.tsx`](../components/detail/SlidePanel.tsx.md)
- [`frontend/src/components/ui/Modal.tsx`](../components/ui/Modal.tsx.md)
- [`frontend/src/components/ui/PopupMenu.tsx`](../components/ui/PopupMenu.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `useEscape`

ฟังก์ชัน · export · [บรรทัด 14](../../../../../frontend/src/hooks/useEscape.ts#L14)

```ts
export function useEscape(active: boolean, onEscape: () => void)
```

ปิดกล่องด้วยปุ่ม Esc (ทำงานเฉพาะกล่องที่เปิดล่าสุด)
