# `frontend/src/mocks/handlers.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/mocks/`](README.md) · ไฟล์จริง: [`frontend/src/mocks/handlers.ts`](../../../../../frontend/src/mocks/handlers.ts) · 656 บรรทัด

## ไฟล์นี้ทำอะไร

backend จำลองในเบราว์เซอร์: ทำงานเหมือน API จริงโดยเก็บข้อมูลใน localStorage / IndexedDB (ล็อกอิน บัญชี อุปกรณ์ Request ไฟล์แนบ)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`packages/shared/src/index.ts`](../../../packages/shared/src/index.ts.md) — `CATEGORIES`, `USERNAME_HINT`, `USERNAME_RE`
- [`frontend/src/config/env.ts`](../config/env.ts.md) — `env`
- [`frontend/src/constants/manage.ts`](../constants/manage.ts.md) — `isAdminRole`
- [`frontend/src/types/user.ts`](../types/user.ts.md) — `User`, `Role`
- [`frontend/src/types/attachment.ts`](../types/attachment.ts.md) — `Attachment`, `AttachmentKind`
- [`frontend/src/types/device.ts`](../types/device.ts.md) — `Device`, `DeviceCategory`, `FormType`, `InspectionField`
- [`frontend/src/types/notification.ts`](../types/notification.ts.md) — `BellNotification`, `NotificationItem`, `NotificationList`
- [`frontend/src/types/permission.ts`](../types/permission.ts.md) — `DEFAULT_PERMISSIONS`
- [`frontend/src/types/record.ts`](../types/record.ts.md) — `MaintenanceRecord`, `RecordSection`, `RecordSummary`, `SignatureBlock`
- [`frontend/src/utils/date.ts`](../utils/date.ts.md) — `pad2`, `parseYmd`, `todayStr`
- [`frontend/src/utils/file.ts`](../utils/file.ts.md) — `blobToDataUrl`, `downscaleImage`
- [`frontend/src/api/users.api.ts`](../api/users.api.ts.md) — `UserInput`
- [`frontend/src/api/inspections.api.ts`](../api/inspections.api.ts.md) — `RecordInput`
- [`frontend/src/api/client-config.api.ts`](../api/client-config.api.ts.md) — `DEFAULT_CLIENT_CONFIG`
- [`frontend/src/mocks/seed.ts`](seed.ts.md) — `buildSeed`, `DEVICES`, `FORMS`, `serviceOptions`, `MockAccount`, `MockAttachment`, `MockDb`, `MockRecord`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/api/mock.ts`](../api/mock.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `delay`

ฟังก์ชัน · [บรรทัด 24](../../../../../frontend/src/mocks/handlers.ts#L24)

```ts
const delay = (ms = 120) => new Promise((r) => setTimeout(r, ms))
```

หน่วงเวลาเล็กน้อยให้เห็นสถานะ "กำลังโหลด" เหมือนเรียก server จริง

### `clone`

ฟังก์ชัน · [บรรทัด 25](../../../../../frontend/src/mocks/handlers.ts#L25)

```ts
const clone = <T,>(v: T): T => structuredClone(v)
```

### `load`

ฟังก์ชัน · [บรรทัด 54](../../../../../frontend/src/mocks/handlers.ts#L54)

```ts
function load(): MockDb
```

### `save`

ฟังก์ชัน · [บรรทัด 79](../../../../../frontend/src/mocks/handlers.ts#L79)

```ts
const save = () => ls.set(DB_KEY, JSON.stringify(db))
```

### `migrateRole`

ฟังก์ชัน · [บรรทัด 82](../../../../../frontend/src/mocks/handlers.ts#L82)

```ts
function migrateRole(a: { role: string; level?: number }): Role
```

แปลงบทบาทแบบเดิม (mockup) เป็นบทบาทใหม่ — admin L1 → SUPER_ADMIN, admin L2 → ADMIN, tech → TECHNICIAN, user → VIEWER

### `resetMockData`

ฟังก์ชัน · export · [บรรทัด 90](../../../../../frontend/src/mocks/handlers.ts#L90)

```ts
export async function resetMockData()
```

ล้างข้อมูลจำลองกลับเป็นชุดเริ่มต้น

### `toAttachment`

ฟังก์ชัน · [บรรทัด 145](../../../../../frontend/src/mocks/handlers.ts#L145)

```ts
async function toAttachment(a: MockAttachment): Promise<Attachment>
```

แปลงไฟล์แนบในฐานข้อมูลจำลอง -> Attachment ที่หน้าเว็บใช้ (มี url)

### `attachmentBlob`

ฟังก์ชัน · [บรรทัด 161](../../../../../frontend/src/mocks/handlers.ts#L161)

```ts
async function attachmentBlob(a: MockAttachment): Promise<Blob | null>
```

### `publicAccount`

ฟังก์ชัน · [บรรทัด 169](../../../../../frontend/src/mocks/handlers.ts#L169)

```ts
const publicAccount = ({ password: _pw, ...a }: MockAccount): User => ({ ...clone(a), permissions: DEFAULT_PERMISSIONS[a.role] })
```

### `findAccount`

ฟังก์ชัน · [บรรทัด 170](../../../../../frontend/src/mocks/handlers.ts#L170)

```ts
const findAccount = (id: string) => db.accounts.find((a) => a.id === id)
```

### `byUsername`

ฟังก์ชัน · [บรรทัด 171](../../../../../frontend/src/mocks/handlers.ts#L171)

```ts
const byUsername = (u: string) => db.accounts.find((a) => a.username.toLowerCase() === u.trim().toLowerCase())
```

### `currentAccount`

ฟังก์ชัน · [บรรทัด 173](../../../../../frontend/src/mocks/handlers.ts#L173)

```ts
function currentAccount(): MockAccount | null
```

### `device`

ฟังก์ชัน · [บรรทัด 180](../../../../../frontend/src/mocks/handlers.ts#L180)

```ts
function device(id: string): Device | null
```

### `sortRecs`

ฟังก์ชัน · [บรรทัด 185](../../../../../frontend/src/mocks/handlers.ts#L185)

```ts
const sortRecs = (arr: MockRecord[]) => arr.sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id))
```

### `isAdmin`

ฟังก์ชัน · [บรรทัด 188](../../../../../frontend/src/mocks/handlers.ts#L188)

```ts
const isAdmin = () => isAdminRole(currentAccount()?.role)
```

ผู้ใช้ปัจจุบันเป็น Admin / Super Admin ไหม

### `sweepAutoConfirm`

ฟังก์ชัน · [บรรทัด 192](../../../../../frontend/src/mocks/handlers.ts#L192)

```ts
function sweepAutoConfirm()
```

ตรวจงานที่ รอการยืนยัน และตั้งยืนยันอัตโนมัติไว้ — ถ้าครบเวลาแล้ว เปลี่ยนเป็น เสร็จสิ้น
 (ระบบจริงจะให้ Worker ทำตามเวลา — ข้อมูลจำลองเลยตรวจทุกครั้งที่อ่านรายการแทน)

### `findRecords`

ฟังก์ชัน · [บรรทัด 208](../../../../../frontend/src/mocks/handlers.ts#L208)

```ts
function findRecords(f: { deviceId?: string; cat?: string; createdBy?: string } = {})
```

### `findRecord`

ฟังก์ชัน · [บรรทัด 219](../../../../../frontend/src/mocks/handlers.ts#L219)

```ts
const findRecord = (id: string) => {
```

### `toRecord`

ฟังก์ชัน · [บรรทัด 224](../../../../../frontend/src/mocks/handlers.ts#L224)

```ts
async function toRecord(r: MockRecord): Promise<MaintenanceRecord>
```

### `toSummary`

ฟังก์ชัน · [บรรทัด 228](../../../../../frontend/src/mocks/handlers.ts#L228)

```ts
function toSummary(r: MockRecord): RecordSummary
```

### `assertKeepsSuperAdmin`

ฟังก์ชัน · [บรรทัด 233](../../../../../frontend/src/mocks/handlers.ts#L233)

```ts
function assertKeepsSuperAdmin(id: string, next: Partial<MockAccount> | null)
```

ระงับ/ลดบทบาท/ลบ Super Admin คนสุดท้ายไม่ได้

### `login`

ฟังก์ชัน · export · [บรรทัด 242](../../../../../frontend/src/mocks/handlers.ts#L242)

```ts
export async function login(username: string, password: string): Promise<User | null>
```

### `logout`

ฟังก์ชัน · export · [บรรทัด 251](../../../../../frontend/src/mocks/handlers.ts#L251)

```ts
export async function logout(): Promise<void>
```

### `me`

ฟังก์ชัน · export · [บรรทัด 255](../../../../../frontend/src/mocks/handlers.ts#L255)

```ts
export async function me(): Promise<User | null>
```

### `listUsers`

ฟังก์ชัน · export · [บรรทัด 261](../../../../../frontend/src/mocks/handlers.ts#L261)

```ts
export async function listUsers(roles?: Role[]): Promise<User[]>
```

### `getUser`

ฟังก์ชัน · export · [บรรทัด 266](../../../../../frontend/src/mocks/handlers.ts#L266)

```ts
export async function getUser(id: string): Promise<User | null>
```

### `createUser`

ฟังก์ชัน · export · [บรรทัด 272](../../../../../frontend/src/mocks/handlers.ts#L272)

```ts
export async function createUser(data: UserInput): Promise<string | null>
```

### `updateUser`

ฟังก์ชัน · export · [บรรทัด 295](../../../../../frontend/src/mocks/handlers.ts#L295)

```ts
export async function updateUser(id: string, data: Partial<User>): Promise<void>
```

### `suspendUser`

ฟังก์ชัน · export · [บรรทัด 309](../../../../../frontend/src/mocks/handlers.ts#L309)

```ts
export async function suspendUser(id: string): Promise<void>
```

### `activateUser`

ฟังก์ชัน · export · [บรรทัด 313](../../../../../frontend/src/mocks/handlers.ts#L313)

```ts
export async function activateUser(id: string): Promise<void>
```

### `resetPassword`

ฟังก์ชัน · export · [บรรทัด 317](../../../../../frontend/src/mocks/handlers.ts#L317)

```ts
export async function resetPassword(id: string, newPassword: string): Promise<void>
```

### `deleteUser`

ฟังก์ชัน · export · [บรรทัด 326](../../../../../frontend/src/mocks/handlers.ts#L326)

```ts
export async function deleteUser(id: string): Promise<void>
```

### `listCategories`

ฟังก์ชัน · export · [บรรทัด 334](../../../../../frontend/src/mocks/handlers.ts#L334)

```ts
export async function listCategories(): Promise<{ key: DeviceCategory; label: string }[]>
```

### `listEquipment`

ฟังก์ชัน · export · [บรรทัด 338](../../../../../frontend/src/mocks/handlers.ts#L338)

```ts
export async function listEquipment(cat?: DeviceCategory): Promise<Device[]>
```

### `getEquipment`

ฟังก์ชัน · export · [บรรทัด 343](../../../../../frontend/src/mocks/handlers.ts#L343)

```ts
export async function getEquipment(id: string): Promise<Device | null>
```

### `updateEquipment`

ฟังก์ชัน · export · [บรรทัด 348](../../../../../frontend/src/mocks/handlers.ts#L348)

```ts
export async function updateEquipment(id: string, data: Partial<Pick<Device, 'model' | 'sn' | 'location'>>): Promise<void>
```

### `getServiceOptions`

ฟังก์ชัน · export · [บรรทัด 354](../../../../../frontend/src/mocks/handlers.ts#L354)

```ts
export async function getServiceOptions(deviceId: string): Promise<string[]>
```

### `getInspectionForm`

ฟังก์ชัน · export · [บรรทัด 358](../../../../../frontend/src/mocks/handlers.ts#L358)

```ts
export async function getInspectionForm(formType: FormType): Promise<InspectionField[]>
```

### `listRecords`

ฟังก์ชัน · export · [บรรทัด 363](../../../../../frontend/src/mocks/handlers.ts#L363)

```ts
export async function listRecords(filter?: { deviceId?: string; cat?: string }): Promise<MaintenanceRecord[]>
```

### `getRecord`

ฟังก์ชัน · export · [บรรทัด 368](../../../../../frontend/src/mocks/handlers.ts#L368)

```ts
export async function getRecord(id: string): Promise<MaintenanceRecord | null>
```

### `getNearestRecord`

ฟังก์ชัน · export · [บรรทัด 375](../../../../../frontend/src/mocks/handlers.ts#L375)

```ts
export async function getNearestRecord(deviceId: string): Promise<MaintenanceRecord | null>
```

รายการที่ใกล้วันนี้ที่สุด (เท่ากันเลือกอันที่ผ่านมาแล้ว)

### `notifications`

ฟังก์ชัน · [บรรทัด 390](../../../../../frontend/src/mocks/handlers.ts#L390)

```ts
function notifications(): NotificationItem[]
```

แจ้งเตือน: งานที่ยังไม่เสร็จภายใน 30 วันข้างหน้า + งานที่เลยกำหนดแล้วยังไม่เสร็จ
 + งานที่ รอการยืนยัน (แสดงเฉพาะบัญชี Admin / Super Admin และขึ้นก่อนรายการอื่น)

### `getUpcoming`

ฟังก์ชัน · export · [บรรทัด 408](../../../../../frontend/src/mocks/handlers.ts#L408)

```ts
export async function getUpcoming(): Promise<NotificationItem[]>
```

### `createRecord`

ฟังก์ชัน · export · [บรรทัด 413](../../../../../frontend/src/mocks/handlers.ts#L413)

```ts
export async function createRecord(data: RecordInput): Promise<string | null>
```

#### `createRecord › empty`

ฟังก์ชันย่อย · [บรรทัด 417](../../../../../frontend/src/mocks/handlers.ts#L417)

```ts
const empty = (): SignatureBlock => ({ company: '', name: '', signature: '', date: '' })
```

### `updateRecordSection`

ฟังก์ชัน · export · [บรรทัด 443](../../../../../frontend/src/mocks/handlers.ts#L443)

```ts
export async function updateRecordSection(id: string, section: RecordSection, data: unknown): Promise<void>
```

### `duplicateRecord`

ฟังก์ชัน · export · [บรรทัด 458](../../../../../frontend/src/mocks/handlers.ts#L458)

```ts
export async function duplicateRecord(id: string, date: string): Promise<string | null>
```

### `applyStatus`

ฟังก์ชัน · [บรรทัด 465](../../../../../frontend/src/mocks/handlers.ts#L465)

```ts
function applyStatus(r: MockRecord, to: MaintenanceRecord['status'])
```

เปลี่ยนสถานะตามกฎการยืนยัน: ช่างตั้ง เสร็จสิ้น เองไม่ได้ ต้องส่งเป็น รอการยืนยัน ก่อน

### `changeStatus`

ฟังก์ชัน · [บรรทัด 478](../../../../../frontend/src/mocks/handlers.ts#L478)

```ts
async function changeStatus(id: string, to: MaintenanceRecord['status'])
```

### `markCompleted`

ฟังก์ชัน · export · [บรรทัด 486](../../../../../frontend/src/mocks/handlers.ts#L486)

```ts
export async function markCompleted(id: string): Promise<void>
```

### `submitForConfirmation`

ฟังก์ชัน · export · [บรรทัด 490](../../../../../frontend/src/mocks/handlers.ts#L490)

```ts
export async function submitForConfirmation(id: string): Promise<void>
```

### `confirmRecord`

ฟังก์ชัน · export · [บรรทัด 494](../../../../../frontend/src/mocks/handlers.ts#L494)

```ts
export async function confirmRecord(id: string): Promise<void>
```

### `rejectRecord`

ฟังก์ชัน · export · [บรรทัด 499](../../../../../frontend/src/mocks/handlers.ts#L499)

```ts
export async function rejectRecord(id: string, _note?: string): Promise<void>
```

### `exportRecord`

ฟังก์ชัน · export · [บรรทัด 504](../../../../../frontend/src/mocks/handlers.ts#L504)

```ts
export async function exportRecord(id: string, _format: string): Promise<Blob | null>
```

### `deleteRecord`

ฟังก์ชัน · export · [บรรทัด 510](../../../../../frontend/src/mocks/handlers.ts#L510)

```ts
export async function deleteRecord(id: string): Promise<void>
```

### `listMyRequests`

ฟังก์ชัน · export · [บรรทัด 519](../../../../../frontend/src/mocks/handlers.ts#L519)

```ts
export async function listMyRequests(): Promise<RecordSummary[]>
```

### `createMyRequest`

ฟังก์ชัน · export · [บรรทัด 525](../../../../../frontend/src/mocks/handlers.ts#L525)

```ts
export async function createMyRequest(data: RecordInput): Promise<string | null>
```

### `getProfile`

ฟังก์ชัน · export · [บรรทัด 529](../../../../../frontend/src/mocks/handlers.ts#L529)

```ts
export async function getProfile(): Promise<User | null>
```

### `updateProfile`

ฟังก์ชัน · export · [บรรทัด 533](../../../../../frontend/src/mocks/handlers.ts#L533)

```ts
export async function updateProfile(data: Partial<Pick<User, 'firstName' | 'lastName' | 'empId' | 'jobTitle'>>): Promise<void>
```

### `uploadAvatar`

ฟังก์ชัน · export · [บรรทัด 541](../../../../../frontend/src/mocks/handlers.ts#L541)

```ts
export async function uploadAvatar(file: Blob): Promise<void>
```

### `changePassword`

ฟังก์ชัน · export · [บรรทัด 548](../../../../../frontend/src/mocks/handlers.ts#L548)

```ts
export async function changePassword(oldPassword: string, newPassword: string): Promise<void>
```

### `listNotifications`

ฟังก์ชัน · export · [บรรทัด 559](../../../../../frontend/src/mocks/handlers.ts#L559)

```ts
export async function listNotifications(): Promise<NotificationList>
```

### `markNotificationRead`

ฟังก์ชัน · export · [บรรทัด 578](../../../../../frontend/src/mocks/handlers.ts#L578)

```ts
export async function markNotificationRead(id: string): Promise<void>
```

### `markAllNotificationsRead`

ฟังก์ชัน · export · [บรรทัด 582](../../../../../frontend/src/mocks/handlers.ts#L582)

```ts
export async function markAllNotificationsRead(): Promise<void>
```

### `getCalendarMonth`

ฟังก์ชัน · export · [บรรทัด 586](../../../../../frontend/src/mocks/handlers.ts#L586)

```ts
export async function getCalendarMonth(year: number, month: number, deviceId?: string): Promise<RecordSummary[]>
```

### `getCalendarDay`

ฟังก์ชัน · export · [บรรทัด 594](../../../../../frontend/src/mocks/handlers.ts#L594)

```ts
export async function getCalendarDay(date: string, deviceId?: string): Promise<RecordSummary[]>
```

### `listOf`

ฟังก์ชัน · [บรรทัด 601](../../../../../frontend/src/mocks/handlers.ts#L601)

```ts
const listOf = (r: MockRecord, kind: AttachmentKind) => (kind === 'image' ? r.images : r.files)
```

### `listAttachments`

ฟังก์ชัน · export · [บรรทัด 603](../../../../../frontend/src/mocks/handlers.ts#L603)

```ts
export async function listAttachments(recordId: string, kind?: AttachmentKind): Promise<Attachment[]>
```

### `uploadAttachment`

ฟังก์ชัน · export · [บรรทัด 610](../../../../../frontend/src/mocks/handlers.ts#L610)

```ts
export async function uploadAttachment(recordId: string, kind: AttachmentKind, file: File): Promise<void>
```

### `downloadAttachment`

ฟังก์ชัน · export · [บรรทัด 628](../../../../../frontend/src/mocks/handlers.ts#L628)

```ts
export async function downloadAttachment(recordId: string, attachmentId: string): Promise<Blob | null>
```

### `downloadAllZip`

ฟังก์ชัน · export · [บรรทัด 634](../../../../../frontend/src/mocks/handlers.ts#L634)

```ts
export async function downloadAllZip(_recordId: string, _kind: AttachmentKind): Promise<Blob | null>
```

### `deleteAttachment`

ฟังก์ชัน · export · [บรรทัด 638](../../../../../frontend/src/mocks/handlers.ts#L638)

```ts
export async function deleteAttachment(recordId: string, attachmentId: string): Promise<void>
```
