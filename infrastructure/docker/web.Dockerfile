# หน้าเว็บ (React build) + Nginx reverse proxy — จุดเดียวที่เปิดออก Internet (ADR-0004)
# build: docker build -f infrastructure/docker/web.Dockerfile -t bms-web .

# ---- 1) build หน้าเว็บ (ต่อ backend จริง ไม่ใช้ข้อมูลจำลอง) ----
FROM node:26-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json tsconfig.base.json ./
COPY scripts scripts
COPY backend/package.json backend/package.json
COPY frontend/package.json frontend/package.json
COPY packages/shared packages/shared
RUN npm ci -w frontend -w @bms/shared --include-workspace-root
COPY frontend frontend
ENV VITE_USE_MOCK=false VITE_API_URL=/api/v1
RUN npm run build -w frontend

# ---- 2) Nginx ----
FROM nginx:1.27-alpine
COPY infrastructure/nginx/nginx.conf /etc/nginx/nginx.conf
RUN rm -f /etc/nginx/conf.d/default.conf
COPY infrastructure/nginx/conf.d/ /etc/nginx/conf.d/
# templates/*.template → /etc/nginx/conf.d/ ตอน container เริ่ม (แทนค่า ${SERVER_NAME})
COPY infrastructure/nginx/templates/ /etc/nginx/templates/
COPY --from=build /app/frontend/dist /usr/share/nginx/html
EXPOSE 80
