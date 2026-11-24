# `frontend/src/vite-env.d.ts`

> [หน้ารวม](../../README.md) · [โฟลเดอร์ `frontend/src/`](README.md) · ไฟล์จริง: [`frontend/src/vite-env.d.ts`](../../../../frontend/src/vite-env.d.ts)

## ไฟล์นี้ทำอะไร

ไฟล์บอก TypeScript ว่ามีค่าตั้งจาก .env ชื่ออะไรบ้าง ไม่มีโค้ดที่ทำงานจริง มีแค่คำประกาศ (ไฟล์ .d.ts = declaration)
ช่วยให้ตอนพิมพ์ import.meta.env. แล้วโปรแกรมแก้โค้ดเสนอชื่อให้ และเตือนถ้าพิมพ์ชื่อผิด

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/// <reference types="vite/client" />
```

ดึงคำประกาศมาตรฐานของ Vite มาใช้

**บรรทัด 3**

```ts
interface ImportMetaEnv {
```

เริ่มประกาศรายการค่าตั้ง (ImportMetaEnv)

**บรรทัด 4–8**

```ts
  readonly VITE_API_URL?: string
  readonly VITE_APP_NAME?: string
  readonly VITE_TIMEZONE?: string
  readonly VITE_AUTH_ENABLED?: string
  readonly VITE_USE_MOCK?: string
```

ค่าตั้งแต่ละตัว: ที่อยู่ API, ชื่อระบบ, โซนเวลา, บังคับล็อกอินไหม, ใช้ข้อมูลจำลองไหม
readonly = อ่านได้อย่างเดียว ห้ามแก้ในโค้ด / ? = อาจไม่มีค่า / string = เป็นข้อความ

**บรรทัด 9**

```ts
}
```

ปิดรายการ

**บรรทัด 11–13**

```ts
interface ImportMeta {
  readonly env: ImportMetaEnv
}
```

บอกว่า import.meta.env มีหน้าตาตามรายการด้านบน
