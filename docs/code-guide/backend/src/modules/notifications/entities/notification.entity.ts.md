# `backend/src/modules/notifications/entities/notification.entity.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/notifications/entities/`](README.md) · ไฟล์จริง: [`backend/src/modules/notifications/entities/notification.entity.ts`](../../../../../../../backend/src/modules/notifications/entities/notification.entity.ts)

## ไฟล์นี้ทำอะไร

รูปร่างข้อมูลของ "การแจ้งเตือน (กระดิ่ง)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** รายการแจ้งเตือน (คำนวณจากงานที่ใกล้ถึง/เลยกำหนด) */
```

คอมเมนต์: รายการแจ้งเตือน (คำนวณจากงานที่ใกล้ถึง/เลยกำหนด)

**บรรทัด 2**

```ts
export interface NotificationItem {
```

เริ่มประกาศ รูปร่างข้อมูล NotificationItem และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 3**

```ts
  recordId: string;
```

recordId — รหัส Request (ข้อความ)

**บรรทัด 4**

```ts
  deviceId: string;
```

deviceId — รหัสอุปกรณ์ (ข้อความ)

**บรรทัด 5**

```ts
  date: string;
```

date — วันที่ (ข้อความ)

**บรรทัด 6**

```ts
  diff: number; // จำนวนวันจากวันนี้ (ลบ = เลยกำหนด)
```

diff — ช่อง diff (ตัวเลข) — จำนวนวันจากวันนี้ (ลบ = เลยกำหนด)

**บรรทัด 7**

```ts
  urgent: boolean; // <= 7 วัน
```

urgent — ช่อง urgent (จริง/เท็จ) — <= 7 วัน

**บรรทัด 8**

```ts
}
```

ปิด class / รูปร่างข้อมูล
