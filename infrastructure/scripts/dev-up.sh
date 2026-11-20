#!/usr/bin/env bash
# เปิด PostgreSQL + Redis + Keycloak สำหรับ dev
set -euo pipefail
cd "$(dirname "$0")/../docker"
docker compose --env-file .env up -d
