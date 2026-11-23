# `frontend/eslint.config.js`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/eslint.config.js`](../../../../frontend/eslint.config.js) · [กลับหน้ารวม](../README.md)

## ภาพรวม

กฎของ ESLint — เครื่องมือที่อ่านโค้ดแล้วเตือนเมื่อเขียนผิดรูปแบบหรือเสี่ยงบั๊ก (รันด้วย npm run lint)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (8 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 9**

```js
import js from '@eslint/js'
```

ดึงกฎพื้นฐานของ JavaScript ที่ ESLint แนะนำ

**บรรทัด 10**

```js
import globals from 'globals'
```

ดึงรายชื่อตัวแปรที่มีอยู่แล้วในเบราว์เซอร์ (เช่น window, document) เพื่อไม่ให้ ESLint เตือนว่าไม่รู้จัก

**บรรทัด 11**

```js
import reactHooks from 'eslint-plugin-react-hooks'
```

ดึงกฎของ React Hooks (กฎการใช้ useState / useEffect ให้ถูกวิธี)

**บรรทัด 12**

```js
import reactRefresh from 'eslint-plugin-react-refresh'
```

ดึงกฎที่ช่วยให้รีเฟรชหน้าเว็บทันทีเมื่อแก้โค้ดทำงานได้ถูกต้อง

**บรรทัด 13**

```js
import tseslint from 'typescript-eslint'
```

ดึงกฎของ TypeScript

**บรรทัด 14**

```js
import { defineConfig, globalIgnores } from 'eslint/config'
```

ดึงฟังก์ชันช่วยเขียนค่าตั้ง และฟังก์ชันกำหนดโฟลเดอร์ที่ไม่ต้องตรวจ

**บรรทัด 16**

```js
export default defineConfig([
```

เริ่มรายการค่าตั้ง

**บรรทัด 17**

```js
  globalIgnores(['dist']),
```

ไม่ต้องตรวจโฟลเดอร์ dist (ไฟล์ผลลัพธ์จากการ build ไม่ใช่โค้ดที่เขียนเอง)

**บรรทัด 18**

```js
  {
```

เริ่มชุดกฎสำหรับไฟล์โค้ด

**บรรทัด 19**

```js
    files: ['**/*.{ts,tsx}'],
```

ใช้กับทุกไฟล์ .ts และ .tsx ในทุกโฟลเดอร์

**บรรทัด 20–25**

```js
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
```

ใช้กฎสำเร็จรูป 4 ชุด: พื้นฐาน JavaScript, TypeScript, React Hooks และกฎสำหรับ Vite

**บรรทัด 26–28**

```js
    languageOptions: {
      globals: globals.browser,
    },
```

บอกว่าโค้ดทำงานในเบราว์เซอร์ จึงรู้จักตัวแปรของเบราว์เซอร์

**บรรทัด 29**

```js
    rules: {
```

เริ่มกฎที่ปรับเอง

**บรรทัด 30**

```js
      // ช่วงโครง (function เปล่า) ให้เตือนแทน error — เขียน code ครบแล้วค่อยเปลี่ยนกลับเป็น 'error'
```

คอมเมนต์: ช่วงนี้โค้ดยังเป็นโครง (ฟังก์ชันว่าง) จึงลดจาก error เป็นแค่คำเตือน

**บรรทัด 31**

```js
      '@typescript-eslint/no-unused-vars': ['warn', { args: 'none' }],
```

ตัวแปรที่ประกาศแล้วไม่ได้ใช้ ให้แค่เตือน (warn) และไม่ต้องเตือนเรื่องพารามิเตอร์ของฟังก์ชัน

**บรรทัด 32–34**

```js
    },
  },
])
```

ปิดวงเล็บของกฎ ชุดกฎ และรายการค่าตั้ง
