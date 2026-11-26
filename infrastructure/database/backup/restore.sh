#!/usr/bin/env bash
# Restore ฐานข้อมูลจากไฟล์ backup.sh (README หัวข้อ Backup / Restore)
#
#   restore.sh --verify <ไฟล์.dump>        ทดสอบ: restore ลงฐานข้อมูลชั่วคราว นับแถว แล้วลบทิ้ง — ไม่แตะฐานข้อมูลจริง (ทำทุกเดือน)
#   restore.sh --yes <ไฟล์.dump>           restore ทับฐานข้อมูลจริง: หยุด api / worker → ลบแล้วสร้างฐานข้อมูลใหม่ → restore → migrate → เปิดกลับ
#   restore.sh --yes --target-db <ชื่อ> <ไฟล์.dump>   restore ลงฐานข้อมูลชื่ออื่น (ไม่หยุดระบบ) เช่น ดึงข้อมูลบางส่วนกลับมา
#
# ไฟล์แนบบน NAS restore แยก (rsync จาก snapshot) — ดู README หัวข้อ Backup / Restore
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
usage() { sed -n '2,8p' "$0" | sed 's/^# \{0,1\}//'; exit 2; }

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
[[ "$TARGET" =~ ^[a-z_][a-z0-9_]*$ ]] || { echo "ชื่อฐานข้อมูลไม่ถูกต้อง: $TARGET" >&2; exit 2; }

# ตรวจ checksum (ถ้ามีไฟล์ .sha256 คู่กัน)
if [[ -f "$FILE.sha256" ]]; then
  (cd "$(dirname "$FILE")" && sha256sum --check --quiet "$(basename "$FILE").sha256")
  log "checksum ถูกต้อง"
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
  log "ทดสอบ restore $FILE → $CHECK_DB (ฐานข้อมูลชั่วคราว)"
  trap 'psql_admin -c "DROP DATABASE IF EXISTS \"$CHECK_DB\";" >/dev/null 2>&1 || true' EXIT
  restore_into "$CHECK_DB"
  summary "$CHECK_DB" | sed 's/^/[restore]   /'
  [[ "$(summary "$CHECK_DB" | awk '$1=="equipment"{print $2}')" -gt 0 ]] || { echo "[restore] FAILED ไม่มีข้อมูลอุปกรณ์" >&2; exit 1; }
  log "ทดสอบผ่าน — ลบ $CHECK_DB แล้ว"
  exit 0
fi

if [[ "$TARGET" == "$DB_NAME" ]]; then
  log "restore ทับฐานข้อมูลจริง $DB_NAME จาก $FILE"
  log "หยุด api / worker (ผู้ใช้จะเข้าระบบไม่ได้ระหว่างนี้)"
  app stop api worker || true
  restore_into "$DB_NAME"
  log "อัปเดต schema ให้ตรงกับโค้ดปัจจุบัน (prisma migrate deploy)"
  app run --rm api npm run prisma:deploy
  app start api worker
  log "เปิด api / worker แล้ว"
else
  log "restore ลงฐานข้อมูลใหม่ $TARGET (ระบบยังทำงานต่อ)"
  restore_into "$TARGET"
fi
summary "$TARGET" | sed 's/^/[restore]   /'
log "เสร็จ"
