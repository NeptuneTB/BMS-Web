#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../.."
ENV_FILE="${1:-infrastructure/docker/.env}"
C=(docker compose -f infrastructure/docker/docker-compose.yml --env-file "$ENV_FILE" --profile app)

read -rp "Username ของ Super Admin: " SEED_ADMIN_USERNAME
read -rsp "รหัสผ่าน (อย่างน้อย 12 ตัวอักษร): " SEED_ADMIN_PASSWORD && echo
read -rsp "ยืนยันรหัสผ่าน: " CONFIRM && echo
[[ "$SEED_ADMIN_PASSWORD" == "$CONFIRM" ]] || { echo "รหัสผ่านสองช่องไม่ตรงกัน" >&2; exit 1; }
(( ${#SEED_ADMIN_PASSWORD} >= 12 )) || { echo "รหัสผ่านต้องยาวอย่างน้อย 12 ตัวอักษร" >&2; exit 1; }
export SEED_ADMIN_USERNAME SEED_ADMIN_PASSWORD
"${C[@]}" run --rm -e SEED_ADMIN_USERNAME -e SEED_ADMIN_PASSWORD api npm run prisma:seed
