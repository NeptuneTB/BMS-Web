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
cp infrastructure/docker/.env.example infrastructure/docker/.env   # ใส่รหัสผ่าน
./infrastructure/scripts/dev-up.sh                                   # PostgreSQL + Redis + Keycloak
cd backend && cp .env.example .env && npm run start:dev               # API  :3000
cd backend && npm run start:worker                                   # Worker
cd frontend && cp .env.example .env && npm run dev                   # Web  :5173
```

สถาปัตยกรรมฉบับเต็ม: `docs/architecture/building-maintenance-system-architecture.md`
