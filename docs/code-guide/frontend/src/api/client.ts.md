# `frontend/src/api/client.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/client.ts`](../../../../../frontend/src/api/client.ts) · 70 บรรทัด

## ไฟล์นี้ทำอะไร

ตัวกลางเรียก backend: ต่อ URL, ส่ง cookie, แปลง error เป็น HttpError และฟังก์ชัน get / post / patch / del / upload

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/config/env.ts`](../config/env.ts.md) — `env`
- [`frontend/src/types/api.ts`](../types/api.ts.md) — `ApiError`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/api/attachments.api.ts`](attachments.api.ts.md)
- [`frontend/src/api/auth.api.ts`](auth.api.ts.md)
- [`frontend/src/api/client-config.api.ts`](client-config.api.ts.md)
- [`frontend/src/api/dashboard.api.ts`](dashboard.api.ts.md)
- [`frontend/src/api/equipment.api.ts`](equipment.api.ts.md)
- [`frontend/src/api/inspections.api.ts`](inspections.api.ts.md)
- [`frontend/src/api/notifications.api.ts`](notifications.api.ts.md)
- [`frontend/src/api/profile.api.ts`](profile.api.ts.md)
- [`frontend/src/api/reports.api.ts`](reports.api.ts.md)
- [`frontend/src/api/settings.api.ts`](settings.api.ts.md)
- [`frontend/src/api/users.api.ts`](users.api.ts.md)
- [`frontend/src/api/work-orders.api.ts`](work-orders.api.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `HttpError`

Class · export · [บรรทัด 5](../../../../../frontend/src/api/client.ts#L5)

```ts
export class HttpError extends Error
```

error จาก backend (status = HTTP status code)

### `apiUrl`

ฟังก์ชัน · export · [บรรทัด 16](../../../../../frontend/src/api/client.ts#L16)

```ts
export function apiUrl(path: string, query?: Record<string, string | number | undefined>)
```

ต่อ path กับ VITE_API_URL — query ที่เป็น undefined / '' ไม่ใส่

### `request`

ฟังก์ชัน · export · [บรรทัด 24](../../../../../frontend/src/api/client.ts#L24)

```ts
export async function request<T>( method: string, path: string, body?: unknown, query?: Record<string, string | number | undefined>, ): Promise<T>
```

เรียก API — คืน JSON (ไม่มีเนื้อหา = null)

### `get`

ฟังก์ชัน · export · [บรรทัด 48](../../../../../frontend/src/api/client.ts#L48)

```ts
export const get = <T>(path: string, query?: Record<string, string | number | undefined>) => request<T>('GET', path, undefined, query)
```

### `post`

ฟังก์ชัน · export · [บรรทัด 49](../../../../../frontend/src/api/client.ts#L49)

```ts
export const post = <T = void>(path: string, body?: unknown) => request<T>('POST', path, body ?? {})
```

### `patch`

ฟังก์ชัน · export · [บรรทัด 50](../../../../../frontend/src/api/client.ts#L50)

```ts
export const patch = <T = void>(path: string, body?: unknown) => request<T>('PATCH', path, body ?? {})
```

### `del`

ฟังก์ชัน · export · [บรรทัด 51](../../../../../frontend/src/api/client.ts#L51)

```ts
export const del = <T = void>(path: string) => request<T>('DELETE', path)
```

### `upload`

ฟังก์ชัน · export · [บรรทัด 54](../../../../../frontend/src/api/client.ts#L54)

```ts
export function upload<T>(path: string, file: Blob, name?: string)
```

อัปโหลดไฟล์ (multipart field "file")

### `download`

ฟังก์ชัน · export · [บรรทัด 61](../../../../../frontend/src/api/client.ts#L61)

```ts
export async function download(path: string, query?: Record<string, string | number | undefined>): Promise<Blob | null>
```

ดาวน์โหลดไฟล์เป็น Blob (ไม่พบ = null)
