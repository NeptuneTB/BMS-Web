import { applyDecorators, SetMetadata } from '@nestjs/common';
import { ApiSecurity } from '@nestjs/swagger';

export const IS_PUBLIC_KEY = 'isPublic';
/** endpoint ที่ไม่ต้องล็อกอิน (เช่น health check) — เอกสาร API แสดงว่าไม่ต้องใช้ cookie */
export const Public = () =>
  applyDecorators(SetMetadata(IS_PUBLIC_KEY, true), ApiSecurity({}));
