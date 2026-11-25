import { NestFactory } from '@nestjs/core';
import { WorkerModule } from './worker/worker.module.ts';

/** Entry point ของ Background Worker (รันแยก process จาก API) */
async function bootstrap() {
  const app = await NestFactory.createApplicationContext(WorkerModule);
  app.enableShutdownHooks();
  await app.init();
}
await bootstrap();
