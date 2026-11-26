# ใช้ร่วมกันใน backup.sh / restore.sh / check-backup.sh (source — ไม่ได้รันตรง)
# อ่านค่าจาก infrastructure/docker/.env โดยไม่ทับค่าที่ตั้งมาแล้วจาก env / cron
load_env() {
  local file="$1" key value
  [[ -f "$file" ]] || return 0
  while IFS='=' read -r key value || [[ -n "$key" ]]; do
    [[ "$key" =~ ^[A-Z_][A-Z0-9_]*$ ]] || continue
    [[ -n "${!key+x}" ]] && continue
    value="${value%\"}" && value="${value#\"}"
    export "$key=$value"
  done <"$file"
}
