#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../.."
ENV_FILE="${1:-infrastructure/docker/.env}"
C=(docker compose -f infrastructure/docker/docker-compose.yml --env-file "$ENV_FILE" --profile app)

read -rp "Super Admin username: " SEED_ADMIN_USERNAME
read -rsp "Password (at least 12 characters): " SEED_ADMIN_PASSWORD && echo
read -rsp "Confirm password: " CONFIRM && echo
[[ "$SEED_ADMIN_PASSWORD" == "$CONFIRM" ]] || { echo "Passwords do not match" >&2; exit 1; }
(( ${#SEED_ADMIN_PASSWORD} >= 12 )) || { echo "Password must be at least 12 characters" >&2; exit 1; }
export SEED_ADMIN_USERNAME SEED_ADMIN_PASSWORD
"${C[@]}" run --rm -e SEED_ADMIN_USERNAME -e SEED_ADMIN_PASSWORD api npm run prisma:seed
