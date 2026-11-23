# `frontend/src/components/charts/EChart.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/charts/EChart.tsx`](../../../../../../../frontend/src/components/charts/EChart.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

โครงกล่องกราฟสำหรับหน้า Dashboard (จะใช้ Apache ECharts) — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10–13**

```tsx
type EChartProps = {
  option: unknown
  height?: number
}
```

รับค่า option (ค่าตั้งของกราฟ) และ height (ความสูง)

**บรรทัด 15**

```tsx
/** ห่อ Apache ECharts */
```

คอมเมนต์

**บรรทัด 16**

```tsx
export default function EChart(_props: EChartProps) {
```

ประกาศชิ้นส่วน (ยังไม่ใช้ค่าที่รับมา)

**บรรทัด 17**

```tsx
  return null
```

ยังไม่แสดงอะไร

**บรรทัด 18**

```tsx
}
```

ปิดชิ้นส่วน
