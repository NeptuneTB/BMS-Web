# `infrastructure/docker/docker-compose.yml`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`infrastructure/docker/docker-compose.yml`](../../../../../infrastructure/docker/docker-compose.yml) · [กลับหน้ารวม](../../README.md)

## ภาพรวม

สั่งเปิดโปรแกรมพื้นฐานที่ต้องใช้ตอนพัฒนาด้วยคำสั่งเดียว: ฐานข้อมูล PostgreSQL และ Redis (ทำงานในกล่อง container ของ Docker)
เปิดด้วย ./infrastructure/scripts/dev-up.sh

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (6 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 7**

```yaml
# Development stack: PostgreSQL + Redis (+ app เมื่อพร้อม)
```

คอมเมนต์: ไฟล์นี้เปิดอะไรบ้าง

**บรรทัด 8**

```yaml
# ใช้: docker compose -f infrastructure/docker/docker-compose.yml --env-file infrastructure/docker/.env up -d
```

คอมเมนต์: คำสั่งที่ใช้เปิด

**บรรทัด 9**

```yaml
name: bms
```

ชื่อกลุ่มของ container ทั้งหมด = bms

**บรรทัด 11**

```yaml
services:
```

เริ่มรายการบริการ

**บรรทัด 12**

```yaml
  postgres:
```

บริการฐานข้อมูล postgres

**บรรทัด 13**

```yaml
    image: postgres:16
```

ใช้ PostgreSQL รุ่น 16

**บรรทัด 14**

```yaml
    environment:
```

ค่าตั้งของ PostgreSQL:

**บรรทัด 15**

```yaml
      POSTGRES_DB: ${POSTGRES_DB:-building_maintenance}
```

ชื่อฐานข้อมูล (ไม่ได้ตั้งใน .env ใช้ building_maintenance)

**บรรทัด 16**

```yaml
      POSTGRES_USER: ${POSTGRES_USER:-bms}
```

ชื่อผู้ใช้ฐานข้อมูล (ไม่ได้ตั้งใช้ bms)

**บรรทัด 17**

```yaml
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:?set POSTGRES_PASSWORD}
```

รหัสผ่าน — ต้องตั้งใน .env ถ้าไม่ตั้งจะไม่ยอมเปิดและแจ้งว่า "set POSTGRES_PASSWORD"

**บรรทัด 18**

```yaml
      TZ: UTC
```

เวลาของฐานข้อมูลเป็นเวลาสากล (UTC)

**บรรทัด 19–20**

```yaml
    ports:
      - "127.0.0.1:5432:5432"
```

เปิดพอร์ต 5432 ให้เฉพาะเครื่องนี้เข้าได้ (127.0.0.1 — เครื่องอื่นในเครือข่ายเข้าไม่ได้)

**บรรทัด 21**

```yaml
    volumes:
```

ที่เก็บข้อมูลถาวร:

**บรรทัด 22**

```yaml
      - pgdata:/var/lib/postgresql/data
```

ข้อมูลฐานข้อมูลเก็บใน pgdata (ปิด/เปิด container แล้วข้อมูลยังอยู่)

**บรรทัด 23**

```yaml
      - ../database/init:/docker-entrypoint-initdb.d:ro
```

นำโฟลเดอร์ database/init ไปให้ PostgreSQL รันตอนสร้างฐานข้อมูลครั้งแรก (อ่านอย่างเดียว)

**บรรทัด 25**

```yaml
  redis:
```

บริการ redis

**บรรทัด 26**

```yaml
    image: redis:7
```

ใช้ Redis รุ่น 7

**บรรทัด 27**

```yaml
    command: ["redis-server", "--appendonly", "yes"]
```

เปิดโหมดบันทึกลงดิสก์ (appendonly) — คิวงานไม่หายเมื่อปิดเครื่อง

**บรรทัด 28–29**

```yaml
    ports:
      - "127.0.0.1:6379:6379"
```

เปิดพอร์ต 6379 ให้เฉพาะเครื่องนี้

**บรรทัด 30–31**

```yaml
    volumes:
      - redisdata:/data
```

ข้อมูล Redis เก็บใน redisdata

**บรรทัด 33**

```yaml
  # TODO: api / worker / web เมื่อ Dockerfile พร้อม
```

ป้ายยังไม่ได้ทำ: เพิ่มบริการ api / worker / web เมื่อสูตรสร้าง (Dockerfile) พร้อม

**บรรทัด 34–39**

```yaml
  # api:
  #   build: { context: ../.., dockerfile: infrastructure/docker/api.Dockerfile }
  # worker:
  #   build: { context: ../.., dockerfile: infrastructure/docker/worker.Dockerfile }
  # web:
  #   build: { context: ../.., dockerfile: infrastructure/docker/web.Dockerfile }
```

ตัวอย่างบริการ api / worker / web ที่ปิดไว้ด้วยคอมเมนต์ (ยังไม่ทำงาน)

**บรรทัด 41–43**

```yaml
volumes:
  pgdata:
  redisdata:
```

ประกาศที่เก็บข้อมูลถาวร pgdata และ redisdata
