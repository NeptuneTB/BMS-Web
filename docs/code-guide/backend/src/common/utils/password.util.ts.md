# `backend/src/common/utils/password.util.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/utils/`](README.md) · ไฟล์จริง: [`backend/src/common/utils/password.util.ts`](../../../../../../backend/src/common/utils/password.util.ts) · 17 บรรทัด

## ไฟล์นี้ทำอะไร

แฮช / ตรวจรหัสผ่านด้วย bcrypt (ไม่เก็บรหัสผ่านจริง) และค่าแฮชจำลองไว้กันการเดาว่ามี username นี้หรือไม่

## เชื่อมกับไฟล์อื่น

**ใช้ไลบรารีภายนอก:** `bcrypt`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/auth/auth.service.ts`](../../modules/auth/auth.service.ts.md)
- [`backend/src/modules/users/users.service.ts`](../../modules/users/users.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `hashPassword`

ฟังก์ชัน · export · [บรรทัด 6](../../../../../../backend/src/common/utils/password.util.ts#L6)

```ts
export async function hashPassword(plain: string)
```

แฮชรหัสผ่านก่อนเก็บ (ไม่เคยเก็บรหัสผ่านจริง)

### `verifyPassword`

ฟังก์ชัน · export · [บรรทัด 11](../../../../../../backend/src/common/utils/password.util.ts#L11)

```ts
export async function verifyPassword(plain: string, hash: string)
```

เทียบรหัสผ่านกับค่าแฮช

### `DUMMY_HASH`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 16](../../../../../../backend/src/common/utils/password.util.ts#L16)

```ts
export const DUMMY_HASH = bcrypt.hashSync('dummy-password-for-timing', ROUNDS);
```

hash จำลองไว้เทียบเมื่อไม่พบ username — ให้เวลาตอบเท่ากับกรณีพบ (กันเดาว่ามีบัญชีนี้ไหม)
