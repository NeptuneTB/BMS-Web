# Runbook: outbox-failed

ระบบไม่มีผู้ให้บริการแจ้งเตือนภายนอก (แจ้งเตือนแค่กระดิ่งบนเว็บ) — งานต่อเนื่องทั้งหมดผ่านตาราง `outbox_events`:
API บันทึก event พร้อมข้อมูล → Worker ส่งเข้า BullMQ → สร้างแจ้งเตือน / รอบตรวจถัดไป

| สถานะ | ความหมาย |
|---|---|
| `PENDING` | รอส่ง (ปกติอยู่ไม่เกินไม่กี่วินาที) — ส่งไม่สำเร็จจะลองใหม่โดยเว้นนานขึ้น (`available_at`) |
| `DISPATCHED` | ส่งเข้า queue แล้ว (BullMQ ลองทำใหม่เองสูงสุด 5 ครั้ง) |
| `FAILED` | ส่งไม่สำเร็จ 10 ครั้ง หรือทำงานไม่สำเร็จครบ 5 ครั้ง — ต้องดูเอง |

## อาการ
- บางรายการไม่มีแจ้งเตือน / ไม่มีรอบถัดไป ทั้งที่ Worker ทำงาน
- log ของ worker: `event <id> (<ชนิด>) ล้มเหลว: ...`

## ตรวจสอบ
```bash
$DB -c "select status, count(*) from outbox_events group by status"
$DB -c "select id, type, attempts, left(last_error, 200), created_at, payload from outbox_events where status = 'FAILED' order by id desc limit 20"
$DB -c "select id, type, attempts, available_at from outbox_events where status = 'PENDING' order by id limit 20"
```

## แก้ไข
1. ดูสาเหตุจาก `last_error` / log ของ worker แล้วแก้ก่อน (เช่น ฐานข้อมูล / Redis ล่ม, ข้อมูลที่อ้างถึงถูกลบไปแล้ว)
2. ส่งใหม่ — handler ทุกตัวทำซ้ำได้โดยไม่เกิดผลซ้ำ:
   ```bash
   $DB -c "update outbox_events set status = 'PENDING', attempts = 0, available_at = now(), last_error = null where status = 'FAILED'"
   ```
   (หรือระบุ `and id in (...)` เฉพาะแถว)
3. event ที่ข้อมูลต้นทางถูกลบแล้ว (เช่น Request ถูกลบ) ปล่อยเป็น `FAILED` ได้ — ไม่มีผลกับระบบ

## ล้างข้อมูลเก่า (ถ้าตารางใหญ่)
```bash
$DB -c "delete from outbox_events where status = 'DISPATCHED' and dispatched_at < now() - interval '90 days'"
```
