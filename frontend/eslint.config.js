/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   กฎตรวจคุณภาพโค้ดฝั่งหน้าเว็บ (ESLint) —
 *   เครื่องมือนี้อ่านโค้ดแล้วเตือนเมื่อเขียนผิดรูปแบบหรือเสี่ยงเกิดบั๊ก รันด้วย npm run lint
 * ── จบคู่มือไฟล์ ──
 */
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
    rules: {
      // ช่วงโครง (function เปล่า) ให้เตือนแทน error — เขียน code ครบแล้วค่อยเปลี่ยนกลับเป็น 'error'
      '@typescript-eslint/no-unused-vars': ['warn', { args: 'none' }],
    },
  },
])
