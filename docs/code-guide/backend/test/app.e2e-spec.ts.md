# `backend/test/app.e2e-spec.ts`

> [หน้ารวม](../../README.md) · [โฟลเดอร์ `backend/test/`](README.md) · ไฟล์จริง: [`backend/test/app.e2e-spec.ts`](../../../../backend/test/app.e2e-spec.ts)

## ไฟล์นี้ทำอะไร

เทสต์ครบวงจร (e2e) ตัวอย่าง: เปิดแอปทั้งตัวจริง แล้วยิงคำขอ GET / ดูว่าได้ "Hello World!" (รันด้วย npm run test:e2e)

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/app.module.ts`](../src/app.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Test, TestingModule } from '@nestjs/testing';
```

ดึงเครื่องมือสร้างโมดูลสำหรับเทสต์

**บรรทัด 2**

```ts
import { INestApplication } from '@nestjs/common';
```

ดึงชนิดของแอป NestJS

**บรรทัด 3**

```ts
import request from 'supertest';
```

ดึง supertest — เครื่องมือยิงคำขอ HTTP ในเทสต์

**บรรทัด 4**

```ts
import { App } from 'supertest/types.js';
```

ดึงชนิดข้อมูลของ supertest

**บรรทัด 5**

```ts
import { AppModule } from './../src/app.module.ts';
```

ดึงทะเบียนโมดูลทั้งหมด

**บรรทัด 7**

```ts
describe('AppController (e2e)', () => {
```

กลุ่มเทสต์

**บรรทัด 8**

```ts
  let app: INestApplication<App>;
```

ที่เก็บแอป

**บรรทัด 10–17**

```ts
  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });
```

ก่อนทุกเทสต์: สร้างแอปจากทะเบียนทั้งหมดแล้วเริ่มทำงาน

**บรรทัด 19**

```ts
  it('/ (GET)', () => {
```

เทสต์: GET /

**บรรทัด 20–23**

```ts
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
```

ยิงคำขอ GET ไปที่ / แล้วตรวจว่าได้รหัส 200 (สำเร็จ) และข้อความ "Hello World!"

**บรรทัด 24**

```ts
  });
```

ปิดเทสต์

**บรรทัด 26–28**

```ts
  afterEach(async () => {
    await app.close();
  });
```

หลังทุกเทสต์: ปิดแอป

**บรรทัด 29**

```ts
});
```

ปิดกลุ่ม
