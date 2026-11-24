# `backend/src/integrations/file-storage/storage-key.util.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/integrations/file-storage/`](README.md) · ไฟล์จริง: [`backend/src/integrations/file-storage/storage-key.util.ts`](../../../../../../backend/src/integrations/file-storage/storage-key.util.ts)

## ไฟล์นี้ทำอะไร

ตัวช่วยสร้างชื่อเก็บไฟล์และลายนิ้วมือไฟล์ — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** สร้าง storage key ฝั่ง server (ไม่ใช้ชื่อไฟล์ผู้ใช้เป็น path) */
```

คอมเมนต์: ระบบตั้งชื่อเก็บเอง ไม่ใช้ชื่อไฟล์ที่ผู้ใช้ส่งมาเป็นที่อยู่ (กันชื่อซ้ำและกันการโจมตี)

**บรรทัด 2–4**

```ts
export function buildStorageKey(domain: string, ownerId: string, originalName: string) {
  // TODO
}
```

buildStorageKey — สร้างชื่อเก็บจากหมวดข้อมูล เจ้าของ และชื่อเดิม (ยังไม่ได้ทำ)

**บรรทัด 6**

```ts
/** คำนวณ checksum */
```

คอมเมนต์

**บรรทัด 7–9**

```ts
export function sha256(buffer: Buffer) {
  // TODO
}
```

sha256 — คำนวณลายนิ้วมือไฟล์ (ยังไม่ได้ทำ)
