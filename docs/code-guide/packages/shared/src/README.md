# `packages/shared/src/`

[หน้ารวม](../../../README.md) · [โฟลเดอร์แม่](../README.md)

โค้ดของ @bms/shared (build เป็น dist/ อัตโนมัติตอน npm install)

## ไฟล์

| ไฟล์ | ทำอะไร |
|---|---|
| [`demo.ts`](demo.ts.md) | บัญชีทดสอบสำหรับเครื่องพัฒนาเท่านั้น (ใช้ทั้ง seed ของ backend และข้อมูลจำลองของหน้าเว็บ) — import แยกที่ @bms/shared/demo |
| [`devices.ts`](devices.ts.md) | รายการอุปกรณ์ 17 ตัว หมวด ตัวเลือก Service และโครงฟอร์มตรวจไฟฟ้า (หม้อแปลง / MDB / HV) — ข้อมูลชุดเดียวที่ทั้งสองฝั่งใช้ |
| [`index.ts`](index.ts.md) | จุดรวมของ @bms/shared: ส่งต่อทุกอย่างจาก devices / labels / permissions / validation |
| [`labels.ts`](labels.ts.md) | ข้อความไทยของบทบาท / สถานะ Request / สถานะและความเร่งด่วนของ Work Order / รอบตรวจ และชื่อหมวด / อุปกรณ์ — ใช้ทั้งหน้าเว็บและรายงาน |
| [`permissions.ts`](permissions.ts.md) | รายการสิทธิ์ทั้งหมด คำอธิบาย สิทธิ์ตั้งต้นของแต่ละบทบาท สิทธิ์ที่ล็อกไว้ และบทบาทที่จัดการบัญชีได้ |
| [`validation.ts`](validation.ts.md) | กฎตรวจข้อมูลที่ทั้งสองฝั่งใช้: รูปแบบวันที่ / username / S/N, ความยาวช่องของอุปกรณ์, ขีดจำกัดยืนยันอัตโนมัติและรอบตรวจ |
