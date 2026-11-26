import type { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule, type OpenAPIObject } from '@nestjs/swagger';
import { appConfig } from './app.config.ts';

/**
 * OpenAPI / Swagger — สร้างจาก controller + DTO อัตโนมัติ (Nest CLI plugin @nestjs/swagger ใน nest-cli.json อ่าน class-validator + คอมเมนต์ JSDoc)
 * หน้าเอกสาร: /{API_PREFIX}/docs, JSON: /{API_PREFIX}/docs-json
 * เปิดด้วย SWAGGER_ENABLED (ค่าเริ่มต้น: เปิดเฉพาะเครื่องพัฒนา — production ปิด เพราะเว็บเปิดสู่ Internet)
 */
export function buildOpenApi(app: INestApplication): OpenAPIObject {
  const config = new DocumentBuilder()
    .setTitle('BMS API')
    .setDescription(
      [
        'Building Maintenance System — API ของระบบบำรุงรักษาอาคาร',
        '',
        '- ทุก endpoint ต้องล็อกอิน (cookie `' +
          appConfig.sessionCookie +
          '` จาก `POST /auth/login`) ยกเว้นที่ระบุว่าสาธารณะ',
        '- สิทธิ์ตรวจตามรหัสสิทธิ์ของบทบาท (ตาราง role_permissions) — ไม่มีสิทธิ์ = 403',
        '- Error: `{ statusCode, code, message, details?, timestamp }` (message เป็นภาษาไทย)',
        '- สถานะ / บทบาทเป็นรหัสภาษาอังกฤษ หน้าเว็บแปลงเป็นภาษาไทย',
      ].join('\n'),
    )
    .setVersion('1.0')
    .addCookieAuth(appConfig.sessionCookie)
    .addSecurityRequirements('cookie')
    .build();
  return SwaggerModule.createDocument(app, config);
}

export function setupSwagger(app: INestApplication) {
  if (!appConfig.swaggerEnabled) return;
  SwaggerModule.setup(`${appConfig.apiPrefix}/docs`, app, () => buildOpenApi(app), {
    jsonDocumentUrl: `${appConfig.apiPrefix}/docs-json`,
    customSiteTitle: 'BMS API',
    swaggerOptions: { withCredentials: true, persistAuthorization: true },
  });
}
