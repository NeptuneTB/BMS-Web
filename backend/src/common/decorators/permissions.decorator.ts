import { applyDecorators, SetMetadata } from '@nestjs/common';
import { ApiForbiddenResponse } from '@nestjs/swagger';
import type { Permission } from '@bms/shared';

export const PERMISSIONS_KEY = 'permissions';
/**
 * สิทธิ์ที่ต้องมี (มีอย่างน้อยหนึ่งข้อ) เช่น @RequirePermissions('records.edit') — ไม่ติด = ทุกคนที่ล็อกอินเข้าได้
 * แสดงในเอกสาร API (Swagger) เป็นคำตอบ 403 พร้อมรหัสสิทธิ์
 */
export const RequirePermissions = (...permissions: Permission[]) =>
  applyDecorators(
    SetMetadata(PERMISSIONS_KEY, permissions),
    ApiForbiddenResponse({
      description: `ต้องมีสิทธิ์: ${permissions.map((p) => '`' + p + '`').join(' หรือ ')}`,
    }),
  );
