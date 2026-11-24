import { Injectable } from '@nestjs/common';

/** Health check (API / DB / Redis / Storage) */
@Injectable()
export class HealthService {
  /** ตรวจทุกส่วน */
  async check() {
    // TODO
  }

  /** PostgreSQL */
  async checkDatabase() {
    // TODO
  }

  /** Redis */
  async checkRedis() {
    // TODO
  }

  /** File Storage */
  async checkStorage() {
    // TODO
  }
}
