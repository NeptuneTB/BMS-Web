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

Attachments (optional): add  --files <snapshot dir>  (e.g. <FILES_BACKUP_DIR>/latest or <FILES_BACKUP_DIR>/<STAMP>)
  --verify  also checks that every attachment in the database exists in the snapshot (nothing is copied)
  --yes     also copies the snapshot back into NAS_PATH after the database is restored (existing files are kept, never deleted)
  Use a snapshot taken at the same time as the .dump — the database only knows file names, so a mismatch means missing files
USAGE
  exit 2
}

MODE="" TARGET="$DB_NAME" FILE="" FILES=""
while [[ $# -gt 0 ]]; do
  case "$1" in
    --verify) MODE=verify ;;
    --yes) MODE=restore ;;
    --target-db) TARGET="${2:?}"; shift ;;
    --files) FILES="${2:?}"; shift ;;
    -h | --help) usage ;;
    *) FILE="$1" ;;
  esac
  shift
done
[[ -n "$MODE" && -f "$FILE" ]] || usage
if [[ -n "$FILES" ]]; then
  [[ -d "$FILES" ]] || { echo "Attachment snapshot folder not found: $FILES" >&2; exit 2; }
  FILES="$(realpath "$FILES")"
fi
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

# ตรวจว่าไฟล์แนบทุกแถวในฐานข้อมูล (storage_key) มีอยู่ใน snapshot — ไม่ครบ = exit 1
check_files() {
  local db="$1" dir="$2" alt="${3:-}" total=0 missing=0 key
  while IFS= read -r key; do
    [[ -n "$key" ]] || continue
    total=$((total + 1))
    if [[ ! -f "$dir/$key" && ( -z "$alt" || ! -f "$alt/$key" ) ]]; then
      missing=$((missing + 1))
      echo "[restore]   MISSING $key" >&2
    fi
  done < <(compose exec -T postgres psql -U "$DB_USER" -d "$db" -qAt -c "SELECT storage_key FROM attachments ORDER BY created_at;")
  log "Attachments: $((total - missing)) of $total found in $dir${alt:+ (or $alt)}"
  (( missing == 0 )) || { echo "[restore] FAILED $missing attachment file(s) missing from the snapshot" >&2; return 1; }
}

# คัดลอก snapshot กลับ NAS_PATH (ไม่ลบไฟล์ที่มีอยู่ — ไฟล์เกินไม่เสียหาย แต่ไฟล์หายเสียหาย)
restore_files() {
  local dest="${NAS_PATH:?NAS_PATH must be set (the attachments folder)}"
  mkdir -p "$dest"
  log "Copying attachments $FILES → $dest"
  rsync -a "$FILES/" "$dest/"
}

if [[ "$MODE" == verify ]]; then
  CHECK_DB="bms_restore_check"
  log "Test restore $FILE → $CHECK_DB (temporary database)"
  trap 'psql_admin -c "DROP DATABASE IF EXISTS \"$CHECK_DB\";" >/dev/null 2>&1 || true' EXIT
  restore_into "$CHECK_DB"
  summary "$CHECK_DB" | sed 's/^/[restore]   /'
  [[ "$(summary "$CHECK_DB" | awk '$1=="equipment"{print $2}')" -gt 0 ]] || { echo "[restore] FAILED no equipment data found" >&2; exit 1; }
  [[ -z "$FILES" ]] || check_files "$CHECK_DB" "$FILES"
  log "Test passed — $CHECK_DB dropped"
  exit 0
fi

if [[ "$TARGET" == "$DB_NAME" ]]; then
  # ตรวจก่อนแตะของจริง: dump ต้อง restore ได้ และไฟล์แนบทุกแถวต้องมีใน snapshot (หรืออยู่ใน NAS_PATH แล้ว)
  # — พลาดตรงนี้ = หยุดก่อนลบฐานข้อมูลจริง
  PRE_DB="bms_restore_precheck"
  trap 'psql_admin -c "DROP DATABASE IF EXISTS \"$PRE_DB\";" >/dev/null 2>&1 || true' EXIT
  log "Pre-check: test-restoring the dump into $PRE_DB before touching $DB_NAME"
  restore_into "$PRE_DB"
  if [[ -n "$FILES" ]]; then
    check_files "$PRE_DB" "$FILES" "${NAS_PATH:-}" || { echo "[restore] Aborted — the real database was NOT touched" >&2; exit 1; }
  fi
  psql_admin -c "DROP DATABASE IF EXISTS \"$PRE_DB\";" >/dev/null
  log "Pre-check passed"
  log "Restoring over the real database $DB_NAME from $FILE"
  log "Stopping api / worker (users cannot use the system meanwhile)"
  app stop api worker || true
  restore_into "$DB_NAME"
  log "Updating schema to match the current code (prisma migrate deploy)"
  app run --rm api npm run prisma:deploy
  [[ -z "$FILES" ]] || restore_files
  app start api worker
  log "api / worker started"
else
  log "Restoring into new database $TARGET (the system keeps running)"
  restore_into "$TARGET"
fi
summary "$TARGET" | sed 's/^/[restore]   /'
if [[ -n "$FILES" ]]; then
  if [[ "$TARGET" == "$DB_NAME" ]]; then check_files "$TARGET" "${NAS_PATH:?}"
  else log "Attachments not copied (--target-db does not touch NAS_PATH); checking against the snapshot"; check_files "$TARGET" "$FILES"; fi
fi
log "Done"
