# `frontend/src/config/env.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/config/`](README.md) · ไฟล์จริง: [`frontend/src/config/env.ts`](../../../../../frontend/src/config/env.ts)

## ไฟล์นี้ทำอะไร

อ่านค่าตั้งจาก .env มาเก็บในตัวแปร env ตัวเดียว ไฟล์อื่นเรียก env.useMock, env.authEnabled ฯลฯ ได้เลย

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/api/attachments.api.ts`](../api/attachments.api.ts.md)
- [`frontend/src/api/auth.api.ts`](../api/auth.api.ts.md)
- [`frontend/src/api/client.ts`](../api/client.ts.md)
- [`frontend/src/api/equipment.api.ts`](../api/equipment.api.ts.md)
- [`frontend/src/api/inspections.api.ts`](../api/inspections.api.ts.md)
- [`frontend/src/api/notifications.api.ts`](../api/notifications.api.ts.md)
- [`frontend/src/api/profile.api.ts`](../api/profile.api.ts.md)
- [`frontend/src/api/users.api.ts`](../api/users.api.ts.md)
- [`frontend/src/app/router/ProtectedRoute.tsx`](../app/router/ProtectedRoute.tsx.md)
- [`frontend/src/hooks/usePermission.ts`](../hooks/usePermission.ts.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** ค่าตั้งระบบฝั่งหน้าเว็บ อ่านจาก .env (VITE_*) — ห้ามใส่ secret */
```

คอมเมนต์: ค่าตั้งฝั่งหน้าเว็บ ห้ามใส่รหัสลับ (เพราะผู้ใช้เปิดดูได้)

**บรรทัด 2**

```ts
export const env = {
```

สร้างตัวแปร env และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 3**

```ts
  apiUrl: import.meta.env.VITE_API_URL ?? '/api/v1',
```

ที่อยู่ API — ใช้ค่าจาก .env ถ้าไม่มีใช้ /api/v1 (?? = "ถ้าไม่มีค่า ให้ใช้ค่าทางขวา")

**บรรทัด 4**

```ts
  appName: import.meta.env.VITE_APP_NAME ?? 'BMS',
```

ชื่อระบบ ค่าเริ่มต้น BMS

**บรรทัด 5**

```ts
  timezone: import.meta.env.VITE_TIMEZONE ?? 'Asia/Bangkok',
```

โซนเวลา ค่าเริ่มต้นเวลาไทย

**บรรทัด 6–9**

```ts
  /**
   * true = บังคับล็อกอิน + ตรวจสิทธิ์ตามบทบาท
   * false (ค่าเริ่มต้นช่วงยังไม่มี backend) = เปิดดูทุกหน้า/ทุกปุ่มได้โดยไม่ต้องล็อกอิน
   */
```

คอมเมนต์อธิบายค่า authEnabled

**บรรทัด 10**

```ts
  authEnabled: import.meta.env.VITE_AUTH_ENABLED === 'true',
```

บังคับล็อกอินไหม — เป็นจริงเฉพาะเมื่อ .env เขียนว่า true (ไฟล์ .env เก็บทุกอย่างเป็นข้อความ จึงต้องเทียบกับคำว่า 'true')

**บรรทัด 11–14**

```ts
  /**
   * true (ค่าเริ่มต้นตอนนี้) = ใช้ API จำลองใน src/mocks (ข้อมูลอยู่ใน localStorage ของเบราว์เซอร์)
   * false = เรียก backend จริง
   */
```

คอมเมนต์อธิบายค่า useMock

**บรรทัด 15**

```ts
  useMock: (import.meta.env.VITE_USE_MOCK ?? 'true') === 'true',
```

ใช้ข้อมูลจำลองไหม — ถ้าไม่ได้ตั้งค่าไว้ ถือว่า true (ใช้ข้อมูลจำลอง)

**บรรทัด 16**

```ts
}
```

ปิดตัวแปร
