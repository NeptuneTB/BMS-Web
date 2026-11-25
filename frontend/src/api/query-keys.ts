/** key กลางของ TanStack Query (กัน key ชนกัน / invalidate ง่าย) */
export const queryKeys = {
  me: ['me'] as const,
  clientConfig: ['client-config'] as const,
  users: ['users'] as const,
  equipment: ['equipment'] as const,
  inspectionForms: ['inspection-forms'] as const,
  // Request / My Request / ปฏิทิน (อยู่ในโมดูล inspection-occurrences)
  records: ['records'] as const,
  myRequests: ['my-requests'] as const,
  calendar: ['calendar'] as const,
  workOrders: ['work-orders'] as const,
  notifications: ['notifications'] as const,
  dashboard: ['dashboard'] as const,
  settings: ['settings'] as const,
}
