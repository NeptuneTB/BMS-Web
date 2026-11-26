# `backend/package.json`

[หน้ารวม](../README.md) · [โฟลเดอร์ `backend/`](README.md) · ไฟล์จริง: [`backend/package.json`](../../../backend/package.json) · 74 บรรทัด

## ไฟล์นี้ทำอะไร

รายชื่อไลบรารีของ backend และคำสั่ง เช่น start:dev (API), start:worker:dev (Worker), prisma:migrate / deploy / seed, test, openapi:export

## ส่วนประกอบในไฟล์

| ส่วน | บรรทัด | คำอธิบาย |
|---|---|---|
| คำสั่ง npm run: `prebuild` | [10](../../../backend/package.json#L10) | `prisma generate` |
| คำสั่ง npm run: `build` | [11](../../../backend/package.json#L11) | `nest build` |
| คำสั่ง npm run: `deploy` | [12](../../../backend/package.json#L12) | `nest deploy` |
| คำสั่ง npm run: `format` | [13](../../../backend/package.json#L13) | `prettier --write "src/**/*.ts" "test/**/*.ts"` |
| คำสั่ง npm run: `start` | [14](../../../backend/package.json#L14) | `nest start --env-file .env` |
| คำสั่ง npm run: `start:dev` | [15](../../../backend/package.json#L15) | `nest start --watch --env-file .env` |
| คำสั่ง npm run: `start:debug` | [16](../../../backend/package.json#L16) | `nest start --debug --watch --env-file .env` |
| คำสั่ง npm run: `start:prod` | [17](../../../backend/package.json#L17) | `node dist/main` |
| คำสั่ง npm run: `start:worker` | [18](../../../backend/package.json#L18) | `nest start --entryFile worker --env-file .env` |
| คำสั่ง npm run: `start:worker:dev` | [19](../../../backend/package.json#L19) | `nest start --watch --entryFile worker --env-file .env` |
| คำสั่ง npm run: `start:worker:prod` | [20](../../../backend/package.json#L20) | `node dist/worker` |
| คำสั่ง npm run: `prisma:generate` | [21](../../../backend/package.json#L21) | `prisma generate` |
| คำสั่ง npm run: `prisma:migrate` | [22](../../../backend/package.json#L22) | `prisma migrate dev` |
| คำสั่ง npm run: `prisma:deploy` | [23](../../../backend/package.json#L23) | `prisma migrate deploy` |
| คำสั่ง npm run: `prisma:seed` | [24](../../../backend/package.json#L24) | `node --experimental-strip-types prisma/seed.ts` |
| คำสั่ง npm run: `lint` | [25](../../../backend/package.json#L25) | `oxlint --type-aware src/ test/` |
| คำสั่ง npm run: `test` | [26](../../../backend/package.json#L26) | `vitest run` |
| คำสั่ง npm run: `test:watch` | [27](../../../backend/package.json#L27) | `vitest` |
| คำสั่ง npm run: `test:cov` | [28](../../../backend/package.json#L28) | `vitest run --coverage` |
| คำสั่ง npm run: `test:debug` | [29](../../../backend/package.json#L29) | `vitest --inspect-brk --no-file-parallelism` |
| คำสั่ง npm run: `test:e2e` | [30](../../../backend/package.json#L30) | `vitest run --config ./vitest.config.e2e.ts` |
| คำสั่ง npm run: `openapi:export` | [31](../../../backend/package.json#L31) | `nest build && node --env-file-if-exists=.env dist/openapi.js` |
