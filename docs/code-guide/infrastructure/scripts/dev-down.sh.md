# `infrastructure/scripts/dev-down.sh`

> [หน้ารวม](../../README.md) · [โฟลเดอร์ `infrastructure/scripts/`](README.md) · ไฟล์จริง: [`infrastructure/scripts/dev-down.sh`](../../../../infrastructure/scripts/dev-down.sh)

## ไฟล์นี้ทำอะไร

สคริปต์ปิดฐานข้อมูลและ Redis ที่เปิดด้วย dev-up.sh (ข้อมูลยังอยู่ใน pgdata / redisdata)

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```bash
#!/usr/bin/env bash
```

ใช้ bash รันสคริปต์

**บรรทัด 2**

```bash
set -euo pipefail
```

หยุดทันทีถ้ามีคำสั่งพลาด

**บรรทัด 3**

```bash
cd "$(dirname "$0")/../docker"
```

ย้ายไปโฟลเดอร์ docker

**บรรทัด 4**

```bash
docker compose --env-file .env down
```

ปิดและลบ container (ไม่ลบที่เก็บข้อมูลถาวร)
