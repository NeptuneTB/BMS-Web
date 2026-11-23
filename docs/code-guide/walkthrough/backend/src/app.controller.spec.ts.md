# `backend/src/app.controller.spec.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/app.controller.spec.ts`](../../../../../backend/src/app.controller.spec.ts) · [กลับหน้ารวม](../../README.md)

## ภาพรวม

เทสต์อัตโนมัติของ AppController (จากแม่แบบ) — ตรวจว่าหน้าแรกตอบ "Hello World!" (รันด้วย npm test)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (11 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 12**

```ts
import { Test, TestingModule } from '@nestjs/testing';
```

ดึงเครื่องมือสร้างโมดูลจำลองสำหรับเทสต์

**บรรทัด 13–14**

```ts
import { AppController } from './app.controller.ts';
import { AppService } from './app.service.ts';
```

ดึง controller และ service ที่จะทดสอบ

**บรรทัด 16**

```ts
describe('AppController', () => {
```

describe = กลุ่มเทสต์ชื่อ AppController

**บรรทัด 17**

```ts
  let appController: AppController;
```

ที่เก็บ controller ที่จะทดสอบ

**บรรทัด 19**

```ts
  beforeEach(async () => {
```

beforeEach = ทำก่อนทุกเทสต์

**บรรทัด 20–23**

```ts
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();
```

สร้างโมดูลจำลองที่มี controller และ service นี้ แล้วประกอบให้พร้อม

**บรรทัด 25**

```ts
    appController = app.get<AppController>(AppController);
```

หยิบ controller ออกมา

**บรรทัด 26**

```ts
  });
```

ปิด beforeEach

**บรรทัด 28**

```ts
  describe('root', () => {
```

กลุ่มย่อย root

**บรรทัด 29**

```ts
    it('should return "Hello World!"', () => {
```

it = เทสต์ 1 ข้อ: ควรคืน "Hello World!"

**บรรทัด 30**

```ts
      expect(appController.getHello()).toBe('Hello World!');
```

expect ... toBe = ตรวจว่าผลที่ได้ตรงกับที่คาด

**บรรทัด 31–33**

```ts
    });
  });
});
```

ปิดเทสต์ ปิดกลุ่มย่อย ปิดกลุ่ม
