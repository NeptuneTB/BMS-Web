import { Transform } from 'class-transformer';
import {
  IsInt,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;
export const YMD_RE = /^\d{4}-\d{2}-\d{2}$/;
/** ยืนยันอัตโนมัติได้นานสุด 90 วัน */
export const MAX_AUTO_CONFIRM_HOURS = 24 * 90;

/** เพิ่ม Request (Date / Device / Service / Location / Description / ยืนยันอัตโนมัติ) */
export class CreateRecordDto {
  @IsString() @MaxLength(50) deviceId: string;
  @Matches(YMD_RE, { message: 'วันที่ต้องเป็นรูปแบบ YYYY-MM-DD' }) date: string;
  @IsOptional() @Transform(trim) @IsString() @MaxLength(200) service?: string;
  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(200, { message: 'ตำแหน่งไม่เกิน 200 ตัวอักษร' })
  location?: string;
  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(5000)
  description?: string;
  /** ยืนยันอัตโนมัติหลังส่งงานกี่ชั่วโมง (ไม่ส่ง / null / 0 = ปิด) */
  @IsOptional()
  @IsInt({ message: 'ชั่วโมงยืนยันอัตโนมัติต้องเป็นจำนวนเต็ม' })
  @Min(0)
  @Max(MAX_AUTO_CONFIRM_HOURS, { message: 'ยืนยันอัตโนมัติได้ไม่เกิน 90 วัน' })
  autoConfirmHours?: number | null;
}
