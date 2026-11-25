import { Transform } from 'class-transformer';
import {
  IsIn,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';
import { Role } from '../../../common/enums/role.enum.ts';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;
export const USERNAME_RE = /^[A-Za-z0-9_.-]{3,50}$/;

/** เพิ่มบัญชีใหม่ (ความยาวรหัสผ่านตรวจใน service ตาม PASSWORD_MIN_LENGTH) */
export class CreateUserDto {
  @Transform(trim)
  @Matches(USERNAME_RE, {
    message: 'Username ต้องยาว 3–50 ตัวอักษร (a-z, 0-9, _ . -)',
  })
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
