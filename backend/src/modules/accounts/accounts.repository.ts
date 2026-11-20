import { Injectable } from '@nestjs/common';

/** อ่าน/เขียน บัญชีผู้ใช้ ผ่าน Prisma */
@Injectable()
export class AccountsRepository {
  /** ค้นรายการ */
  async findMany(filter: unknown) {
    // TODO
  }

  /** ค้นจาก id */
  async findById(id: string) {
    // TODO
  }

  /** สร้าง */
  async create(data: unknown) {
    // TODO
  }

  /** แก้ไข */
  async update(id: string, data: unknown) {
    // TODO
  }

  /** ลบ */
  async delete(id: string) {
    // TODO
  }
}
