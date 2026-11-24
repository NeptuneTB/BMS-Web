# `frontend/src/api/query-keys.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/query-keys.ts`](../../../../../frontend/src/api/query-keys.ts)

## ไฟล์นี้ทำอะไร

ชื่อเรียกกลางของข้อมูลแต่ละชุด ใช้กับ TanStack Query
เวลาโหลดข้อมูล ระบบจะจำไว้ภายใต้ชื่อนี้ หลังแก้ไขข้อมูลก็สั่ง "โหลดใหม่เฉพาะชื่อนี้" ได้ (invalidate)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/calendar/CalendarModal.tsx`](../components/calendar/CalendarModal.tsx.md)
- [`frontend/src/components/detail/DetailPanel.tsx`](../components/detail/DetailPanel.tsx.md)
- [`frontend/src/components/layout/NotificationBell.tsx`](../components/layout/NotificationBell.tsx.md)
- [`frontend/src/pages/category/CategoryPage.tsx`](../pages/category/CategoryPage.tsx.md)
- [`frontend/src/pages/home/index.tsx`](../pages/home/index.tsx.md)
- [`frontend/src/pages/manage/ManageAccountsPage.tsx`](../pages/manage/ManageAccountsPage.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../pages/my-request/AddRequestForm.tsx.md)
- [`frontend/src/pages/my-request/index.tsx`](../pages/my-request/index.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** key กลางของ TanStack Query (กัน key ชนกัน / invalidate ง่าย) */
```

คอมเมนต์: ใช้ชื่อกลางเพื่อกันตั้งชื่อชนกัน และสั่งโหลดใหม่ได้ง่าย

**บรรทัด 2**

```ts
export const queryKeys = {
```

สร้างรายการ queryKeys และส่งออก

**บรรทัด 3**

```ts
  me: ['me'] as const,
```

ข้อมูลผู้ใช้ที่ล็อกอินอยู่

**บรรทัด 4**

```ts
  users: ['users'] as const,
```

รายชื่อบัญชีผู้ใช้

**บรรทัด 5**

```ts
  equipment: ['equipment'] as const,
```

อุปกรณ์

**บรรทัด 6**

```ts
  inspectionForms: ['inspection-forms'] as const,
```

แบบฟอร์มตรวจไฟฟ้า

**บรรทัด 7**

```ts
  // Request / My Request / ปฏิทิน (อยู่ในโมดูล inspection-occurrences)
```

คอมเมนต์: 3 ชื่อถัดไปอยู่ในโมดูล inspection-occurrences

**บรรทัด 8**

```ts
  records: ['records'] as const,
```

Request

**บรรทัด 9**

```ts
  myRequests: ['my-requests'] as const,
```

My Request

**บรรทัด 10**

```ts
  calendar: ['calendar'] as const,
```

ปฏิทิน

**บรรทัด 11–19**

```ts
  plans: ['maintenance-plans'] as const,
  templates: ['inspection-templates'] as const,
  occurrences: ['inspection-occurrences'] as const,
  workOrders: ['work-orders'] as const,
  notifications: ['notifications'] as const,
  dashboard: ['dashboard'] as const,
  reports: ['reports'] as const,
  auditLogs: ['audit-logs'] as const,
  settings: ['settings'] as const,
```

แผนบำรุงรักษา, แม่แบบ checklist, รอบตรวจ, งานซ่อม, แจ้งเตือน, Dashboard, รายงาน, บันทึกการใช้งาน, ค่าตั้ง
(as const = ค่าตายตัว ห้ามแก้)

**บรรทัด 20**

```ts
}
```

ปิดรายการ
