import {
  MAX_AUTO_CONFIRM_HOURS,
  MAX_RECURRENCE_INTERVAL,
  YMD_RE,
} from '@bms/shared';
import { Transform } from 'class-transformer';
import { RecurrenceUnit } from '../../../common/enums/recurrence.enum.ts';
import {
  IsIn,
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
  /** รอบตรวจ: หน่วย (ไม่ส่ง / null = ไม่มีรอบ) — ใช้คู่กับ recurrenceInterval */
  @IsOptional()
  @IsIn([...Object.values(RecurrenceUnit), null], {
    message: 'หน่วยรอบตรวจต้องเป็น DAY / WEEK / MONTH / YEAR',
  })
  recurrenceUnit?: RecurrenceUnit | null;
  @IsOptional()
  @IsInt({ message: 'รอบตรวจต้องเป็นจำนวนเต็ม' })
  @Min(1, { message: 'รอบตรวจต้องอย่างน้อย 1' })
  @Max(MAX_RECURRENCE_INTERVAL, { message: 'รอบตรวจไม่เกิน 365 หน่วย' })
  recurrenceInterval?: number | null;
}
