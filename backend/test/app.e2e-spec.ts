import { ValidationPipe, type INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.ts';
import { HttpExceptionFilter } from './../src/common/filters/http-exception.filter.ts';

/** ทดสอบผ่าน HTTP กับฐานข้อมูลจริง — ต้องมีบัญชีทดสอบ (SEED_DEMO_USERS=true npm run prisma:seed -w backend) */
describe('BMS API (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api/v1');
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, transform: true }),
    );
    app.useGlobalFilters(new HttpExceptionFilter());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('health ไม่ต้องล็อกอิน', () =>
    request(app.getHttpServer()).get('/api/v1/health').expect(200));

  it('ยังไม่ล็อกอิน = 401', () =>
    request(app.getHttpServer()).get('/api/v1/equipment').expect(401));

  it('ล็อกอินแล้วได้ cookie HttpOnly และอ่านอุปกรณ์ได้', async () => {
    const res = await request(app.getHttpServer())
      .post('/api/v1/auth/login')
      .send({ username: 'user1', password: 'user1234' })
      .expect(200);
    const cookie = res.headers['set-cookie'] as unknown as string[];
    expect(cookie[0]).toMatch(/HttpOnly/);
    expect(cookie[0]).toMatch(/SameSite=Strict/);
    expect(res.body.passwordHash).toBeUndefined();
    const list = await request(app.getHttpServer())
      .get('/api/v1/equipment')
      .set('Cookie', cookie)
      .expect(200);
    expect(list.body).toHaveLength(17);
    // Viewer แก้อุปกรณ์ไม่ได้
    await request(app.getHttpServer())
      .patch('/api/v1/equipment/ups-1')
      .set('Cookie', cookie)
      .send({ model: 'x' })
      .expect(403);
  });

  it('รหัสผ่านผิด = 401', () =>
    request(app.getHttpServer())
      .post('/api/v1/auth/login')
      .send({ username: 'user2', password: 'wrong' })
      .expect(401));
});
