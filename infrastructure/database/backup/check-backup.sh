#!/usr/bin/env bash
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ENV_FILE="${ENV_FILE:-$HERE/../../docker/.env}"
# shellcheck source=_env.sh
. "$HERE/_env.sh" && load_env "$ENV_FILE"
BACKUP_DIR="${BACKUP_DIR:-/var/backups/bms}"
MAX_AGE_HOURS="${MAX_AGE_HOURS:-26}"
STATUS="$BACKUP_DIR/last-success"

if [[ ! -f "$STATUS" ]]; then
  echo "BACKUP FAIL: no successful backup yet ($STATUS)"
  exit 1
fi
read -r STAMP FILE <"$STATUS"
AGE_H=$(( ($(date -u +%s) - $(stat -c %Y "$STATUS")) / 3600 ))
if (( AGE_H >= MAX_AGE_HOURS )); then
  echo "BACKUP FAIL: last backup was $STAMP (${AGE_H} h ago), over the ${MAX_AGE_HOURS} h limit — see the README troubleshooting section"
  exit 1
fi
if [[ ! -s "$FILE" ]]; then
  echo "BACKUP FAIL: file not found: $FILE"
  exit 1
fi
echo "BACKUP OK: $STAMP (${AGE_H} h ago) $FILE"
