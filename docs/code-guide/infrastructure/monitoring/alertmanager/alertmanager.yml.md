# `infrastructure/monitoring/alertmanager/alertmanager.yml`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `infrastructure/monitoring/alertmanager/`](README.md) · ไฟล์จริง: [`infrastructure/monitoring/alertmanager/alertmanager.yml`](../../../../../infrastructure/monitoring/alertmanager/alertmanager.yml)

## ไฟล์นี้ทำอะไร

ค่าตั้ง Alertmanager — ส่งการแจ้งเตือนของระบบไปหาผู้ดูแลทางไหน (ยังไม่ได้เลือกช่องทาง)

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```yaml
# TODO: route alert ไปช่องทางที่องค์กรอนุมัติ
```

ป้ายยังไม่ได้ทำ: ส่งไปช่องทางที่องค์กรอนุมัติ

**บรรทัด 2**

```yaml
route:
```

เริ่มเส้นทางการส่ง

**บรรทัด 3**

```yaml
  receiver: default
```

ส่งไปผู้รับชื่อ default

**บรรทัด 4**

```yaml
receivers:
```

เริ่มรายการผู้รับ

**บรรทัด 5**

```yaml
  - name: default
```

ผู้รับ default (ยังไม่ได้กำหนดว่าส่งไปที่ไหน)
