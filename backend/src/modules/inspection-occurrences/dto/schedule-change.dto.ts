import { Transform } from 'class-transformer';
import {
  IsIn,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
  ValidateIf,
} from 'class-validator';
import { ScheduleChangeType } from '../../../common/enums/approval.enum.ts';
import { YMD_RE } from './create-record.dto.ts';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

/** ขอเลื่อน / ข้ามรอบ */
export class CreateScheduleChangeDto {
  @IsIn(Object.values(ScheduleChangeType), {
    message: 'ชนิดคำขอต้องเป็น POSTPONE หรือ SKIP',
  })
  type: ScheduleChangeType;
  /** วันที่ใหม่ (เฉพาะ POSTPONE) */
  @ValidateIf((o: CreateScheduleChangeDto) => o.type === 'POSTPONE')
  @Matches(YMD_RE, { message: 'วันที่ใหม่ต้องเป็นรูปแบบ YYYY-MM-DD' })
  toDate?: string;
  @Transform(trim)
  @IsString()
  @MinLength(1, { message: 'กรุณาระบุเหตุผล' })
  @MaxLength(1000)
  reason: string;
}

/** อนุมัติ / ปฏิเสธ */
export class ReviewScheduleChangeDto {
  @IsOptional() @Transform(trim) @IsString() @MaxLength(1000) note?: string;
}

/** ?status=PENDING */
export class ScheduleChangeFilterDto {
  @IsOptional()
  @IsIn(['PENDING', 'APPROVED', 'REJECTED'])
  status?: 'PENDING' | 'APPROVED' | 'REJECTED';
}
