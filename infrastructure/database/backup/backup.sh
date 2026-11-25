#!/usr/bin/env bash
# Backup รายวัน (RPO 24 ชม. — open-questions ข้อ 13) — รันจาก cron บน Server (ดู bms-backup.cron)
#
# 1) ฐานข้อมูล: pg_dump แบบ custom format (บีบอัด) → $BACKUP_DIR/db/bms-<เวลา UTC>.dump + .sha256
#    ตรวจว่าไฟล์อ่านได้ (pg_restore --list) ก่อนนับว่าสำเร็จ
# 2) ไฟล์แนบบน NAS (ถ้าตั้ง FILES_BACKUP_DIR): rsync เป็น snapshot รายวัน (ไฟล์ที่ไม่เปลี่ยนใช้ hard link — ไม่กินที่ซ้ำ)
#    ไม่ตั้ง = ข้าม (ใช้ snapshot ของ NAS เองแทน)
# 3) ลบ backup ที่เก่ากว่า BACKUP_RETENTION_DAYS
# 4) เขียนเวลาที่สำเร็จล่าสุดที่ $BACKUP_DIR/last-success (check-backup.sh / monitoring อ่าน)
#
# ไม่ backup Redis: เก็บแค่ queue ชั่วคราว — งานที่ยังไม่เสร็จอยู่ในตาราง outbox_events ของ PostgreSQL แล้ว
# ล้มเหลว = exit code ≠ 0 และข้อความขึ้นต้น [backup] FAILED (runbook: docs/runbooks/backup-failed.md)
#
# ค่าตั้ง (env หรือใน infrastructure/docker/.env):
#   BACKUP_DIR              ที่เก็บ backup (ค่าเริ่มต้น /var/backups/bms) — ควรอยู่คนละดิสก์ / คนละเครื่องกับฐานข้อมูล
#   BACKUP_RETENTION_DAYS   เก็บกี่วัน (ค่าเริ่มต้น 14)
#   FILES_BACKUP_DIR        ที่เก็บ snapshot ไฟล์แนบ (ว่าง = ข้าม)
#   ENV_FILE                ไฟล์ค่าตั้ง docker compose (ค่าเริ่มต้น infrastructure/docker/.env)
set -Eeuo pipefail
umask 077 # backup มี hash รหัสผ่าน — อ่านได้เฉพาะเจ้าของ

HERE="$(cd "$(dirname "$0")" && pwd)"
DOCKER_DIR="$(cd "$HERE/../../docker" && pwd)"
ENV_FILE="${ENV_FILE:-$DOCKER_DIR/.env}"
# shellcheck source=_env.sh
. "$HERE/_env.sh" && load_env "$ENV_FILE"

BACKUP_DIR="${BACKUP_DIR:-/var/backups/bms}"
RETENTION="${BACKUP_RETENTION_DAYS:-14}"
FILES_BACKUP_DIR="${FILES_BACKUP_DIR:-}"
DB_USER="${POSTGRES_USER:-bms}"
DB_NAME="${POSTGRES_DB:-building_maintenance}"

compose() { docker compose -f "$DOCKER_DIR/docker-compose.yml" --env-file "$ENV_FILE" "$@"; }
log() { echo "[backup] $(date -u +%FT%TZ) $*"; }

STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
mkdir -p "$BACKUP_DIR/db"
OUT="$BACKUP_DIR/db/bms-$STAMP.dump"
TMP="$OUT.part"
trap 'rm -f "$TMP"; echo "[backup] FAILED $(date -u +%FT%TZ) (บรรทัด $LINENO) — ดู docs/runbooks/backup-failed.md" >&2' ERR

# ---- 1) ฐานข้อมูล ----
log "dump ฐานข้อมูล $DB_NAME → $OUT"
compose exec -T postgres pg_dump -U "$DB_USER" -d "$DB_NAME" --format=custom --compress=6 >"$TMP"
compose exec -T postgres pg_restore --list <"$TMP" >/dev/null # ไฟล์ต้องอ่านได้จริง
mv "$TMP" "$OUT"
(cd "$BACKUP_DIR/db" && sha256sum "$(basename "$OUT")" >"$(basename "$OUT").sha256")
log "ฐานข้อมูลเสร็จ ($(du -h "$OUT" | cut -f1))"

# ---- 2) ไฟล์แนบบน NAS ----
if [[ -n "$FILES_BACKUP_DIR" ]]; then
  SRC="${NAS_PATH:?ต้องตั้ง NAS_PATH (path ที่ mount NAS ไว้)}"
  [[ -d "$SRC" ]] || { echo "[backup] FAILED ไม่พบ NAS_PATH: $SRC" >&2; exit 1; }
  mkdir -p "$FILES_BACKUP_DIR"
  LINK=()
  [[ -d "$FILES_BACKUP_DIR/latest" ]] && LINK=(--link-dest="$FILES_BACKUP_DIR/latest")
  log "snapshot ไฟล์แนบ $SRC → $FILES_BACKUP_DIR/$STAMP"
  rsync -a --delete "${LINK[@]}" "$SRC/" "$FILES_BACKUP_DIR/$STAMP.part/"
  mv "$FILES_BACKUP_DIR/$STAMP.part" "$FILES_BACKUP_DIR/$STAMP"
  ln -sfn "$STAMP" "$FILES_BACKUP_DIR/latest"
  find "$FILES_BACKUP_DIR" -mindepth 1 -maxdepth 1 -type d -name '20*Z' -mtime "+$RETENTION" -exec rm -rf {} +
else
  log "ข้าม snapshot ไฟล์แนบ (ไม่ได้ตั้ง FILES_BACKUP_DIR)"
fi

# ---- 3) ลบของเก่า ----
find "$BACKUP_DIR/db" -name 'bms-*.dump*' -mtime "+$RETENTION" -delete

# ---- 4) บันทึกว่าสำเร็จ ----
echo "$STAMP $OUT" >"$BACKUP_DIR/last-success"
log "สำเร็จ — เก็บไว้ $(find "$BACKUP_DIR/db" -name 'bms-*.dump' | wc -l) ชุด (ลบที่เก่ากว่า $RETENTION วัน)"
