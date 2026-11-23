#!/usr/bin/env bash
# คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
#
# ไฟล์นี้ทำอะไร:
#   สคริปต์ปิดฐานข้อมูลและ Redis ที่เปิดด้วย dev-up.sh
# ── จบคู่มือไฟล์ ──
set -euo pipefail
cd "$(dirname "$0")/../docker"
docker compose --env-file .env down
