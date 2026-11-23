/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   แบบฟอร์มข้อมูลการแบ่งหน้าที่ใช้ร่วมกันทุก endpoint
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/audit-logs/dto/query-audit-logs.dto.ts
 *   - modules/equipment-catalog/dto/query-equipment-catalog.dto.ts
 *   - modules/inspection-occurrences/dto/query-inspection-occurrences.dto.ts
 *   - modules/inspection-templates/dto/query-inspection-templates.dto.ts
 *   - modules/maintenance-plans/dto/query-maintenance-plans.dto.ts
 *   - modules/reports/reports.controller.ts
 *   - modules/roles-permissions/dto/query-roles-permissions.dto.ts
 *   - modules/settings/dto/query-settings.dto.ts
 *   - modules/work-orders/dto/query-work-orders.dto.ts
 * ── จบคู่มือไฟล์ ──
 */
/** query มาตรฐานสำหรับรายการ */
export class PaginationDto {
  page?: number;
  pageSize?: number;
  sort?: string;
  order?: 'asc' | 'desc';
  q?: string;
}

/** response มาตรฐานสำหรับรายการ */
export interface Paginated<T> {
  data: T[];
  meta: { page: number; pageSize: number; total: number };
}
