import { Injectable } from '@nestjs/common';

/** เข้าสู่ระบบ / ออกจากระบบ / สลับบัญชี */
@Injectable()
export class AuthService {
  /** ตรวจ username/password และบัญชีไม่ถูกระงับ แล้วออก token */
  async login(username: string, password: string) {
    // TODO
  }

  /** ออกจากระบบ (ยกเลิก token/session) */
  async logout(accountId: string) {
    // TODO
  }

  /** ตรวจ token แล้วคืนบัญชีที่ล็อกอิน */
  async validateToken(token: string) {
    // TODO
  }

  /** ข้อมูลบัญชีที่ล็อกอินอยู่ */
  async me(accountId: string) {
    // TODO
  }
}
