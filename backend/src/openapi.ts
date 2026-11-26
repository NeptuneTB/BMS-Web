import { writeFileSync } from 'node:fs';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.ts';
import { appConfig } from './config/app.config.ts';
import { buildOpenApi } from './config/swagger.ts';

const out = process.argv[2] ?? 'openapi.json';
const app = await NestFactory.create(AppModule, { preview: true, logger: false });
app.setGlobalPrefix(appConfig.apiPrefix);
const doc = buildOpenApi(app);
writeFileSync(out, JSON.stringify(doc, null, 2) + '\n');
console.log(`OpenAPI: ${Object.keys(doc.paths).length} paths -> ${out}`);
await app.close();
