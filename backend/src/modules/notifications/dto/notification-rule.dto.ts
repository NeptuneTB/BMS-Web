import {
  ArrayMaxSize,
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  Max,
  Min,
} from 'class-validator';
import { Role } from '../../../common/enums/role.enum.ts';

export class UpdateNotificationRuleDto {
  @IsOptional() @IsBoolean() enabled?: boolean;
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(10)
  @ArrayUnique()
  @IsInt({ each: true, message: 'จำนวนวันต้องเป็นจำนวนเต็ม' })
  @Min(0, { each: true })
  @Max(365, { each: true, message: 'เตือนล่วงหน้าได้ไม่เกิน 365 วัน' })
  daysBefore?: number[];
  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @IsIn(Object.values(Role), { each: true, message: 'บทบาทไม่ถูกต้อง' })
  recipientRoles?: Role[];
}
