# `backend/test/app.e2e-spec.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/test/app.e2e-spec.ts`](../../../../../backend/test/app.e2e-spec.ts) · [กลับหน้ารวม](../../README.md)

## ภาพรวม

เทสต์ครบวงจร (e2e) ตัวอย่าง: เปิดแอปทั้งตัวจริง แล้วยิงคำขอ GET / ดูว่าได้ "Hello World!" (รันด้วย npm run test:e2e)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
import { Test, TestingModule } from '@nestjs/testing';
```

ดึงเครื่องมือสร้างโมดูลสำหรับเทสต์

**บรรทัด 12**

```ts
import { INestApplication } from '@nestjs/common';
```

ดึงชนิดของแอป NestJS

**บรรทัด 13**

```ts
import request from 'supertest';
```

ดึง supertest — เครื่องมือยิงคำขอ HTTP ในเทสต์

**บรรทัด 14**

```ts
import { App } from 'supertest/types.js';
```

ดึงชนิดข้อมูลของ supertest

**บรรทัด 15**

```ts
import { AppModule } from './../src/app.module.ts';
```

ดึงทะเบียนโมดูลทั้งหมด

**บรรทัด 17**

```ts
describe('AppController (e2e)', () => {
```

กลุ่มเทสต์

**บรรทัด 18**

```ts
  let app: INestApplication<App>;
```

ที่เก็บแอป

**บรรทัด 20–27**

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

**บรรทัด 29**

```ts
  it('/ (GET)', () => {
```

เทสต์: GET /

**บรรทัด 30–33**

```ts
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
```

ยิงคำขอ GET ไปที่ / แล้วตรวจว่าได้รหัส 200 (สำเร็จ) และข้อความ "Hello World!"

**บรรทัด 34**

```ts
  });
```

ปิดเทสต์

**บรรทัด 36–38**

```ts
  afterEach(async () => {
    await app.close();
  });
```

หลังทุกเทสต์: ปิดแอป

**บรรทัด 39**

```ts
});
```

ปิดกลุ่ม
