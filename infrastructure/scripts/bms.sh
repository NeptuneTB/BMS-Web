#!/usr/bin/env bash
set -Eeuo pipefail

# Usage
usage() {
  cat <<'USAGE'
Manage the production system with docker compose — works on Ubuntu and Windows Server (inside WSL)

  infrastructure/scripts/bms.sh <command>

  init                create the config files (infrastructure/docker/.env.production + backend/.env.production) with random passwords / secrets
  deploy              build images → start database → migrate → seed 17 equipment items → start everything (use for first install and for updates)
  create-admin        create the first Super Admin (only when no accounts exist yet)
  start | stop        start / stop the system (data is kept)
  restart [service]   restart (all, or api / worker / web / postgres / redis / monitor)

Options (set in ENV_FILE, then run start):
  MONITORING=true / false   Monitoring + alerts (Uptime Kuma)
  TUNNEL=true / false       expose to the Internet via Cloudflare Tunnel (requires TUNNEL_TOKEN)
  status              container status + health check
  logs [service]      follow logs (Ctrl+C to exit)
  backup              back up the database (+ attachments if FILES_BACKUP_DIR is set)
  check-backup        verify the latest backup is no older than 26 hours
  check               check the system (health / containers / stuck jobs / disk) — pushes status to Uptime Kuma if Monitoring is on (cron every 5 min)
  verify-backup <file.dump> [--files <snapshot dir>]   test restore into a temporary database (the real database is untouched); with --files also checks every attachment exists in the snapshot
  restore <file.dump> [--files <snapshot dir>]         restore over the real database (the system is stopped meanwhile); with --files also copies the attachment snapshot back to NAS_PATH
  psql                open psql on the database

Settings are read from ENV_FILE (default infrastructure/docker/.env.production)
USAGE
}

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
cd "$ROOT"
export ENV_FILE="${ENV_FILE:-infrastructure/docker/.env.production}"
BACKEND_ENV="backend/.env.production"
BACKUP_SCRIPTS="infrastructure/database/backup"

monitoring_on() { [[ "$(env_value MONITORING)" == true ]]; }
tunnel_on() { [[ "$(env_value TUNNEL)" == true ]]; }

# docker compose ของระบบจริง (+ Uptime Kuma เมื่อ MONITORING=true, + Cloudflare Tunnel เมื่อ TUNNEL=true)
compose() {
  local profiles=(--profile app)
  monitoring_on && profiles+=(--profile monitor)
  tunnel_on && profiles+=(--profile tunnel)
  docker compose -f infrastructure/docker/docker-compose.yml --env-file "$ENV_FILE" "${profiles[@]}" "$@"
}

