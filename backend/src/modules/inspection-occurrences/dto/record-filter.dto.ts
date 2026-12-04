import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';
import { DeviceCategory } from '../../../common/enums/device-category.enum.ts';

/** ตัวกรองรายการ All Requests */
export class RecordFilterDto {
  @IsOptional() @IsString() @MaxLength(50) deviceId?: string;
  @IsOptional() @IsIn(Object.values(DeviceCategory)) cat?: DeviceCategory;
  /** หน้าที่ (เริ่มที่ 1) */
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) page?: number;
  /** จำนวนต่อหน้า (ค่าเริ่มต้น 50, สูงสุด 200) */
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) @Max(200) limit?: number;
}
