# `backend/src/common/utils/date.util.spec.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/utils/`](README.md) · ไฟล์จริง: [`backend/src/common/utils/date.util.spec.ts`](../../../../../../backend/src/common/utils/date.util.spec.ts) · 21 บรรทัด

## ไฟล์นี้ทำอะไร

ชุดทดสอบการคำนวณวันของรอบตรวจ (เช่น รอบรายเดือนจากวันที่ 31 ต้องไม่ล้นไปเดือนถัดไป)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/utils/date.util.ts`](date.util.ts.md) — `addInterval`, `parseYmd`, `ymd`

**ใช้ไลบรารีภายนอก:** `vitest`

**ไฟล์ที่เรียกใช้ไฟล์นี้:** ไม่มีไฟล์ไหน import โดยตรง (เป็นจุดเริ่มต้น, ไฟล์ทดสอบ หรือถูกเรียกจากเครื่องมือ)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `describe('addInterval (รอบตรวจ — นับจากวันแรกของชุด)', () => {`

ชุดทดสอบ · [บรรทัด 4](../../../../../../backend/src/common/utils/date.util.spec.ts#L4)

```ts
describe('addInterval (รอบตรวจ — นับจากวันแรกของชุด)', () => {
```
