# `packages/shared/src/validation.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `packages/shared/src/`](README.md) · ไฟล์จริง: [`packages/shared/src/validation.ts`](../../../../../packages/shared/src/validation.ts) · 17 บรรทัด

## ไฟล์นี้ทำอะไร

กฎตรวจข้อมูลที่ทั้งสองฝั่งใช้: รูปแบบวันที่ / username / S/N, ความยาวช่องของอุปกรณ์, ขีดจำกัดยืนยันอัตโนมัติและรอบตรวจ

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`packages/shared/src/index.ts`](index.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `YMD_RE`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 2](../../../../../packages/shared/src/validation.ts#L2)

```ts
export const YMD_RE = /^\d{4}-\d{2}-\d{2}$/;
```

วันที่ของงาน

### `USERNAME_RE`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 5](../../../../../packages/shared/src/validation.ts#L5)

```ts
export const USERNAME_RE = /^[A-Za-z0-9_.-]{3,50}$/;
```

Username: a-z A-Z 0-9 _ . - ยาว 3–50

### `USERNAME_HINT`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 6](../../../../../packages/shared/src/validation.ts#L6)

```ts
export const USERNAME_HINT = 'Username ต้องยาว 3–50 ตัวอักษร (a-z, 0-9, _ . -)';
```

### `EQUIPMENT_LIMITS`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 9](../../../../../packages/shared/src/validation.ts#L9)

```ts
export const EQUIPMENT_LIMITS = { model: 100, sn: 60, location: 200 } as const;
```

ส่วนที่แก้ได้ของอุปกรณ์ (Model / S/N / ตำแหน่ง)

### `SN_RE`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 11](../../../../../packages/shared/src/validation.ts#L11)

```ts
export const SN_RE = /^\S*$/;
```

S/N ห้ามมีช่องว่าง

### `MAX_AUTO_CONFIRM_HOURS`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 14](../../../../../packages/shared/src/validation.ts#L14)

```ts
export const MAX_AUTO_CONFIRM_HOURS = 24 * 90;
```

ยืนยันอัตโนมัติได้นานสุด 90 วัน (ชั่วโมง)

### `MAX_RECURRENCE_INTERVAL`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 16](../../../../../packages/shared/src/validation.ts#L16)

```ts
export const MAX_RECURRENCE_INTERVAL = 365;
```

รอบตรวจ: ทุกกี่หน่วยได้มากสุด
