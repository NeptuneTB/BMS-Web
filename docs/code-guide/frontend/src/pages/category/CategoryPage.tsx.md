# `frontend/src/pages/category/CategoryPage.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/category/`](README.md) · ไฟล์จริง: [`frontend/src/pages/category/CategoryPage.tsx`](../../../../../../frontend/src/pages/category/CategoryPage.tsx) · 57 บรรทัด

## ไฟล์นี้ทำอะไร

หน้าหมวดอุปกรณ์: ตาราง All Requests ของหมวด + แผงรายละเอียดด้านขวา (เปิดตาม ?device= / ?record= ใน URL)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/equipment.api.ts`](../../api/equipment.api.ts.md) — `listEquipment`
- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md) — `queryKeys`
- [`frontend/src/components/detail/DetailPanel.tsx`](../../components/detail/DetailPanel.tsx.md) — `DetailPanel`
- [`frontend/src/components/ui/ListTable.tsx`](../../components/ui/ListTable.tsx.md) — `ListTable`
- [`frontend/src/types/device.ts`](../../types/device.ts.md) — `DeviceCategory`

**ใช้ไลบรารีภายนอก:** `@tanstack/react-query`, `react-router-dom`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/battery/index.tsx`](../battery/index.tsx.md)
- [`frontend/src/pages/chiller/index.tsx`](../chiller/index.tsx.md)
- [`frontend/src/pages/electrical-system/index.tsx`](../electrical-system/index.tsx.md)
- [`frontend/src/pages/ups/index.tsx`](../ups/index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `CategoryPage`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 15](../../../../../../frontend/src/pages/category/CategoryPage.tsx#L15)

```tsx
export default function CategoryPage({ cat }: CategoryPageProps)
```

หน้าหมวดอุปกรณ์: ตาราง All Requests (ID | Device) + แผงรายละเอียดด้านขวา
 อุปกรณ์/รายการที่เปิดอยู่เก็บใน URL (?device=&record=) เพื่อให้ลิงก์จากแจ้งเตือน/ปฏิทินเปิดได้ตรง

#### `CategoryPage › selectRecord`

ฟังก์ชันย่อย · [บรรทัด 26](../../../../../../frontend/src/pages/category/CategoryPage.tsx#L26)

```tsx
function selectRecord(devId: string, recId?: string | null)
```

เลือกแถว -> เปิด DetailPanel

#### `CategoryPage › closeDetail`

ฟังก์ชันย่อย · [บรรทัด 31](../../../../../../frontend/src/pages/category/CategoryPage.tsx#L31)

```tsx
function closeDetail()
```

ปิดแผง
