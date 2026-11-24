# `frontend/eslint.config.js`

> [หน้ารวม](../README.md) · [โฟลเดอร์ `frontend/`](README.md) · ไฟล์จริง: [`frontend/eslint.config.js`](../../../frontend/eslint.config.js)

## ไฟล์นี้ทำอะไร

กฎของ ESLint — เครื่องมือที่อ่านโค้ดแล้วเตือนเมื่อเขียนผิดรูปแบบหรือเสี่ยงบั๊ก (รันด้วย npm run lint)

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```js
import js from '@eslint/js'
```

ดึงกฎพื้นฐานของ JavaScript ที่ ESLint แนะนำ

**บรรทัด 2**

```js
import globals from 'globals'
```

ดึงรายชื่อตัวแปรที่มีอยู่แล้วในเบราว์เซอร์ (เช่น window, document) เพื่อไม่ให้ ESLint เตือนว่าไม่รู้จัก

**บรรทัด 3**

```js
import reactHooks from 'eslint-plugin-react-hooks'
```

ดึงกฎของ React Hooks (กฎการใช้ useState / useEffect ให้ถูกวิธี)

**บรรทัด 4**

```js
import reactRefresh from 'eslint-plugin-react-refresh'
```

ดึงกฎที่ช่วยให้รีเฟรชหน้าเว็บทันทีเมื่อแก้โค้ดทำงานได้ถูกต้อง

**บรรทัด 5**

```js
import tseslint from 'typescript-eslint'
```

ดึงกฎของ TypeScript

**บรรทัด 6**

```js
import { defineConfig, globalIgnores } from 'eslint/config'
```

ดึงฟังก์ชันช่วยเขียนค่าตั้ง และฟังก์ชันกำหนดโฟลเดอร์ที่ไม่ต้องตรวจ

**บรรทัด 8**

```js
export default defineConfig([
```

เริ่มรายการค่าตั้ง

**บรรทัด 9**

```js
  globalIgnores(['dist']),
```

ไม่ต้องตรวจโฟลเดอร์ dist (ไฟล์ผลลัพธ์จากการ build ไม่ใช่โค้ดที่เขียนเอง)

**บรรทัด 10**

```js
  {
```

เริ่มชุดกฎสำหรับไฟล์โค้ด

**บรรทัด 11**

```js
    files: ['**/*.{ts,tsx}'],
```

ใช้กับทุกไฟล์ .ts และ .tsx ในทุกโฟลเดอร์

**บรรทัด 12–17**

```js
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
```

ใช้กฎสำเร็จรูป 4 ชุด: พื้นฐาน JavaScript, TypeScript, React Hooks และกฎสำหรับ Vite

**บรรทัด 18–20**

```js
    languageOptions: {
      globals: globals.browser,
    },
```

บอกว่าโค้ดทำงานในเบราว์เซอร์ จึงรู้จักตัวแปรของเบราว์เซอร์

**บรรทัด 21**

```js
    rules: {
```

เริ่มกฎที่ปรับเอง

**บรรทัด 22**

```js
      // ช่วงโครง (function เปล่า) ให้เตือนแทน error — เขียน code ครบแล้วค่อยเปลี่ยนกลับเป็น 'error'
```

คอมเมนต์: ช่วงนี้โค้ดยังเป็นโครง (ฟังก์ชันว่าง) จึงลดจาก error เป็นแค่คำเตือน

**บรรทัด 23**

```js
      '@typescript-eslint/no-unused-vars': ['warn', { args: 'none' }],
```

ตัวแปรที่ประกาศแล้วไม่ได้ใช้ ให้แค่เตือน (warn) และไม่ต้องเตือนเรื่องพารามิเตอร์ของฟังก์ชัน

**บรรทัด 24–26**

```js
    },
  },
])
```

ปิดวงเล็บของกฎ ชุดกฎ และรายการค่าตั้ง
