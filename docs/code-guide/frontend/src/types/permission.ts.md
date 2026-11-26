# `frontend/src/types/permission.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/types/`](README.md) · ไฟล์จริง: [`frontend/src/types/permission.ts`](../../../../../frontend/src/types/permission.ts) · 22 บรรทัด

## ไฟล์นี้ทำอะไร

ชนิดข้อมูลสิทธิ์ตามบทบาท และสิทธิ์ตั้งต้น (ใช้กับข้อมูลจำลอง)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`packages/shared/src/index.ts`](../../../packages/shared/src/index.ts.md) — `defaultPermissions`, `ROLES`, `Permission`
- [`frontend/src/types/user.ts`](user.ts.md) — `Role`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/api/settings.api.ts`](../api/settings.api.ts.md)
- [`frontend/src/hooks/usePermission.ts`](../hooks/usePermission.ts.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/pages/settings/RolesPermissions.tsx`](../pages/settings/RolesPermissions.tsx.md)
- [`frontend/src/types/user.ts`](user.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `DEFAULT_PERMISSIONS`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 8](../../../../../frontend/src/types/permission.ts#L8)

```ts
export const DEFAULT_PERMISSIONS = Object.fromEntries(ROLES.map((r) => [r, defaultPermissions(r)])) as Record<Role, Permission[]>
```

สิทธิ์ตั้งต้นของแต่ละบทบาท — ใช้กับข้อมูลจำลองเท่านั้น (ระบบจริงอ่านจาก backend ที่ Super Admin ปรับได้)

### `PermissionInfo`

ชนิดข้อมูล (type) · export · [บรรทัด 11](../../../../../frontend/src/types/permission.ts#L11)

```ts
export interface PermissionInfo {
```

หน้า Settings > สิทธิ์ตามบทบาท

### `RolePermissions`

ชนิดข้อมูล (type) · export · [บรรทัด 18](../../../../../frontend/src/types/permission.ts#L18)

```ts
export interface RolePermissions {
```
