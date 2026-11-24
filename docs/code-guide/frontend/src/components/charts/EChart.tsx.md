# `frontend/src/components/charts/EChart.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/charts/`](README.md) · ไฟล์จริง: [`frontend/src/components/charts/EChart.tsx`](../../../../../../frontend/src/components/charts/EChart.tsx)

## ไฟล์นี้ทำอะไร

โครงกล่องกราฟสำหรับหน้า Dashboard (จะใช้ Apache ECharts) — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–4**

```tsx
type EChartProps = {
  option: unknown
  height?: number
}
```

รับค่า option (ค่าตั้งของกราฟ) และ height (ความสูง)

**บรรทัด 6**

```tsx
/** ห่อ Apache ECharts */
```

คอมเมนต์

**บรรทัด 7**

```tsx
export default function EChart(_props: EChartProps) {
```

ประกาศชิ้นส่วน (ยังไม่ใช้ค่าที่รับมา)

**บรรทัด 8**

```tsx
  return null
```

ยังไม่แสดงอะไร

**บรรทัด 9**

```tsx
}
```

ปิดชิ้นส่วน