# ปิดตัวเลือกที่ตั้งเป็น false: เอา container monitor / tunnel ที่เคยเปิดไว้ออก (ข้อมูลใน volume kumadata ยังอยู่)
sync_optional() {
  local off=()
  monitoring_on || off+=(monitor)
  tunnel_on || off+=(tunnel)
  ((${#off[@]})) || return 0
  docker compose -f infrastructure/docker/docker-compose.yml --env-file "$ENV_FILE" --profile app --profile monitor --profile tunnel rm -sf "${off[@]}" >/dev/null 2>&1 || true
}
log() { echo "[bms] $*"; }
die() { echo "[bms] $*" >&2; exit 1; }
need_env() {
  [[ -f "$ENV_FILE" && -f "$BACKEND_ENV" ]] || die "Config files not found — run: $0 init"
}
env_value() { grep -E "^$1=" "$ENV_FILE" | tail -1 | cut -d= -f2-; }
# TUNNEL=true ต้องมี TUNNEL_TOKEN (ไม่งั้น container tunnel เปิดแล้วล้มซ้ำ ๆ)
need_tunnel_token() {
  tunnel_on || return 0
  [[ -n "$(env_value TUNNEL_TOKEN)" ]] || die "TUNNEL=true but TUNNEL_TOKEN is not set in $ENV_FILE (get the token from Cloudflare Zero Trust > Networks > Tunnels) — or set TUNNEL=false"
}
web_port() { local p; p="$(env_value WEB_PORT)"; echo "${p:-80}"; }

# รอ PostgreSQL พร้อม (สูงสุด 60 วินาที)
wait_db() {
  local user db i
  user="$(env_value POSTGRES_USER)"; db="$(env_value POSTGRES_DB)"
  for i in $(seq 1 30); do
    compose exec -T postgres pg_isready -U "${user:-bms}" -d "${db:-building_maintenance}" >/dev/null 2>&1 && return 0
    sleep 2
  done
  die "PostgreSQL not ready within 60 seconds — see: $0 logs postgres"
}

cmd_init() {
  [[ -f "$ENV_FILE" || -f "$BACKEND_ENV" ]] && die "Config files already exist ($ENV_FILE / $BACKEND_ENV) — delete them yourself to regenerate (a new secret forces all users to log in again, and the old database password will no longer work)"
  command -v openssl >/dev/null || die "openssl is required (sudo apt install openssl)"
  local domain nas port backup files monitoring tunnel public token pgpw jwt origin
  read -rp "Web domain, e.g. bms.company.local (blank = access by server IP) []: " domain
  read -rp "Attachments folder (path where the NAS is mounted, or a local folder) [/mnt/nas/bms-files]: " nas
  nas="${nas:-/mnt/nas/bms-files}"
  read -rp "Web port (HTTP) [80]: " port
  port="${port:-80}"
  read -rp "Database backup folder [/srv/backup/bms]: " backup
  backup="${backup:-/srv/backup/bms}"
  read -rp "Attachments snapshot folder (blank = skip, rely on NAS snapshots) []: " files
  read -rp "Enable Monitoring + alerts when the system is down / a backup fails (Uptime Kuma) [Y/n]: " monitoring
  [[ "${monitoring,,}" == n* ]] && monitoring=false || monitoring=true
  read -rp "Expose to the Internet via Cloudflare Tunnel (requires a domain on Cloudflare — see README) [y/N]: " tunnel
  [[ "${tunnel,,}" == y* ]] && tunnel=true || tunnel=false
  public=""; token=""
  if [[ "$tunnel" == true ]]; then
    read -rp "  Public hostname, e.g. bms.company.co.th: " public
    public="${public#http://}"; public="${public#https://}"; public="${public%/}"
    if [[ -z "$public" ]]; then
      log "No hostname given — skipping Internet exposure"; tunnel=false
    else
      read -rsp "  Tunnel token (hidden while typing — may be left blank and added to $ENV_FILE later): " token; echo
    fi
  fi
  origin="http://${domain:-localhost}"
  [[ "$port" != 80 ]] && origin="$origin:$port"
  [[ -n "$public" ]] && origin="$origin,https://$public"
  pgpw="$(openssl rand -hex 24)"
  jwt="$(openssl rand -hex 32)"
  ( umask 077
    cat >"$ENV_FILE" <<EOF
# docker compose settings for production — generated by bms.sh init (do not commit)
COMPOSE_PROJECT_NAME=bms-prod
POSTGRES_DB=building_maintenance
POSTGRES_USER=bms
POSTGRES_PASSWORD=$pgpw
# PostgreSQL / Redis ports are bound to the server's 127.0.0.1 only (not exposed to the network)
POSTGRES_PORT=5434
REDIS_PORT=6380
DOMAIN=$domain
WEB_PORT=$port
NAS_PATH=$nas
BACKUP_DIR=$backup
FILES_BACKUP_DIR=$files
TUNNEL=$tunnel
TUNNEL_TOKEN=$token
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
      -e "s|^JWT_SECRET=.*|JWT_SECRET=$jwt|" -e "s|^COOKIE_SECURE=.*|COOKIE_SECURE=auto|" \
      -e "s|^SEED_DEMO_USERS=.*|SEED_DEMO_USERS=false|" \
      -e "s|^FILE_STORAGE_ROOT=.*|FILE_STORAGE_ROOT=/data/files|" \
      backend/.env.example >"$BACKEND_ENV"
  )
  mkdir -p "$nas" "$backup" 2>/dev/null || log "Could not create the folders — create them with sudo: $nas $backup (then: sudo chown 1000:1000 $nas)"
  log "Created $ENV_FILE and $BACKEND_ENV (readable by the owner only)"
  [[ "$tunnel" == true && -z "$token" ]] && log "TUNNEL_TOKEN is not set — add it to $ENV_FILE before deploying (or set TUNNEL=false)"
  log "Next: $0 deploy, then $0 create-admin"
}

cmd_deploy() {
  need_env
  need_tunnel_token
  log "Building images (the first build takes several minutes)"
  compose build
  compose up -d --no-build postgres redis
  wait_db
  log "Running database migrations"
  compose run --rm -e NPM_CONFIG_UPDATE_NOTIFIER=false api npm run prisma:deploy
  log "Seeding initial equipment (safe to re-run, edited values are kept)"
  compose run --rm -e NPM_CONFIG_UPDATE_NOTIFIER=false api npm run prisma:seed
  compose up -d --no-build
  sync_optional
  sleep 5
  cmd_status
}

cmd_status() {
  need_env
  compose ps
  local port domain url; port="$(web_port)"; domain="$(env_value DOMAIN)"
  url="http://${domain:-<server IP>}"
  [[ "$port" != 80 ]] && url="$url:$port"
  echo
  if curl -fsS "http://localhost:$port/api/v1/health"; then echo; log "System is running — open $url"; else echo; log "Health check failed — see: $0 logs api"; fi
  # (ต่อท้ายด้วย || true: เมื่อปิดฟีเจอร์ เงื่อนไขเป็นเท็จ แต่ status/deploy ต้องไม่จบด้วย exit 1)
  tunnel_on && log "Exposed to the Internet via Cloudflare Tunnel (the Cloudflare service URL must be http://web:8080) — status: $0 logs tunnel" || true
  monitoring_on && log "Monitoring page (Uptime Kuma): http://$(env_value MONITOR_BIND | sed 's/^$/127.0.0.1/;s/^0\.0\.0\.0$/<server IP>/'):$(env_value MONITOR_PORT | sed 's/^$/3001/')" || true
}

case "${1:-}" in
  init) cmd_init ;;
  deploy | update) cmd_deploy ;;
  create-admin) need_env; infrastructure/scripts/create-admin.sh "$ENV_FILE" ;;
  start) need_env; need_tunnel_token; compose up -d --no-build; sync_optional; sleep 5; cmd_status ;;
  stop) need_env; compose stop ;;
  restart) need_env; shift; compose restart "$@" ;;
  status) cmd_status ;;
  logs) need_env; shift; compose logs -f --tail=200 "$@" ;;
  backup) need_env; "$BACKUP_SCRIPTS/backup.sh" ;;
  check-backup) need_env; "$BACKUP_SCRIPTS/check-backup.sh" ;;
  check) need_env; infrastructure/monitoring/check.sh ;;
  verify-backup) need_env; : "${2:?specify a .dump file}"; "$BACKUP_SCRIPTS/restore.sh" --verify "${@:2}" ;;
  restore) need_env; : "${2:?specify a .dump file}"; "$BACKUP_SCRIPTS/restore.sh" --yes "${@:2}" ;;
  psql) need_env; compose exec postgres psql -U "$(env_value POSTGRES_USER)" -d "$(env_value POSTGRES_DB)" ;;
  *) usage; exit 2 ;;
esac
