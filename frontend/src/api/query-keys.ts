/** key กลางของ TanStack Query (กัน key ชนกัน / invalidate ง่าย) */
export const queryKeys = {
  equipment: ['equipment'] as const,
  buildings: ['buildings'] as const,
  locations: ['locations'] as const,
  plans: ['maintenance-plans'] as const,
  templates: ['inspection-templates'] as const,
  occurrences: ['inspection-occurrences'] as const,
  workOrders: ['work-orders'] as const,
  notifications: ['notifications'] as const,
  dashboard: ['dashboard'] as const,
  reports: ['reports'] as const,
  auditLogs: ['audit-logs'] as const,
  settings: ['settings'] as const,
}
