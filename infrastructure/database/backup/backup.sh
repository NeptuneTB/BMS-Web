#!/usr/bin/env bash
set -Eeuo pipefail
umask 077

HERE="$(cd "$(dirname "$0")" && pwd)"
DOCKER_DIR="$(cd "$HERE/../../docker" && pwd)"
ENV_FILE="${ENV_FILE:-$DOCKER_DIR/.env}"
# shellcheck source=_env.sh
. "$HERE/_env.sh" && load_env "$ENV_FILE"
# shellcheck source=../../monitoring/_push.sh
. "$HERE/../../monitoring/_push.sh"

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
trap 'rm -f "$TMP"; echo "[backup] FAILED $(date -u +%FT%TZ) (line $LINENO) — see the README troubleshooting section" >&2; push_status "${MONITOR_PUSH_BACKUP:-}" down "backup failed (line $LINENO) — see backup.log"' ERR

log "Dumping database $DB_NAME → $OUT"
compose exec -T postgres pg_dump -U "$DB_USER" -d "$DB_NAME" --format=custom --compress=6 >"$TMP"
compose exec -T postgres pg_restore --list <"$TMP" >/dev/null
mv "$TMP" "$OUT"
(cd "$BACKUP_DIR/db" && sha256sum "$(basename "$OUT")" >"$(basename "$OUT").sha256")
log "Database done ($(du -h "$OUT" | cut -f1))"

if [[ -n "$FILES_BACKUP_DIR" ]]; then
  SRC="${NAS_PATH:?NAS_PATH must be set (the attachments folder)}"
  [[ -d "$SRC" ]] || { echo "[backup] FAILED NAS_PATH not found: $SRC" >&2; push_status "${MONITOR_PUSH_BACKUP:-}" down "attachments folder not found: $SRC"; exit 1; }
  mkdir -p "$FILES_BACKUP_DIR"
  LINK=()
  [[ -d "$FILES_BACKUP_DIR/latest" ]] && LINK=(--link-dest="$FILES_BACKUP_DIR/latest")
  log "Snapshotting attachments $SRC → $FILES_BACKUP_DIR/$STAMP"
  rsync -a --delete "${LINK[@]}" "$SRC/" "$FILES_BACKUP_DIR/$STAMP.part/"
  mv "$FILES_BACKUP_DIR/$STAMP.part" "$FILES_BACKUP_DIR/$STAMP"
  ln -sfn "$STAMP" "$FILES_BACKUP_DIR/latest"
  find "$FILES_BACKUP_DIR" -mindepth 1 -maxdepth 1 -type d -name '20*Z' -mtime "+$RETENTION" -exec rm -rf {} +
else
  log "Skipping attachments snapshot (FILES_BACKUP_DIR is not set)"
fi

find "$BACKUP_DIR/db" -name 'bms-*.dump*' -mtime "+$RETENTION" -delete

echo "$STAMP $OUT" >"$BACKUP_DIR/last-success"
log "Success — keeping $(find "$BACKUP_DIR/db" -name 'bms-*.dump' | wc -l) backup(s) (older than $RETENTION days are deleted)"
push_status "${MONITOR_PUSH_BACKUP:-}" up "backup succeeded $STAMP ($(du -h "$OUT" | cut -f1))"
