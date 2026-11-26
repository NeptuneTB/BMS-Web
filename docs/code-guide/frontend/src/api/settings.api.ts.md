# `frontend/src/api/settings.api.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/settings.api.ts`](../../../../../frontend/src/api/settings.api.ts) · 30 บรรทัด

## ไฟล์นี้ทำอะไร

เรียก API หน้า Settings: กฎแจ้งเตือน และสิทธิ์ตามบทบาท

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/notification.ts`](../types/notification.ts.md) — `NotificationRule`, `NotificationType`
- [`frontend/src/types/permission.ts`](../types/permission.ts.md) — `Permission`, `PermissionInfo`, `RolePermissions`
- [`frontend/src/types/user.ts`](../types/user.ts.md) — `Role`
- [`frontend/src/config/env.ts`](../config/env.ts.md) — `env`
- [`frontend/src/api/mock.ts`](mock.ts.md) — `realBackendOnly`
- [`frontend/src/api/client.ts`](client.ts.md) — `get`, `request`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/settings/NotificationRules.tsx`](../pages/settings/NotificationRules.tsx.md)
- [`frontend/src/pages/settings/RolesPermissions.tsx`](../pages/settings/RolesPermissions.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `getNotificationRules`

ฟังก์ชัน · export · [บรรทัด 8](../../../../../frontend/src/api/settings.api.ts#L8)

```ts
export async function getNotificationRules(): Promise<NotificationRule[]>
```

### `updateNotificationRule`

ฟังก์ชัน · export · [บรรทัด 13](../../../../../frontend/src/api/settings.api.ts#L13)

```ts
export async function updateNotificationRule( type: NotificationType, data: Partial<Pick<NotificationRule, 'enabled' | 'daysBefore' | 'recipientRoles'>>, ): Promise<NotificationRule>
```

### `getRolePermissions`

ฟังก์ชัน · export · [บรรทัด 21](../../../../../frontend/src/api/settings.api.ts#L21)

```ts
export async function getRolePermissions(): Promise<{ permissions: PermissionInfo[]; roles: RolePermissions[] }>
```

### `setRolePermissions`

ฟังก์ชัน · export · [บรรทัด 26](../../../../../frontend/src/api/settings.api.ts#L26)

```ts
export async function setRolePermissions(role: Role, permissions: Permission[]): Promise<RolePermissions>
```
