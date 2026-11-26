import { Transform } from 'class-transformer';
import {
  IsIn,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';
import { USERNAME_HINT, USERNAME_RE } from '@bms/shared';
import { Role } from '../../../common/enums/role.enum.ts';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

/** เพิ่มบัญชีใหม่ (ความยาวรหัสผ่านตรวจใน service ตาม PASSWORD_MIN_LENGTH) */
export class CreateUserDto {
  @Transform(trim)
  @Matches(USERNAME_RE, { message: USERNAME_HINT })
  username: string;

  @IsString()
  @MaxLength(128, { message: 'รหัสผ่านยาวเกินไป' })
  password: string;

  @IsIn(Object.values(Role), { message: 'บทบาทไม่ถูกต้อง' })
  role: Role;

  @IsOptional() @Transform(trim) @IsString() @MaxLength(100) firstName?: string;
  @IsOptional() @Transform(trim) @IsString() @MaxLength(100) lastName?: string;
  @IsOptional() @Transform(trim) @IsString() @MaxLength(50) empId?: string;
  @IsOptional() @Transform(trim) @IsString() @MaxLength(100) jobTitle?: string;
  @IsOptional() @Transform(trim) @IsString() @MaxLength(150) company?: string;
}
