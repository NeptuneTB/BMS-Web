# `frontend/src/api/work-orders.api.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/work-orders.api.ts`](../../../../../frontend/src/api/work-orders.api.ts) · 113 บรรทัด

## ไฟล์นี้ทำอะไร

เรียก API Work Order: รายการ รายละเอียด เปิดงาน แก้ไข มอบหมาย เปลี่ยนสถานะ ไฟล์แนบ — แปลงสถานะเป็นภาษาไทย

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/attachment.ts`](../types/attachment.ts.md) — `Attachment`, `AttachmentKind`
- [`frontend/src/types/work-order.ts`](../types/work-order.ts.md) — `Assignee`, `WorkOrder`, `WorkOrderDetail`, `WorkOrderPriority`, `WorkOrderStatus`
- [`frontend/src/config/env.ts`](../config/env.ts.md) — `env`
- [`frontend/src/api/mock.ts`](mock.ts.md) — `realBackendOnly`
- [`frontend/src/api/client.ts`](client.ts.md) — `apiUrl`, `del`, `download`, `get`, `patch`, `post`
- [`frontend/src/api/attachments.api.ts`](attachments.api.ts.md) — `uploadTo`
- [`frontend/src/api/status-codes.ts`](status-codes.ts.md) — `statusToThai`, `woPriorityToCode`, `woPriorityToThai`, `woStatusToCode`, `woStatusToThai`, `RecordStatusCode`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/work-orders/WorkOrderDetail.tsx`](../pages/work-orders/WorkOrderDetail.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderForm.tsx`](../pages/work-orders/WorkOrderForm.tsx.md)
- [`frontend/src/pages/work-orders/index.tsx`](../pages/work-orders/index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `fromApi`

ฟังก์ชัน · [บรรทัด 9](../../../../../frontend/src/api/work-orders.api.ts#L9)

```ts
const fromApi = <T extends WorkOrder>(w: T): T => ({ ...w, status: woStatusToThai(w.status), priority: woPriorityToThai(w.priority) })
```

### `workOrderAttachmentUrl`

ฟังก์ชัน · export · [บรรทัด 12](../../../../../frontend/src/api/work-orders.api.ts#L12)

```ts
export const workOrderAttachmentUrl = (id: string, attachmentId: string) => apiUrl(`/work-orders/${id}/attachments/${attachmentId}`)
```

URL เปิดไฟล์แนบของ Work Order

### `WorkOrderFilter`

ชนิดข้อมูล (type) · export · [บรรทัด 14](../../../../../frontend/src/api/work-orders.api.ts#L14)

```ts
export interface WorkOrderFilter {
```

### `listWorkOrders`

ฟังก์ชัน · export · [บรรทัด 22](../../../../../frontend/src/api/work-orders.api.ts#L22)

```ts
export async function listWorkOrders(f: WorkOrderFilter = {}): Promise<WorkOrder[]>
```

### `getWorkOrder`

ฟังก์ชัน · export · [บรรทัด 34](../../../../../frontend/src/api/work-orders.api.ts#L34)

```ts
export async function getWorkOrder(id: string): Promise<WorkOrderDetail>
```

#### `getWorkOrder › url`

ฟังก์ชันย่อย · [บรรทัด 37](../../../../../frontend/src/api/work-orders.api.ts#L37)

```ts
const url = (a: Attachment) => ({ ...a, url: workOrderAttachmentUrl(id, a.id) })
```

### `WorkOrderInput`

ชนิดข้อมูล (type) · export · [บรรทัด 51](../../../../../frontend/src/api/work-orders.api.ts#L51)

```ts
export interface WorkOrderInput {
```

### `createWorkOrder`

ฟังก์ชัน · export · [บรรทัด 62](../../../../../frontend/src/api/work-orders.api.ts#L62)

```ts
export async function createWorkOrder(data: WorkOrderInput): Promise<{ id: string; code: string }>
```

เปิด Work Order — คืน { id, code }

### `updateWorkOrder`

ฟังก์ชัน · export · [บรรทัด 67](../../../../../frontend/src/api/work-orders.api.ts#L67)

```ts
export async function updateWorkOrder( id: string, data: Partial<{ title: string; description: string; priority: WorkOrderPriority; dueDate: string | null }>, ): Promise<void>
```

### `listAssignees`

ฟังก์ชัน · export · [บรรทัด 75](../../../../../frontend/src/api/work-orders.api.ts#L75)

```ts
export async function listAssignees(): Promise<Assignee[]>
```

### `assignWorkOrder`

ฟังก์ชัน · export · [บรรทัด 80](../../../../../frontend/src/api/work-orders.api.ts#L80)

```ts
export async function assignWorkOrder(id: string, assignedToId: string): Promise<void>
```

### `WorkOrderAction`

ชนิดข้อมูล (type) · export · [บรรทัด 86](../../../../../frontend/src/api/work-orders.api.ts#L86)

```ts
export type WorkOrderAction = 'start' | 'hold' | 'request-close' | 'approve-close' | 'reject-close' | 'close' | 'cancel'
```

การเปลี่ยนสถานะ (ตรงกับ endpoint ของ backend)

### `workOrderAction`

ฟังก์ชัน · export · [บรรทัด 88](../../../../../frontend/src/api/work-orders.api.ts#L88)

```ts
export async function workOrderAction(id: string, action: WorkOrderAction, body: { note?: string; repairNotes?: string } = {}): Promise<void>
```

### `addWorkOrderComment`

ฟังก์ชัน · export · [บรรทัด 94](../../../../../frontend/src/api/work-orders.api.ts#L94)

```ts
export async function addWorkOrderComment(id: string, note: string): Promise<void>
```

บันทึกความคืบหน้า

### `uploadWorkOrderAttachment`

ฟังก์ชัน · export · [บรรทัด 99](../../../../../frontend/src/api/work-orders.api.ts#L99)

```ts
export async function uploadWorkOrderAttachment(id: string, kind: AttachmentKind, file: File): Promise<void>
```

### `deleteWorkOrderAttachment`

ฟังก์ชัน · export · [บรรทัด 104](../../../../../frontend/src/api/work-orders.api.ts#L104)

```ts
export async function deleteWorkOrderAttachment(id: string, attachmentId: string): Promise<void>
```

### `downloadWorkOrderAttachment`

ฟังก์ชัน · export · [บรรทัด 109](../../../../../frontend/src/api/work-orders.api.ts#L109)

```ts
export async function downloadWorkOrderAttachment(id: string, attachmentId: string): Promise<Blob | null>
```
