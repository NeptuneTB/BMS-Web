# Building Maintenance System (BMS)

| โฟลเดอร์ | หน้าที่ |
|---|---|
| `frontend/` | React + TypeScript + Vite |
| `backend/` | NestJS API (`src/main.ts`) + Background Worker (`src/worker.ts`) |
| `backend/prisma/` | Prisma schema / migrations (PostgreSQL) |
| `infrastructure/` | Docker Compose, Nginx, Keycloak, Monitoring, Backup scripts |
| `docs/` | Architecture, ADR, Requirements, Runbooks |

## เริ่มต้น (dev)

```bash
npm install                                                          # npm workspaces: ติดตั้งที่ root ครั้งเดียว
cp infrastructure/docker/.env.example infrastructure/docker/.env   # ใส่รหัสผ่าน
./infrastructure/scripts/dev-up.sh                                   # PostgreSQL + Redis + Keycloak
cp backend/.env.example backend/.env && npm run dev:api              # API  :3000
npm run dev:worker                                                   # Worker
cp frontend/.env.example frontend/.env && npm run dev:web            # Web  :5173
```

สถาปัตยกรรมฉบับเต็ม: `docs/architecture/building-maintenance-system-architecture.md`
