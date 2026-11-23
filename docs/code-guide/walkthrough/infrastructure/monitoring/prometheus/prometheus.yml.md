# `infrastructure/monitoring/prometheus/prometheus.yml`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`infrastructure/monitoring/prometheus/prometheus.yml`](../../../../../../infrastructure/monitoring/prometheus/prometheus.yml) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

ค่าตั้ง Prometheus (เครื่องมือเก็บตัวเลขสุขภาพระบบ เช่น ความเร็ว จำนวนข้อผิดพลาด) — ยังไม่ได้ตั้งแหล่งข้อมูล

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (5 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 6**

```yaml
# TODO: scrape API /metrics, worker, postgres-exporter, redis-exporter, node-exporter
```

ป้ายยังไม่ได้ทำ: แหล่งที่จะเก็บตัวเลข — API, Worker, PostgreSQL, Redis, ตัวเครื่อง

**บรรทัด 7**

```yaml
global:
```

เริ่มค่าตั้งทั่วไป

**บรรทัด 8**

```yaml
  scrape_interval: 15s
```

เก็บตัวเลขทุก 15 วินาที

**บรรทัด 9**

```yaml
scrape_configs: []
```

รายการแหล่งข้อมูล (ยังว่าง)
