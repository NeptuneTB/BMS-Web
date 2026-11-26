# `frontend/src/api/client-config.api.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/client-config.api.ts`](../../../../../frontend/src/api/client-config.api.ts) · 24 บรรทัด

## ไฟล์นี้ทำอะไร

โหลดค่าตั้งจาก backend (ความยาวรหัสผ่าน ชนิด/ขนาดไฟล์) พร้อมค่าเริ่มต้นระหว่างรอโหลด

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/config/env.ts`](../config/env.ts.md) — `env`
- [`frontend/src/api/client.ts`](client.ts.md) — `get`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/hooks/useClientConfig.ts`](../hooks/useClientConfig.ts.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ClientConfig`

ชนิดข้อมูล (type) · export · [บรรทัด 5](../../../../../frontend/src/api/client-config.api.ts#L5)

```ts
export interface ClientConfig {
```

ค่าตั้งจาก .env ของ backend ที่หน้าเว็บใช้ตรวจข้อมูลก่อนส่ง (backend ตรวจซ้ำเสมอ)

### `DEFAULT_CLIENT_CONFIG`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 13](../../../../../frontend/src/api/client-config.api.ts#L13)

```ts
export const DEFAULT_CLIENT_CONFIG: ClientConfig = {
```

ค่าเริ่มต้น = ค่าเริ่มต้นใน backend/.env.example (ใช้กับข้อมูลจำลอง และระหว่างรอโหลด)

### `getClientConfig`

ฟังก์ชัน · export · [บรรทัด 20](../../../../../frontend/src/api/client-config.api.ts#L20)

```ts
export async function getClientConfig(): Promise<ClientConfig>
```
