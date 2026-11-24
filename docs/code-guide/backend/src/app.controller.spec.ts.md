# `backend/src/app.controller.spec.ts`

> [หน้ารวม](../../README.md) · [โฟลเดอร์ `backend/src/`](README.md) · ไฟล์จริง: [`backend/src/app.controller.spec.ts`](../../../../backend/src/app.controller.spec.ts)

## ไฟล์นี้ทำอะไร

เทสต์อัตโนมัติของ AppController (จากแม่แบบ) — ตรวจว่าหน้าแรกตอบ "Hello World!" (รันด้วย npm test)

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/app.controller.ts`](app.controller.ts.md)
- [`backend/src/app.service.ts`](app.service.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Test, TestingModule } from '@nestjs/testing';
```

ดึงเครื่องมือสร้างโมดูลจำลองสำหรับเทสต์

**บรรทัด 2–3**

```ts
import { AppController } from './app.controller.ts';
import { AppService } from './app.service.ts';
```

ดึง controller และ service ที่จะทดสอบ

**บรรทัด 5**

```ts
describe('AppController', () => {
```

describe = กลุ่มเทสต์ชื่อ AppController

**บรรทัด 6**

```ts
  let appController: AppController;
```

ที่เก็บ controller ที่จะทดสอบ

**บรรทัด 8**

```ts
  beforeEach(async () => {
```

beforeEach = ทำก่อนทุกเทสต์

**บรรทัด 9–12**

```ts
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();
```

สร้างโมดูลจำลองที่มี controller และ service นี้ แล้วประกอบให้พร้อม

**บรรทัด 14**

```ts
    appController = app.get<AppController>(AppController);
```

หยิบ controller ออกมา

**บรรทัด 15**

```ts
  });
```

ปิด beforeEach

**บรรทัด 17**

```ts
  describe('root', () => {
```

กลุ่มย่อย root

**บรรทัด 18**

```ts
    it('should return "Hello World!"', () => {
```

it = เทสต์ 1 ข้อ: ควรคืน "Hello World!"

**บรรทัด 19**

```ts
      expect(appController.getHello()).toBe('Hello World!');
```

expect ... toBe = ตรวจว่าผลที่ได้ตรงกับที่คาด

**บรรทัด 20–22**

```ts
    });
  });
});
```

ปิดเทสต์ ปิดกลุ่มย่อย ปิดกลุ่ม
