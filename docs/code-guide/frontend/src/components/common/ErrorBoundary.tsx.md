# `frontend/src/components/common/ErrorBoundary.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/common/`](README.md) · ไฟล์จริง: [`frontend/src/components/common/ErrorBoundary.tsx`](../../../../../../frontend/src/components/common/ErrorBoundary.tsx)

## ไฟล์นี้ทำอะไร

โครงตัวกันหน้าเว็บพังทั้งหน้าเมื่อชิ้นส่วนใดเกิดข้อผิดพลาด — ยังไม่ได้ทำ ยังไม่มีใครเรียกใช้

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–3**

```tsx
type ErrorBoundaryProps = {
  children?: React.ReactNode
}
```

รับค่า children

**บรรทัด 5**

```tsx
/** จับ error ในหน้า */
```

คอมเมนต์

**บรรทัด 6**

```tsx
export default function ErrorBoundary(_props: ErrorBoundaryProps) {
```

ประกาศชิ้นส่วน (ยังไม่ใช้ค่าที่รับมา)

**บรรทัด 7**

```tsx
  return null
```

ยังไม่แสดงอะไร

**บรรทัด 8**

```tsx
}
```

ปิดชิ้นส่วน
