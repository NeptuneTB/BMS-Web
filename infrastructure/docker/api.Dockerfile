# NestJS API + Worker (image เดียวกัน — Worker รันด้วยคำสั่ง node dist/worker.js)
# build: docker build -f infrastructure/docker/api.Dockerfile -t bms-api .   (รันที่ root ของ repo)

# ---- 1) ติดตั้งแพ็กเกจทั้งหมด + build ----
FROM node:26-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json tsconfig.base.json ./
COPY scripts scripts
COPY backend/package.json backend/package.json
COPY frontend/package.json frontend/package.json
# แพ็กเกจกลาง @bms/shared — npm ci ที่ root build ให้เอง (postinstall)
COPY packages/shared packages/shared
RUN npm ci -w backend -w @bms/shared --include-workspace-root
COPY backend backend
# prisma generate ไม่ต่อ DB จริง แต่ prisma.config.ts ต้องมีค่า DATABASE_URL
RUN DATABASE_URL=postgresql://build@localhost/build npm run build -w backend

# ---- 2) runtime: เฉพาะแพ็กเกจที่ใช้ตอนรัน ----
FROM node:26-bookworm-slim AS runtime
ENV NODE_ENV=production
# Prisma CLI (migrate deploy) ต้องใช้ OpenSSL
RUN apt-get update && apt-get install -y --no-install-recommends openssl && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package.json package-lock.json ./
COPY scripts scripts
COPY backend/package.json backend/package.json
COPY frontend/package.json frontend/package.json
COPY packages/shared/package.json packages/shared/package.json
RUN npm ci -w backend --omit=dev && npm cache clean --force
COPY --from=build /app/packages/shared/dist packages/shared/dist
WORKDIR /app/backend
COPY --from=build /app/backend/dist ./dist
# ฟอนต์ไทยสำหรับรายงาน PDF (Sarabun — OFL)
COPY --from=build /app/backend/assets ./assets
# prisma/ + src/ ไว้รัน migration และ seed (npm run prisma:deploy / prisma:seed)
COPY --from=build /app/backend/prisma ./prisma
COPY --from=build /app/backend/prisma.config.ts ./prisma.config.ts
COPY --from=build /app/backend/src ./src
# ที่เก็บไฟล์แนบ: mount NAS (NFS) ที่ /data/files — FILE_STORAGE_ROOT=/data/files
RUN mkdir -p /data/files && chown node:node /data/files
USER node
EXPOSE 3000
CMD ["node", "dist/main.js"]
