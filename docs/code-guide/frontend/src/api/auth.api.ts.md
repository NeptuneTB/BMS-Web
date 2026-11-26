# `frontend/src/api/auth.api.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/auth.api.ts`](../../../../../frontend/src/api/auth.api.ts) · 32 บรรทัด

## ไฟล์นี้ทำอะไร

เรียก API เข้าสู่ระบบ / ออกจากระบบ / ดูบัญชีที่ล็อกอินอยู่

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/user.ts`](../types/user.ts.md) — `User`
- [`frontend/src/config/env.ts`](../config/env.ts.md) — `env`
- [`frontend/src/api/mock.ts`](mock.ts.md) — `mock`
- [`frontend/src/api/client.ts`](client.ts.md) — `get`, `HttpError`, `post`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/context/AuthContext.tsx`](../context/AuthContext.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `login`

ฟังก์ชัน · export · [บรรทัด 7](../../../../../frontend/src/api/auth.api.ts#L7)

```ts
export async function login(username: string, password: string): Promise<User | null>
```

เข้าสู่ระบบ — คืนบัญชีที่ล็อกอินสำเร็จ

### `logout`

ฟังก์ชัน · export · [บรรทัด 18](../../../../../frontend/src/api/auth.api.ts#L18)

```ts
export async function logout(): Promise<void>
```

ออกจากระบบ

### `me`

ฟังก์ชัน · export · [บรรทัด 24](../../../../../frontend/src/api/auth.api.ts#L24)

```ts
export async function me(): Promise<User | null>
```

บัญชีที่ล็อกอินอยู่ (null = ยังไม่ล็อกอิน)
