/**
 * บทบาทผู้ใช้ (ADR-0002)
 * mockup เดิม: admin L1 → SuperAdmin, admin L2 → Admin, tech → Technician, user → Viewer
 */
export const Role = {
  SuperAdmin: 'SUPER_ADMIN',
  Admin: 'ADMIN',
  Technician: 'TECHNICIAN',
  Viewer: 'VIEWER',
} as const;
export type Role = (typeof Role)[keyof typeof Role];
