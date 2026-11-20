import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';
/** endpoint ที่ไม่ต้องล็อกอิน (เช่น health check) */
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
