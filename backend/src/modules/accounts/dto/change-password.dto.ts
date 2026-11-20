/** เปลี่ยนรหัสผ่านของตัวเอง (My Account) */
export class ChangePasswordDto {
  oldPassword: string;
  newPassword: string;
}

/** Admin รีเซ็ตรหัสผ่านให้บัญชีอื่น */
export class ResetPasswordDto {
  newPassword: string;
}
