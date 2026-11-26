# `package.json`

[หน้ารวม](README.md) · [โฟลเดอร์ `/`](README.md) · ไฟล์จริง: [`package.json`](../../package.json) · 33 บรรทัด

## ไฟล์นี้ทำอะไร

ไฟล์หลักของ monorepo: รวม 3 แพ็กเกจ (packages/shared, frontend, backend) และคำสั่งลัด เช่น npm run dev:web / dev:api / dev:worker

## ส่วนประกอบในไฟล์

| ส่วน | บรรทัด | คำอธิบาย |
|---|---|---|
| คำสั่ง npm run: `dev:web` | [11](../../package.json#L11) | `npm run build:shared && npm run dev -w frontend` |
| คำสั่ง npm run: `dev:api` | [12](../../package.json#L12) | `npm run build:shared && npm run start:dev -w backend` |
| คำสั่ง npm run: `dev:worker` | [13](../../package.json#L13) | `npm run build:shared && npm run start:worker:dev -w backend` |
| คำสั่ง npm run: `build` | [14](../../package.json#L14) | `npm run build --workspaces` |
| คำสั่ง npm run: `lint` | [15](../../package.json#L15) | `npm run lint --workspaces` |
| คำสั่ง npm run: `test` | [16](../../package.json#L16) | `npm test -w backend` |
| คำสั่ง npm run: `format` | [17](../../package.json#L17) | `prettier --write "frontend/src/**/*.{ts,tsx}" "backend/{src,test}/**/*.ts"` |
| คำสั่ง npm run: `build:shared` | [18](../../package.json#L18) | `npm run build -w @bms/shared` |
| คำสั่ง npm run: `postinstall` | [19](../../package.json#L19) | `node scripts/build-shared.mjs` |
| คำสั่ง npm run: `dev:shared` | [20](../../package.json#L20) | `npm run dev -w @bms/shared` |
| คำสั่ง npm run: `docs:guide` | [21](../../package.json#L21) | `node scripts/code-guide/generate.mjs` |
