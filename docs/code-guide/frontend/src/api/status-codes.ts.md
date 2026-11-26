# `frontend/src/api/status-codes.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/status-codes.ts`](../../../../../frontend/src/api/status-codes.ts) · 30 บรรทัด

## ไฟล์นี้ทำอะไร

แปลงสถานะ / ความเร่งด่วนระหว่างรหัสของ backend (เช่น PENDING) กับข้อความไทยที่แสดงบนเว็บ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`packages/shared/src/index.ts`](../../../packages/shared/src/index.ts.md) — `invert`, `RECORD_STATUS_TH`, `WO_PRIORITY_TH`, `WO_STATUS_TH`, `RecordStatusCode`, `WorkOrderPriorityCode`, `WorkOrderStatusCode`
- [`frontend/src/types/record.ts`](../types/record.ts.md) — `RecordStatus`
- [`frontend/src/types/work-order.ts`](../types/work-order.ts.md) — `WorkOrderPriority`, `WorkOrderStatus`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/api/dashboard.api.ts`](dashboard.api.ts.md)
- [`frontend/src/api/inspections.api.ts`](inspections.api.ts.md)
- [`frontend/src/api/notifications.api.ts`](notifications.api.ts.md)
- [`frontend/src/api/work-orders.api.ts`](work-orders.api.ts.md)
- [`frontend/src/components/detail/sections/RequestSection.tsx`](../components/detail/sections/RequestSection.tsx.md)
- [`frontend/src/pages/dashboard/index.tsx`](../pages/dashboard/index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `statusToThai`

ฟังก์ชัน · export · [บรรทัด 17](../../../../../frontend/src/api/status-codes.ts#L17)

```ts
export const statusToThai = (code: RecordStatusCode): RecordStatus => RECORD_STATUS_TH[code] ?? (code as unknown as RecordStatus)
```

### `statusToCode`

ฟังก์ชัน · export · [บรรทัด 18](../../../../../frontend/src/api/status-codes.ts#L18)

```ts
export const statusToCode = (s: RecordStatus): RecordStatusCode => TO_CODE[s]
```

### `withThaiStatus`

ฟังก์ชัน · export · [บรรทัด 21](../../../../../frontend/src/api/status-codes.ts#L21)

```ts
export const withThaiStatus = <T extends { status: unknown }>(o: T) => ({ ...o, status: statusToThai(o.status as RecordStatusCode) })
```

แปลง field status ของ object ที่มาจาก backend

### `woStatusToThai`

ฟังก์ชัน · export · [บรรทัด 26](../../../../../frontend/src/api/status-codes.ts#L26)

```ts
export const woStatusToThai = (c: string): WorkOrderStatus => WO_STATUS_TH[c as WorkOrderStatusCode] ?? (c as WorkOrderStatus)
```

### `woStatusToCode`

ฟังก์ชัน · export · [บรรทัด 27](../../../../../frontend/src/api/status-codes.ts#L27)

```ts
export const woStatusToCode = (s: WorkOrderStatus): WorkOrderStatusCode => WO_STATUS_CODE[s]
```

### `woPriorityToThai`

ฟังก์ชัน · export · [บรรทัด 28](../../../../../frontend/src/api/status-codes.ts#L28)

```ts
export const woPriorityToThai = (c: string): WorkOrderPriority => WO_PRIORITY_TH[c as WorkOrderPriorityCode] ?? (c as WorkOrderPriority)
```

### `woPriorityToCode`

ฟังก์ชัน · export · [บรรทัด 29](../../../../../frontend/src/api/status-codes.ts#L29)

```ts
export const woPriorityToCode = (p: WorkOrderPriority): WorkOrderPriorityCode => WO_PRIORITY_CODE[p]
```
