#!/usr/bin/env bash
set -Eeuo pipefail

# วิธีใช้คำสั่ง
usage() {
  cat <<'USAGE'
จัดการระบบจริง (production) ด้วย docker compose — ใช้ได้ทั้ง Ubuntu และ Windows Server (ใน WSL)

  infrastructure/scripts/bms.sh <คำสั่ง>

  init                สร้างไฟล์ค่าตั้ง (infrastructure/docker/.env.production + backend/.env.production) พร้อมรหัสผ่าน / secret แบบสุ่ม
  deploy              build image → เปิดฐานข้อมูล → migrate → ใส่อุปกรณ์ 17 ตัว → เปิดทั้งระบบ (ใช้ทั้งติดตั้งครั้งแรกและอัปเดตเวอร์ชัน)
  create-admin        สร้าง Super Admin คนแรก (ใช้ได้ตอนยังไม่มีบัญชีเลย)
  start | stop        เปิด / ปิดระบบ (ข้อมูลไม่หาย)
  restart [service]   เริ่มใหม่ (ทั้งหมด หรือ api / worker / web / postgres / redis / monitor)

Monitoring + แจ้งเตือน (Uptime Kuma) เป็นทางเลือก: MONITORING=true / false ใน ENV_FILE แล้ว start
  status              สถานะ container + health check
  logs [service]      ดู log ต่อเนื่อง (Ctrl+C ออก)
  backup              backup ฐานข้อมูล (+ ไฟล์แนบ ถ้าตั้ง FILES_BACKUP_DIR)
  check-backup        backup ล่าสุดไม่เก่ากว่า 26 ชม.
  check               ตรวจระบบ (health / container / งานค้าง / ดิสก์) — ถ้าเปิด Monitoring ส่งสถานะไป Uptime Kuma (cron ทุก 5 นาที)
  verify-backup <ไฟล์.dump>   ทดสอบ restore ลงฐานข้อมูลชั่วคราว (ไม่แตะฐานข้อมูลจริง)
  restore <ไฟล์.dump>         restore ทับฐานข้อมูลจริง (หยุดระบบระหว่างทำ)
  psql                เปิด psql เข้าฐานข้อมูล

ค่าตั้งอ่านจาก ENV_FILE (ค่าเริ่มต้น infrastructure/docker/.env.production)
USAGE
}

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
cd "$ROOT"
export ENV_FILE="${ENV_FILE:-infrastructure/docker/.env.production}"
BACKEND_ENV="backend/.env.production"
BACKUP_SCRIPTS="infrastructure/database/backup"

monitoring_on() { [[ "$(env_value MONITORING)" == true ]]; }

# docker compose ของระบบจริง (+ Uptime Kuma เมื่อ MONITORING=true)
compose() {
  local profiles=(--profile app)
  monitoring_on && profiles+=(--profile monitor)
  docker compose -f infrastructure/docker/docker-compose.yml --env-file "$ENV_FILE" "${profiles[@]}" "$@"
}

# MONITORING=false: เอา container monitor ที่เคยเปิดไว้ออก (ข้อมูลใน volume kumadata ยังอยู่)
sync_monitor() {
  monitoring_on && return 0
  docker compose -f infrastructure/docker/docker-compose.yml --env-file "$ENV_FILE" --profile monitor rm -sf monitor >/dev/null 2>&1 || true
}
log() { echo "[bms] $*"; }
die() { echo "[bms] $*" >&2; exit 1; }
need_env() {
  [[ -f "$ENV_FILE" && -f "$BACKEND_ENV" ]] || die "ยังไม่มีไฟล์ค่าตั้ง — รัน: $0 init"
}
env_value() { grep -E "^$1=" "$ENV_FILE" | tail -1 | cut -d= -f2-; }
web_port() { local p; p="$(env_value WEB_PORT)"; echo "${p:-80}"; }

# รอ PostgreSQL พร้อม (สูงสุด 60 วินาที)
wait_db() {
  local user db i
  user="$(env_value POSTGRES_USER)"; db="$(env_value POSTGRES_DB)"
  for i in $(seq 1 30); do
    compose exec -T postgres pg_isready -U "${user:-bms}" -d "${db:-building_maintenance}" >/dev/null 2>&1 && return 0
    sleep 2
  done
  die "PostgreSQL ไม่พร้อมภายใน 60 วินาที — ดู: $0 logs postgres"
}

