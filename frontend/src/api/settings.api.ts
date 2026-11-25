/** Settings: กฎแจ้งเตือน + สิทธิ์ตามบทบาท */
import type { NotificationRule, NotificationType } from '../types/notification'
import type { Permission, PermissionInfo, RolePermissions } from '../types/permission'
import type { Role } from '../types/user'
import { env } from '../config/env'
import { realBackendOnly } from './mock'
import { get, request } from './client'

export async function getNotificationRules(): Promise<NotificationRule[]> {
  if (env.useMock) return realBackendOnly()
  return get('/notification-rules')
}

export async function updateNotificationRule(
  type: NotificationType,
  data: Partial<Pick<NotificationRule, 'enabled' | 'daysBefore' | 'recipientRoles'>>,
): Promise<NotificationRule> {
  if (env.useMock) return realBackendOnly()
  return request('PUT', `/notification-rules/${type}`, data)
}

export async function getRolePermissions(): Promise<{ permissions: PermissionInfo[]; roles: RolePermissions[] }> {
  if (env.useMock) return realBackendOnly()
  return get('/roles-permissions')
}

export async function setRolePermissions(role: Role, permissions: Permission[]): Promise<RolePermissions> {
  if (env.useMock) return realBackendOnly()
  return request('PUT', `/roles-permissions/${role}`, { permissions })
}
