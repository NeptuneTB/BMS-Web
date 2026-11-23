# `frontend/src/api/query-keys.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/api/query-keys.ts`](../../../../../../frontend/src/api/query-keys.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

ชื่อเรียกกลางของข้อมูลแต่ละชุด ใช้กับ TanStack Query
เวลาโหลดข้อมูล ระบบจะจำไว้ภายใต้ชื่อนี้ หลังแก้ไขข้อมูลก็สั่ง "โหลดใหม่เฉพาะชื่อนี้" ได้ (invalidate)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (19 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 20**

```ts
/** key กลางของ TanStack Query (กัน key ชนกัน / invalidate ง่าย) */
```

คอมเมนต์: ใช้ชื่อกลางเพื่อกันตั้งชื่อชนกัน และสั่งโหลดใหม่ได้ง่าย

**บรรทัด 21**

```ts
export const queryKeys = {
```

สร้างรายการ queryKeys และส่งออก

**บรรทัด 22**

```ts
  me: ['me'] as const,
```

ข้อมูลผู้ใช้ที่ล็อกอินอยู่

**บรรทัด 23**

```ts
  users: ['users'] as const,
```

รายชื่อบัญชีผู้ใช้

**บรรทัด 24**

```ts
  equipment: ['equipment'] as const,
```

อุปกรณ์

**บรรทัด 25**

```ts
  inspectionForms: ['inspection-forms'] as const,
```

แบบฟอร์มตรวจไฟฟ้า

**บรรทัด 26**

```ts
  // Request / My Request / ปฏิทิน (อยู่ในโมดูล inspection-occurrences)
```

คอมเมนต์: 3 ชื่อถัดไปอยู่ในโมดูล inspection-occurrences

**บรรทัด 27**

```ts
  records: ['records'] as const,
```

Request

**บรรทัด 28**

```ts
  myRequests: ['my-requests'] as const,
```

My Request

**บรรทัด 29**

```ts
  calendar: ['calendar'] as const,
```

ปฏิทิน

**บรรทัด 30–38**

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

**บรรทัด 39**

```ts
}
```

ปิดรายการ
