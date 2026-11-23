# `infrastructure/scripts/dev-down.sh`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`infrastructure/scripts/dev-down.sh`](../../../../../infrastructure/scripts/dev-down.sh) · [กลับหน้ารวม](../../README.md)

## ภาพรวม

สคริปต์ปิดฐานข้อมูลและ Redis ที่เปิดด้วย dev-up.sh (ข้อมูลยังอยู่ใน pgdata / redisdata)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (5 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 1**

```bash
#!/usr/bin/env bash
```

ใช้ bash รันสคริปต์

**บรรทัด 7**

```bash
set -euo pipefail
```

หยุดทันทีถ้ามีคำสั่งพลาด

**บรรทัด 8**

```bash
cd "$(dirname "$0")/../docker"
```

ย้ายไปโฟลเดอร์ docker

**บรรทัด 9**

```bash
docker compose --env-file .env down
```

ปิดและลบ container (ไม่ลบที่เก็บข้อมูลถาวร)
