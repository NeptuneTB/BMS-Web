import { SetMetadata } from '@nestjs/common';
import type { Permission } from '../permissions/permissions.ts';

export const PERMISSIONS_KEY = 'permissions';
/** สิทธิ์ที่ต้องมี (มีอย่างน้อยหนึ่งข้อ) เช่น @RequirePermissions('records.edit') — ไม่ติด = ทุกคนที่ล็อกอินเข้าได้ */
export const RequirePermissions = (...permissions: Permission[]) =>
  SetMetadata(PERMISSIONS_KEY, permissions);
