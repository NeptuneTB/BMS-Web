# `frontend/src/types/api.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/types/`](README.md) · ไฟล์จริง: [`frontend/src/types/api.ts`](../../../../../frontend/src/types/api.ts) · 24 บรรทัด

## ไฟล์นี้ทำอะไร

ชนิดข้อมูลกลางของ API: รายการแบ่งหน้า, query มาตรฐาน, error

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/api/client.ts`](../api/client.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `Paginated`

ชนิดข้อมูล (type) · export · [บรรทัด 2](../../../../../frontend/src/types/api.ts#L2)

```ts
export interface Paginated<T> {
```

response รายการแบบแบ่งหน้า

### `ListQuery`

ชนิดข้อมูล (type) · export · [บรรทัด 8](../../../../../frontend/src/types/api.ts#L8)

```ts
export interface ListQuery {
```

query มาตรฐาน

### `ApiError`

ชนิดข้อมูล (type) · export · [บรรทัด 17](../../../../../frontend/src/types/api.ts#L17)

```ts
export interface ApiError {
```

error กลางจาก backend
