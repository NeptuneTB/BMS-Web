#!/usr/bin/env bash
# คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
#
# ไฟล์นี้ทำอะไร:
#   สคริปต์เปิดฐานข้อมูลและ Redis สำหรับพัฒนา (เรียก docker compose ให้)
# ── จบคู่มือไฟล์ ──
# เปิด PostgreSQL + Redis สำหรับ dev
set -euo pipefail
cd "$(dirname "$0")/../docker"
docker compose --env-file .env up -d
