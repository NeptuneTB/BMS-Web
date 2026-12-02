# ส่งสถานะไป Push monitor ของ Uptime Kuma: push_status <URL> <up|down> <ข้อความ> — URL ว่าง = ไม่ส่ง (ไม่ทำให้สคริปต์ที่เรียกล้ม)
push_status() {
  local url="${1:-}" status="$2" msg="$3"
  [[ -n "$url" ]] || return 0
  url="${url%%\?*}"
  curl -fsS -m 10 -G "$url" --data-urlencode "status=$status" --data-urlencode "msg=${msg:0:250}" --data-urlencode "ping=" >/dev/null 2>&1 \
    || echo "[monitor] failed to push status to Uptime Kuma ($url)" >&2
}
