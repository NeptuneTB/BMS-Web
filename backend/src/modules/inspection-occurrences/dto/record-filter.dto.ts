import { IsIn, IsOptional, IsString, MaxLength } from 'class-validator';
import { DeviceCategory } from '../../../common/enums/device-category.enum.ts';

/** ตัวกรองรายการ All Requests */
export class RecordFilterDto {
  @IsOptional() @IsString() @MaxLength(50) deviceId?: string;
  @IsOptional() @IsIn(Object.values(DeviceCategory)) cat?: DeviceCategory;
}
