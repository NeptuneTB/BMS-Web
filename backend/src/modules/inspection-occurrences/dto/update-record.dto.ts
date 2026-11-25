import { Transform } from 'class-transformer';
import {
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  ValidateIf,
} from 'class-validator';
import { RecordStatus } from '../../../common/enums/record-status.enum.ts';
import { RecurrenceUnit } from '../../../common/enums/recurrence.enum.ts';
import {
  MAX_AUTO_CONFIRM_HOURS,
  MAX_RECURRENCE_INTERVAL,
  YMD_RE,
} from './create-record.dto.ts';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

/** ส่วน Request ในแผงรายละเอียด (Model / S/N แก้ผ่าน PATCH /equipment/:id) */
export class UpdateRequestSectionDto {
  @IsOptional()
  @Matches(YMD_RE, { message: 'วันที่ต้องเป็นรูปแบบ YYYY-MM-DD' })
  date?: string;
  @IsOptional()
  @IsIn(Object.values(RecordStatus), { message: 'สถานะไม่ถูกต้อง' })
  status?: RecordStatus;
  @IsOptional() @Transform(trim) @IsString() @MaxLength(200) service?: string;
  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(5000)
  description?: string;
  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(200, { message: 'ตำแหน่งไม่เกิน 200 ตัวอักษร' })
  location?: string;
  @IsOptional()
  @ValidateIf((_o, v) => v !== null)
  @IsInt()
  @Min(0)
  @Max(MAX_AUTO_CONFIRM_HOURS, { message: 'ยืนยันอัตโนมัติได้ไม่เกิน 90 วัน' })
  autoConfirmHours?: number | null;
  /** รอบตรวจ (null = ยกเลิกรอบ) — เปลี่ยนรอบแล้วเริ่มนับชุดใหม่จากรายการนี้ */
  @IsOptional()
  @IsIn([...Object.values(RecurrenceUnit), null], {
    message: 'หน่วยรอบตรวจต้องเป็น DAY / WEEK / MONTH / YEAR',
  })
  recurrenceUnit?: RecurrenceUnit | null;
  @IsOptional()
  @ValidateIf((_o, v) => v !== null)
  @IsInt({ message: 'รอบตรวจต้องเป็นจำนวนเต็ม' })
  @Min(1, { message: 'รอบตรวจต้องอย่างน้อย 1' })
  @Max(MAX_RECURRENCE_INTERVAL, { message: 'รอบตรวจไม่เกิน 365 หน่วย' })
  recurrenceInterval?: number | null;
}

/** ผู้ลงนาม (Service Person / Customer) */
export class SignatureBlockDto {
  @Transform(trim) @IsString() @MaxLength(150) company: string;
  @Transform(trim) @IsString() @MaxLength(150) name: string;
  /** data URL ของรูปลายเซ็น ('' = ยังไม่เซ็น) — จำกัด ~300 KB */
  @IsString()
  @MaxLength(400_000, { message: 'รูปลายเซ็นใหญ่เกินไป' })
  @Matches(/^(|data:image\/(png|jpeg|webp|svg\+xml)[;,].*)$/s, {
    message: 'รูปลายเซ็นไม่ถูกต้อง',
  })
  signature: string;
  @Matches(/^(|\d{4}-\d{2}-\d{2})$/, { message: 'วันที่ต้องเป็นรูปแบบ YYYY-MM-DD' })
  date: string;
}

/** Duplicate เป็นรายการวันใหม่ */
export class DuplicateRecordDto {
  @Matches(YMD_RE, { message: 'วันที่ต้องเป็นรูปแบบ YYYY-MM-DD' }) date: string;
}

/** ส่งงานกลับ */
export class RejectRecordDto {
  @IsOptional() @Transform(trim) @IsString() @MaxLength(1000) note?: string;
}
