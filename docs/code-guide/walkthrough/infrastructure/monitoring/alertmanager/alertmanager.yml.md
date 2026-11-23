# `infrastructure/monitoring/alertmanager/alertmanager.yml`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`infrastructure/monitoring/alertmanager/alertmanager.yml`](../../../../../../infrastructure/monitoring/alertmanager/alertmanager.yml) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

ค่าตั้ง Alertmanager — ส่งการแจ้งเตือนของระบบไปหาผู้ดูแลทางไหน (ยังไม่ได้เลือกช่องทาง)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (5 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 6**

```yaml
# TODO: route alert ไปช่องทางที่องค์กรอนุมัติ
```

ป้ายยังไม่ได้ทำ: ส่งไปช่องทางที่องค์กรอนุมัติ

**บรรทัด 7**

```yaml
route:
```

เริ่มเส้นทางการส่ง

**บรรทัด 8**

```yaml
  receiver: default
```

ส่งไปผู้รับชื่อ default

**บรรทัด 9**

```yaml
receivers:
```

เริ่มรายการผู้รับ

**บรรทัด 10**

```yaml
  - name: default
```

ผู้รับ default (ยังไม่ได้กำหนดว่าส่งไปที่ไหน)
