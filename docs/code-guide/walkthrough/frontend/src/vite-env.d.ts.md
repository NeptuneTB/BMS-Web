# `frontend/src/vite-env.d.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/vite-env.d.ts`](../../../../../frontend/src/vite-env.d.ts) · [กลับหน้ารวม](../../README.md)

## ภาพรวม

ไฟล์บอก TypeScript ว่ามีค่าตั้งจาก .env ชื่ออะไรบ้าง ไม่มีโค้ดที่ทำงานจริง มีแค่คำประกาศ (ไฟล์ .d.ts = declaration)
ช่วยให้ตอนพิมพ์ import.meta.env. แล้วโปรแกรมแก้โค้ดเสนอชื่อให้ และเตือนถ้าพิมพ์ชื่อผิด

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
/// <reference types="vite/client" />
```

ดึงคำประกาศมาตรฐานของ Vite มาใช้

**บรรทัด 13**

```ts
interface ImportMetaEnv {
```

เริ่มประกาศรายการค่าตั้ง (ImportMetaEnv)

**บรรทัด 14–18**

```ts
  readonly VITE_API_URL?: string
  readonly VITE_APP_NAME?: string
  readonly VITE_TIMEZONE?: string
  readonly VITE_AUTH_ENABLED?: string
  readonly VITE_USE_MOCK?: string
```

ค่าตั้งแต่ละตัว: ที่อยู่ API, ชื่อระบบ, โซนเวลา, บังคับล็อกอินไหม, ใช้ข้อมูลจำลองไหม
readonly = อ่านได้อย่างเดียว ห้ามแก้ในโค้ด / ? = อาจไม่มีค่า / string = เป็นข้อความ

**บรรทัด 19**

```ts
}
```

ปิดรายการ

**บรรทัด 21–23**

```ts
interface ImportMeta {
  readonly env: ImportMetaEnv
}
```

บอกว่า import.meta.env มีหน้าตาตามรายการด้านบน
