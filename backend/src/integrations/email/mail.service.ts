import { Injectable } from '@nestjs/common';

/** ส่ง Email ผ่าน SMTP */
@Injectable()
export class MailService {
  /** ส่งอีเมล */
  async send(to: string | string[], subject: string, html: string) {
    // TODO
  }

  /** ส่งอีเมลจาก template */
  async sendTemplate(to: string | string[], templateKey: string, data: Record<string, unknown>) {
    // TODO
  }

  /** ตรวจการเชื่อมต่อ SMTP */
  async verifyConnection() {
    // TODO
  }
}
