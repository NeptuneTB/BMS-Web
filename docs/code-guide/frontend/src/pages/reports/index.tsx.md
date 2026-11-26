# `frontend/src/pages/reports/index.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/reports/`](README.md) · ไฟล์จริง: [`frontend/src/pages/reports/index.tsx`](../../../../../../frontend/src/pages/reports/index.tsx) · 104 บรรทัด

## ไฟล์นี้ทำอะไร

หน้าออกรายงาน: สรุปงานประจำเดือน และประวัติบำรุงรักษาของอุปกรณ์ เป็น PDF หรือ Excel

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`packages/shared/src/index.ts`](../../../../packages/shared/src/index.ts.md) — `MONTH_TH`
- [`frontend/src/api/equipment.api.ts`](../../api/equipment.api.ts.md) — `listEquipment`
- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md) — `queryKeys`
- [`frontend/src/api/reports.api.ts`](../../api/reports.api.ts.md) — `exportEquipmentReport`, `exportMonthlyReport`, `ReportFormat`
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md) — `Button`
- [`frontend/src/components/ui/DeviceSelect.tsx`](../../components/ui/DeviceSelect.tsx.md) — `DeviceSelect`
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md) — `toast`
- [`frontend/src/utils/file.ts`](../../utils/file.ts.md) — `downloadBlob`
- [`frontend/src/utils/date.ts`](../../utils/date.ts.md) — `todayStr`

**ใช้ไลบรารีภายนอก:** `react`, `@tanstack/react-query`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/routes.tsx`](../../app/router/routes.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `Reports`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 15](../../../../../../frontend/src/pages/reports/index.tsx#L15)

```tsx
export default function Reports()
```

ออกรายงาน PDF / Excel: สรุปงานประจำเดือน + ประวัติบำรุงรักษาของอุปกรณ์

#### `Reports › run`

ฟังก์ชันย่อย · [บรรทัด 26](../../../../../../frontend/src/pages/reports/index.tsx#L26)

```tsx
async function run(key: string, fn: () => Promise<Blob>, name: string)
```

#### `Reports › monthly`

ฟังก์ชันย่อย · [บรรทัด 37](../../../../../../frontend/src/pages/reports/index.tsx#L37)

```tsx
const monthly = (f: ReportFormat) =>
```

#### `Reports › equipment`

ฟังก์ชันย่อย · [บรรทัด 39](../../../../../../frontend/src/pages/reports/index.tsx#L39)

```tsx
const equipment = (f: ReportFormat) => {
```
