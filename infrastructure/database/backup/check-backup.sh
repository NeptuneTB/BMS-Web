#!/usr/bin/env bash
# ตรวจว่า backup ล่าสุดสำเร็จภายใน MAX_AGE_HOURS (ค่าเริ่มต้น 26 ชม. = RPO 24 ชม. + เผื่อเวลารัน)
# exit 0 = ปกติ, 1 = เก่าเกิน / ไม่มี backup — ใช้กับ monitoring หรือรันดูเองทุกเช้า
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ENV_FILE="${ENV_FILE:-$HERE/../../docker/.env}"
# shellcheck source=_env.sh
. "$HERE/_env.sh" && load_env "$ENV_FILE"
BACKUP_DIR="${BACKUP_DIR:-/var/backups/bms}"
MAX_AGE_HOURS="${MAX_AGE_HOURS:-26}"
STATUS="$BACKUP_DIR/last-success"

if [[ ! -f "$STATUS" ]]; then
  echo "BACKUP FAIL: ยังไม่เคย backup สำเร็จ ($STATUS)"
  exit 1
fi
read -r STAMP FILE <"$STATUS"
AGE_H=$(( ($(date -u +%s) - $(stat -c %Y "$STATUS")) / 3600 ))
if (( AGE_H >= MAX_AGE_HOURS )); then
  echo "BACKUP FAIL: backup ล่าสุดเมื่อ $STAMP (${AGE_H} ชม.ที่แล้ว) เกิน ${MAX_AGE_HOURS} ชม. — ดู docs/runbooks/backup-failed.md"
  exit 1
fi
if [[ ! -s "$FILE" ]]; then
  echo "BACKUP FAIL: ไม่พบไฟล์ $FILE"
  exit 1
fi
echo "BACKUP OK: $STAMP (${AGE_H} ชม.ที่แล้ว) $FILE"
