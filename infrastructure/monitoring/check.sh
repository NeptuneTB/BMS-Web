#!/usr/bin/env bash
set -uo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"
cd "$ROOT"
ENV_FILE="${ENV_FILE:-infrastructure/docker/.env.production}"
# shellcheck source=../database/backup/_env.sh
. infrastructure/database/backup/_env.sh && load_env "$ENV_FILE"
# shellcheck source=_push.sh
. "$HERE/_push.sh"

LIMIT="${DISK_ALERT_PERCENT:-85}"
PROBLEMS=()

compose() { docker compose -f infrastructure/docker/docker-compose.yml --env-file "$ENV_FILE" --profile app --profile monitor --profile tunnel "$@"; }

# บันทึกปัญหาที่เจอ
problem() { PROBLEMS+=("$1"); }

# health ของ API (ฐานข้อมูล / Redis / ที่เก็บไฟล์) ผ่าน Nginx
check_health() {
  local body
  body="$(curl -sS -m 10 "http://localhost:${WEB_PORT:-80}/api/v1/health" 2>&1)" || { problem "web not responding: ${body:0:80}"; return; }
  [[ "$body" == *'"status":"ok"'* ]] || problem "health: $body"
}

# ทุก container ต้องทำงาน
check_containers() {
  local running svc services=(postgres redis api worker web)
  [[ "${MONITORING:-}" == true ]] && services+=(monitor)
  [[ "${TUNNEL:-}" == true ]] && services+=(tunnel)
  running="$(compose ps --status running --services 2>/dev/null)"
  for svc in "${services[@]}"; do
    grep -qx "$svc" <<<"$running" || problem "container $svc is not running"
  done
}

# งานเบื้องหลังค้าง: outbox รอส่งนานกว่า 10 นาที (worker หยุด / Redis ล่ม) หรือทำไม่สำเร็จ
check_outbox() {
  local out stuck failed
  out="$(compose exec -T postgres psql -U "${POSTGRES_USER:-bms}" -d "${POSTGRES_DB:-building_maintenance}" -qAt -F ' ' -c \
    "select count(*) filter (where status = 'PENDING' and available_at < now() - interval '10 minutes'), count(*) filter (where status = 'FAILED') from outbox_events" 2>/dev/null)" \
    || { problem "cannot read the outbox table"; return; }
  read -r stuck failed <<<"$out"
  (( stuck > 0 )) && problem "$stuck background job(s) stuck (worker / redis)"
  (( failed > 0 )) && problem "$failed background job(s) failed (outbox_events FAILED)"
}

# พื้นที่ดิสก์: ไฟล์แนบ / backup / ข้อมูล Docker
check_disk() {
  local path used docker_root
  docker_root="$(docker info --format '{{.DockerRootDir}}' 2>/dev/null)"
  for path in "${NAS_PATH:-}" "${BACKUP_DIR:-}" "${docker_root:-/}"; do
    [[ -n "$path" && -e "$path" ]] || continue
    used="$(df -P "$path" | awk 'NR==2 {gsub("%", "", $5); print $5}')"
    (( used >= LIMIT )) && problem "disk $path is ${used}% full (limit ${LIMIT}%)"
  done
}

check_health
check_containers
check_outbox
check_disk

if (( ${#PROBLEMS[@]} == 0 )); then
  echo "[check] $(date '+%F %T') all OK"
  push_status "${MONITOR_PUSH_SYSTEM:-}" up "all OK"
  exit 0
fi
MSG="$(printf '%s; ' "${PROBLEMS[@]}")"
echo "[check] $(date '+%F %T') problems found: ${MSG%; }" >&2
push_status "${MONITOR_PUSH_SYSTEM:-}" down "${MSG%; }"
exit 1
