import { IsString, MaxLength } from 'class-validator';

/** เปลี่ยนรหัสผ่านของตัวเอง (My Account) */
export class ChangePasswordDto {
  @IsString() oldPassword: string;
  @IsString()
  @MaxLength(128, { message: 'รหัสผ่านยาวเกินไป' })
  newPassword: string;
}

/** Admin รีเซ็ตรหัสผ่านให้บัญชีอื่น */
export class ResetPasswordDto {
  @IsString()
  @MaxLength(128, { message: 'รหัสผ่านยาวเกินไป' })
  newPassword: string;
}