cmd_init() {
  [[ -f "$ENV_FILE" || -f "$BACKEND_ENV" ]] && die "มีไฟล์ค่าตั้งอยู่แล้ว ($ENV_FILE / $BACKEND_ENV) — ลบเองก่อนถ้าต้องการสร้างใหม่ (secret เปลี่ยน = ผู้ใช้ต้องล็อกอินใหม่, รหัสผ่านฐานข้อมูลเดิมจะใช้ไม่ได้)"
  command -v openssl >/dev/null || die "ต้องติดตั้ง openssl ก่อน (sudo apt install openssl)"
  local domain nas port backup files monitoring pgpw jwt origin
  read -rp "ชื่อเว็บ (domain) เช่น bms.company.local (เว้นว่าง = เข้าด้วย IP ของ Server) []: " domain
  read -rp "โฟลเดอร์เก็บไฟล์แนบ (path ที่ mount NAS ไว้) [/mnt/nas/bms-files]: " nas
  nas="${nas:-/mnt/nas/bms-files}"
  read -rp "พอร์ตเว็บ (HTTP) [80]: " port
  port="${port:-80}"
  read -rp "โฟลเดอร์เก็บ backup ฐานข้อมูล [/srv/backup/bms]: " backup
  backup="${backup:-/srv/backup/bms}"
  read -rp "โฟลเดอร์เก็บ snapshot ไฟล์แนบ (เว้นว่าง = ไม่ทำ, ใช้ snapshot ของ NAS แทน) []: " files
  read -rp "เปิด Monitoring + แจ้งเตือนเมื่อระบบล่ม / backup ไม่ผ่าน (Uptime Kuma) [Y/n]: " monitoring
  [[ "${monitoring,,}" == n* ]] && monitoring=false || monitoring=true
  origin="http://${domain:-localhost}"
  [[ "$port" != 80 ]] && origin="$origin:$port"
  pgpw="$(openssl rand -hex 24)"
  jwt="$(openssl rand -hex 32)"
  ( umask 077
    cat >"$ENV_FILE" <<EOF
# ค่าตั้ง docker compose ของระบบจริง — สร้างโดย bms.sh init (ไม่ commit)
COMPOSE_PROJECT_NAME=bms-prod
POSTGRES_DB=building_maintenance
POSTGRES_USER=bms
POSTGRES_PASSWORD=$pgpw
# พอร์ต PostgreSQL / Redis เปิดเฉพาะ 127.0.0.1 ของ Server (ไม่ออกเครือข่าย)
POSTGRES_PORT=5434
REDIS_PORT=6380
DOMAIN=$domain
WEB_PORT=$port
NAS_PATH=$nas
BACKUP_DIR=$backup
FILES_BACKUP_DIR=$files
MONITORING=$monitoring
MONITOR_BIND=127.0.0.1
MONITOR_PORT=3001
MONITOR_PUSH_SYSTEM=
MONITOR_PUSH_BACKUP=
DISK_ALERT_PERCENT=85
EOF
    sed -e "s|^NODE_ENV=.*|NODE_ENV=production|" \
      -e "s|^CORS_ORIGIN=.*|CORS_ORIGIN=$origin|" \
      -e "s|^DATABASE_URL=.*|DATABASE_URL=postgresql://bms:$pgpw@postgres:5432/building_maintenance?schema=public|" \
      -e "s|^REDIS_HOST=.*|REDIS_HOST=redis|" -e "s|^REDIS_PORT=.*|REDIS_PORT=6379|" \
      -e "s|^JWT_SECRET=.*|JWT_SECRET=$jwt|" -e "s|^COOKIE_SECURE=.*|COOKIE_SECURE=false|" \
      -e "s|^SEED_DEMO_USERS=.*|SEED_DEMO_USERS=false|" \
      -e "s|^FILE_STORAGE_ROOT=.*|FILE_STORAGE_ROOT=/data/files|" \
      backend/.env.example >"$BACKEND_ENV"
  )
  mkdir -p "$nas" "$backup" 2>/dev/null || log "สร้างโฟลเดอร์ไม่ได้ — สร้างเองด้วย sudo: $nas $backup"
  log "สร้าง $ENV_FILE และ $BACKEND_ENV แล้ว (อ่านได้เฉพาะเจ้าของ)"
  log "ถัดไป: $0 deploy แล้ว $0 create-admin"
}

cmd_deploy() {
  need_env
  log "build image (ครั้งแรกใช้เวลาหลายนาที)"
  compose build
  compose up -d --no-build postgres redis
  wait_db
  log "migrate ฐานข้อมูล"
  compose run --rm -e NPM_CONFIG_UPDATE_NOTIFIER=false api npm run prisma:deploy
  log "ใส่อุปกรณ์ตั้งต้น (รันซ้ำได้ ไม่ทับค่าที่แก้ไว้)"
  compose run --rm -e NPM_CONFIG_UPDATE_NOTIFIER=false api npm run prisma:seed
  compose up -d --no-build
  sync_monitor
  sleep 5
  cmd_status
}

cmd_status() {
  need_env
  compose ps
  local port domain url; port="$(web_port)"; domain="$(env_value DOMAIN)"
  url="http://${domain:-<IP ของ Server>}"
  [[ "$port" != 80 ]] && url="$url:$port"
  echo
  if curl -fsS "http://localhost:$port/api/v1/health"; then echo; log "ระบบทำงาน — เปิด $url"; else echo; log "health ไม่ผ่าน — ดู: $0 logs api"; fi
  monitoring_on && log "หน้าตรวจระบบ (Uptime Kuma): http://$(env_value MONITOR_BIND | sed 's/^$/127.0.0.1/;s/^0\.0\.0\.0$/<IP ของ Server>/'):$(env_value MONITOR_PORT | sed 's/^$/3001/')"
}

case "${1:-}" in
  init) cmd_init ;;
  deploy | update) cmd_deploy ;;
  create-admin) need_env; infrastructure/scripts/create-admin.sh "$ENV_FILE" ;;
  start) need_env; compose up -d --no-build; sync_monitor; sleep 5; cmd_status ;;
  stop) need_env; compose stop ;;
  restart) need_env; shift; compose restart "$@" ;;
  status) cmd_status ;;
  logs) need_env; shift; compose logs -f --tail=200 "$@" ;;
  backup) need_env; "$BACKUP_SCRIPTS/backup.sh" ;;
  check-backup) need_env; "$BACKUP_SCRIPTS/check-backup.sh" ;;
  check) need_env; infrastructure/monitoring/check.sh ;;
  verify-backup) need_env; "$BACKUP_SCRIPTS/restore.sh" --verify "${2:?ระบุไฟล์ .dump}" ;;
  restore) need_env; "$BACKUP_SCRIPTS/restore.sh" --yes "${2:?ระบุไฟล์ .dump}" ;;
  psql) need_env; compose exec postgres psql -U "$(env_value POSTGRES_USER)" -d "$(env_value POSTGRES_DB)" ;;
  *) usage; exit 2 ;;
esac
