# `backend/src/modules/users/users.service.spec.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/users/`](README.md) · ไฟล์จริง: [`backend/src/modules/users/users.service.spec.ts`](../../../../../../backend/src/modules/users/users.service.spec.ts) · 85 บรรทัด

## ไฟล์นี้ทำอะไร

ชุดทดสอบสิทธิ์จัดการบัญชี (Admin จัดการบัญชี Super Admin ไม่ได้, ห้ามลบ Super Admin คนสุดท้าย ฯลฯ)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../../common/auth/auth-user.ts.md) — `AuthUser`
- [`packages/shared/src/index.ts`](../../../../packages/shared/src/index.ts.md) — `defaultPermissions`
- [`backend/src/modules/users/users.service.ts`](users.service.ts.md) — `UsersService`

**ใช้ไลบรารีภายนอก:** `vitest`

**ไฟล์ที่เรียกใช้ไฟล์นี้:** ไม่มีไฟล์ไหน import โดยตรง (เป็นจุดเริ่มต้น, ไฟล์ทดสอบ หรือถูกเรียกจากเครื่องมือ)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `actor`

ฟังก์ชัน · [บรรทัด 6](../../../../../../backend/src/modules/users/users.service.spec.ts#L6)

```ts
const actor = (role: AuthUser['role']): AuthUser => ({
```

### `row`

ฟังก์ชัน · [บรรทัด 13](../../../../../../backend/src/modules/users/users.service.spec.ts#L13)

```ts
const row = (over: object = {}) => ({
```

### `setup`

ฟังก์ชัน · [บรรทัด 22](../../../../../../backend/src/modules/users/users.service.spec.ts#L22)

```ts
function setup(target = row(), otherSupers = 1)
```

### `describe('UsersService — สิทธิ์จัดการบัญชี', () => {`

ชุดทดสอบ · [บรรทัด 39](../../../../../../backend/src/modules/users/users.service.spec.ts#L39)

```ts
describe('UsersService — สิทธิ์จัดการบัญชี', () => {
```
