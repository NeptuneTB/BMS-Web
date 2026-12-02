#!/usr/bin/env bash
set -Eeuo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
DOCKER_DIR="$(cd "$HERE/../../docker" && pwd)"
ENV_FILE="${ENV_FILE:-$DOCKER_DIR/.env}"
# shellcheck source=_env.sh
. "$HERE/_env.sh" && load_env "$ENV_FILE"
DB_USER="${POSTGRES_USER:-bms}"
DB_NAME="${POSTGRES_DB:-building_maintenance}"

compose() { docker compose -f "$DOCKER_DIR/docker-compose.yml" --env-file "$ENV_FILE" "$@"; }
app() { compose --profile app "$@"; }
psql_admin() { compose exec -T postgres psql -U "$DB_USER" -d postgres -v ON_ERROR_STOP=1 -qAt "$@"; }
log() { echo "[restore] $(date -u +%FT%TZ) $*"; }
# วิธีใช้คำสั่ง
usage() {
  cat <<'USAGE'
Restore the database from a backup.sh file

  restore.sh --verify <file.dump>                  test: restore into a temporary database, count rows, then drop it (the real database is untouched)
  restore.sh --yes <file.dump>                     restore over the real database: stop api / worker → restore → migrate → start again
  restore.sh --yes --target-db <name> <file.dump>  restore into a database with another name (the system keeps running)
USAGE
  exit 2
}

MODE="" TARGET="$DB_NAME" FILE=""
while [[ $# -gt 0 ]]; do
  case "$1" in
    --verify) MODE=verify ;;
    --yes) MODE=restore ;;
    --target-db) TARGET="${2:?}"; shift ;;
    -h | --help) usage ;;
    *) FILE="$1" ;;
  esac
  shift
done
[[ -n "$MODE" && -f "$FILE" ]] || usage
[[ "$TARGET" =~ ^[a-z_][a-z0-9_]*$ ]] || { echo "Invalid database name: $TARGET" >&2; exit 2; }

if [[ -f "$FILE.sha256" ]]; then
  (cd "$(dirname "$FILE")" && sha256sum --check --quiet "$(basename "$FILE").sha256")
  log "Checksum OK"
fi

# สร้างฐานข้อมูลเปล่าแล้ว restore (--exit-on-error: พังกลางทาง = หยุด ไม่ได้ข้อมูลครึ่ง ๆ)
restore_into() {
  local db="$1"
  psql_admin -c "SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname = '$db' AND pid <> pg_backend_pid();" >/dev/null
  psql_admin -c "SET client_min_messages TO warning" -c "DROP DATABASE IF EXISTS \"$db\";"
  psql_admin -c "CREATE DATABASE \"$db\" OWNER \"$DB_USER\";"
  compose exec -T postgres pg_restore -U "$DB_USER" -d "$db" --no-owner --exit-on-error <"$FILE"
}

# จำนวนแถวของตารางหลัก
summary() {
  compose exec -T postgres psql -U "$DB_USER" -d "$1" -qAt -F ' ' -c "
    SELECT 'migrations', count(*) FROM _prisma_migrations
    UNION ALL SELECT 'users', count(*) FROM users
    UNION ALL SELECT 'equipment', count(*) FROM equipment
    UNION ALL SELECT 'maintenance_requests', count(*) FROM maintenance_requests
    UNION ALL SELECT 'work_orders', count(*) FROM work_orders
    UNION ALL SELECT 'attachments', count(*) FROM attachments;"
}

if [[ "$MODE" == verify ]]; then
  CHECK_DB="bms_restore_check"
  log "Test restore $FILE → $CHECK_DB (temporary database)"
  trap 'psql_admin -c "DROP DATABASE IF EXISTS \"$CHECK_DB\";" >/dev/null 2>&1 || true' EXIT
  restore_into "$CHECK_DB"
  summary "$CHECK_DB" | sed 's/^/[restore]   /'
  [[ "$(summary "$CHECK_DB" | awk '$1=="equipment"{print $2}')" -gt 0 ]] || { echo "[restore] FAILED no equipment data found" >&2; exit 1; }
  log "Test passed — $CHECK_DB dropped"
  exit 0
fi

if [[ "$TARGET" == "$DB_NAME" ]]; then
  log "Restoring over the real database $DB_NAME from $FILE"
  log "Stopping api / worker (users cannot use the system meanwhile)"
  app stop api worker || true
  restore_into "$DB_NAME"
  log "Updating schema to match the current code (prisma migrate deploy)"
  app run --rm api npm run prisma:deploy
  app start api worker
  log "api / worker started"
else
  log "Restoring into new database $TARGET (the system keeps running)"
  restore_into "$TARGET"
fi
summary "$TARGET" | sed 's/^/[restore]   /'
log "Done"
