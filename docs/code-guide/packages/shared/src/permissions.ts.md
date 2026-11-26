# `packages/shared/src/permissions.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `packages/shared/src/`](README.md) · ไฟล์จริง: [`packages/shared/src/permissions.ts`](../../../../../packages/shared/src/permissions.ts) · 126 บรรทัด

## ไฟล์นี้ทำอะไร

รายการสิทธิ์ทั้งหมด คำอธิบาย สิทธิ์ตั้งต้นของแต่ละบทบาท สิทธิ์ที่ล็อกไว้ และบทบาทที่จัดการบัญชีได้

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`packages/shared/src/labels.ts`](labels.ts.md) — `ROLES`, `Role`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`packages/shared/src/index.ts`](index.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `PERMISSIONS`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 11](../../../../../packages/shared/src/permissions.ts#L11)

```ts
export const PERMISSIONS = {
```

รายการสิทธิ์ทั้งหมดของระบบ (ค่าตั้งต้นดู README หัวข้อ บทบาทและสิทธิ์)
- ค่าที่ใช้จริงเก็บในตาราง role_permissions — Super Admin ปรับได้ที่หน้า Settings > สิทธิ์ตามบทบาท
- `defaults` = ค่าตั้งต้น (ใส่ลงตารางตอน migration และใช้กับข้อมูลจำลองของหน้าเว็บ)
- เพิ่มสิทธิ์ใหม่: เพิ่มที่นี่ + เขียน migration ใส่ค่าตั้งต้นลง role_permissions
- `locked` = ปรับไม่ได้ (กันล็อกตัวเองออกจากระบบ)
- การดูข้อมูล (อุปกรณ์ / Request / ปฏิทิน / Work Order) ทุกบทบาทที่ล็อกอินทำได้เสมอ ไม่อยู่ในตารางนี้

### `Permission`

ชนิดข้อมูล (type) · export · [บรรทัด 99](../../../../../packages/shared/src/permissions.ts#L99)

```ts
export type Permission = keyof typeof PERMISSIONS;
```

### `ALL_PERMISSIONS`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 100](../../../../../packages/shared/src/permissions.ts#L100)

```ts
export const ALL_PERMISSIONS = Object.keys(PERMISSIONS) as Permission[];
```

### `ALL_ROLES`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 101](../../../../../packages/shared/src/permissions.ts#L101)

```ts
export const ALL_ROLES: readonly Role[] = ROLES;
```

### `isPermission`

ฟังก์ชัน · export · [บรรทัด 103](../../../../../packages/shared/src/permissions.ts#L103)

```ts
export const isPermission = (p: string): p is Permission => p in PERMISSIONS;
```

### `isLocked`

ฟังก์ชัน · export · [บรรทัด 104](../../../../../packages/shared/src/permissions.ts#L104)

```ts
export const isLocked = (p: Permission) =>
```

### `defaultPermissions`

ฟังก์ชัน · export · [บรรทัด 108](../../../../../packages/shared/src/permissions.ts#L108)

```ts
export function defaultPermissions(role: Role): Permission[]
```

สิทธิ์ตั้งต้นของบทบาท

### `manageableRoles`

ฟังก์ชัน · export · [บรรทัด 115](../../../../../packages/shared/src/permissions.ts#L115)

```ts
export function manageableRoles(perms: Iterable<string>): Role[]
```

บทบาทเป้าหมายที่จัดการบัญชีได้ ตามสิทธิ์ที่มี
