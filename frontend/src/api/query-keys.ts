/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ชื่อเรียกกลางของข้อมูลแต่ละชุด (users, equipment, records ฯลฯ) ใช้บอก TanStack Query
 *   ว่าข้อมูลไหนต้องโหลดใหม่หลังแก้ไข
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/calendar/CalendarModal.tsx
 *   - components/detail/DetailPanel.tsx
 *   - components/layout/NotificationBell.tsx
 *   - pages/category/CategoryPage.tsx
 *   - pages/home/index.tsx
 *   - pages/manage/ManageAccountsPage.tsx
 *   - pages/manage/ManagePanel.tsx
 *   - pages/my-request/AddRequestForm.tsx
 *   - pages/my-request/index.tsx
 * ── จบคู่มือไฟล์ ──
 */
/** key กลางของ TanStack Query (กัน key ชนกัน / invalidate ง่าย) */
export const queryKeys = {
  me: ['me'] as const,
  users: ['users'] as const,
  equipment: ['equipment'] as const,
  inspectionForms: ['inspection-forms'] as const,
  // Request / My Request / ปฏิทิน (อยู่ในโมดูล inspection-occurrences)
  records: ['records'] as const,
  myRequests: ['my-requests'] as const,
  calendar: ['calendar'] as const,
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
