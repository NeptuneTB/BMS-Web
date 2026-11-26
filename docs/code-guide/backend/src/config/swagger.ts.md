# `backend/src/config/swagger.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `backend/src/config/`](README.md) · ไฟล์จริง: [`backend/src/config/swagger.ts`](../../../../../backend/src/config/swagger.ts) · 40 บรรทัด

## ไฟล์นี้ทำอะไร

สร้างหน้าเอกสาร API (Swagger) ที่ /api/v1/docs จาก controller และ DTO อัตโนมัติ — เปิดเฉพาะเมื่อ SWAGGER_ENABLED=true

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/config/app.config.ts`](app.config.ts.md) — `appConfig`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`, `@nestjs/swagger`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/main.ts`](../main.ts.md)
- [`backend/src/openapi.ts`](../openapi.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `buildOpenApi`

ฟังก์ชัน · export · [บรรทัด 10](../../../../../backend/src/config/swagger.ts#L10)

```ts
export function buildOpenApi(app: INestApplication): OpenAPIObject
```

OpenAPI / Swagger — สร้างจาก controller + DTO อัตโนมัติ (Nest CLI plugin @nestjs/swagger ใน nest-cli.json อ่าน class-validator + คอมเมนต์ JSDoc)
หน้าเอกสาร: /{API_PREFIX}/docs, JSON: /{API_PREFIX}/docs-json
เปิดด้วย SWAGGER_ENABLED (ค่าเริ่มต้น: เปิดเฉพาะเครื่องพัฒนา — production ปิด เพราะเว็บเปิดสู่ Internet)

### `setupSwagger`

ฟังก์ชัน · export · [บรรทัด 32](../../../../../backend/src/config/swagger.ts#L32)

```ts
export function setupSwagger(app: INestApplication)
```
