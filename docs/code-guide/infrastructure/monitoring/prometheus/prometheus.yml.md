# `infrastructure/monitoring/prometheus/prometheus.yml`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `infrastructure/monitoring/prometheus/`](README.md) · ไฟล์จริง: [`infrastructure/monitoring/prometheus/prometheus.yml`](../../../../../infrastructure/monitoring/prometheus/prometheus.yml)

## ไฟล์นี้ทำอะไร

ค่าตั้ง Prometheus (เครื่องมือเก็บตัวเลขสุขภาพระบบ เช่น ความเร็ว จำนวนข้อผิดพลาด) — ยังไม่ได้ตั้งแหล่งข้อมูล

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```yaml
# TODO: scrape API /metrics, worker, postgres-exporter, redis-exporter, node-exporter
```

ป้ายยังไม่ได้ทำ: แหล่งที่จะเก็บตัวเลข — API, Worker, PostgreSQL, Redis, ตัวเครื่อง

**บรรทัด 2**

```yaml
global:
```

เริ่มค่าตั้งทั่วไป

**บรรทัด 3**

```yaml
  scrape_interval: 15s
```

เก็บตัวเลขทุก 15 วินาที

**บรรทัด 4**

```yaml
scrape_configs: []
```

รายการแหล่งข้อมูล (ยังว่าง)
