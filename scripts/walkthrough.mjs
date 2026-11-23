#!/usr/bin/env node
/*
 * สร้างเอกสาร "อธิบายโค้ดทีละบรรทัด" (docs/code-guide/walkthrough/)
 *
 * คนเขียนคำอธิบายเขียนแค่ "โน้ต" ใน docs/code-guide/walkthrough-notes/*.txt
 * สคริปต์จะดึงโค้ดจริงจากไฟล์มาวางคู่กับคำอธิบาย จึงไม่ต้องคัดลอกโค้ดเอง
 *
 * รูปแบบโน้ต:
 *   @@ frontend/src/pages/login/index.tsx        ← เริ่มไฟล์ใหม่
 *   # hash: 1a2b3c4d                              ← สคริปต์เติมให้เอง (ใช้ตรวจว่าโค้ดเปลี่ยนหลังเขียนคำอธิบาย)
 *   = คำอธิบายภาพรวมของไฟล์ (ขึ้นต้นด้วย =, หลายบรรทัดได้)
 *   1-3: คำอธิบายบรรทัด 1 ถึง 3                    ← เลขบรรทัดนับจาก "หลังคอมเมนต์คู่มือไฟล์" (บรรทัดแรกของโค้ดจริง = 1)
 *   4: คำอธิบายบรรทัด 4
 *     ต่อบรรทัดด้วยการเว้นวรรคนำหน้า
 *
 * รัน:  node scripts/walkthrough.mjs              สร้าง/อัปเดตเอกสาร + เติม hash ที่ยังไม่มี
 *       node scripts/walkthrough.mjs --check      ตรวจ: บรรทัดที่ยังไม่มีคำอธิบาย / โค้ดเปลี่ยนหลังเขียนคำอธิบาย
 *       node scripts/walkthrough.mjs --missing    แสดงรายชื่อไฟล์ที่ยังไม่มีคำอธิบาย
 *       node scripts/walkthrough.mjs --show <ไฟล์> พิมพ์โค้ดพร้อมเลขบรรทัด (ไว้ดูตอนเขียนโน้ต)
 *       node scripts/walkthrough.mjs --rehash <ไฟล์> ยืนยันว่าอัปเดตคำอธิบายแล้ว (เขียน hash ใหม่)
 */
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'

const ROOT = join(import.meta.dirname, '..')
const NOTES_DIR = join(ROOT, 'docs/code-guide/walkthrough-notes')
const OUT_DIR = join(ROOT, 'docs/code-guide/walkthrough')
const HEADER_BEGIN = 'คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs'
const HEADER_END = '── จบคู่มือไฟล์ ──'

/* ---------- อ่านโค้ด (ตัดคอมเมนต์คู่มือไฟล์ออก) ---------- */
/** คืน { lines: โค้ดจริงทีละบรรทัด, offset: จำนวนบรรทัดของหัวไฟล์ที่ตัดออก } */
function readBody(file) {
  const all = readFileSync(join(ROOT, file), 'utf8').split('\n')
  const b = all.findIndex((l) => l.includes(HEADER_BEGIN))
  if (b === -1) return { lines: trimEnd(all), offset: 0 }
  let e = all.findIndex((l, i) => i > b && l.includes(HEADER_END))
  // ปิดคอมเมนต์แบบ /* */ หรือ <!-- --> อยู่บรรทัดถัดไป
  if (/^\s*(\*\/|-->)\s*$/.test(all[e + 1] ?? '')) e++
  let start = b
  if (/^\s*(\/\*|<!--)\s*$/.test(all[b - 1] ?? '')) start = b - 1
  const lines = [...all.slice(0, start), ...all.slice(e + 1)]
  // ถ้าหัวไฟล์อยู่หลังบรรทัดแรก (shebang / doctype) บรรทัดแรกยังนับเป็น 1
  return { lines: trimEnd(lines), offset: e + 1 - start, headerAt: start }
}
const trimEnd = (lines) => (lines.at(-1) === '' ? lines.slice(0, -1) : lines)
const hashOf = (lines) => createHash('sha1').update(lines.join('\n')).digest('hex').slice(0, 10)
/** เลขบรรทัดจริงในไฟล์ (รวมหัวไฟล์) */
const realLine = (body, n) => (body.headerAt !== undefined && n > body.headerAt ? n + body.offset : n)

const LANG = { ts: 'ts', tsx: 'tsx', js: 'js', mjs: 'js', css: 'css', prisma: 'prisma', yml: 'yaml', yaml: 'yaml', sh: 'bash', sql: 'sql', conf: 'nginx', html: 'html' }
const langOf = (f) => (f.endsWith('Dockerfile') ? 'dockerfile' : f.endsWith('.env.example') ? 'bash' : (LANG[f.split('.').pop()] ?? ''))

/* ---------- อ่านโน้ต ---------- */
function parseNotes() {
  const entries = []
  if (!existsSync(NOTES_DIR)) return entries
  for (const nf of readdirSync(NOTES_DIR).filter((x) => x.endsWith('.txt')).sort()) {
    const path = join(NOTES_DIR, nf)
    const raw = readFileSync(path, 'utf8').split('\n')
    let cur = null
    let last = null
    raw.forEach((line, i) => {
      if (line.startsWith('@@ ')) {
        cur = { file: line.slice(3).trim(), notesFile: path, at: i, hash: null, summary: [], ranges: [] }
        entries.push(cur)
        last = null
      } else if (!cur || line.trim() === '' || line.startsWith('//')) {
        /* ข้าม */
      } else if (line.startsWith('# hash:')) cur.hash = line.slice(7).trim()
      else if (line.startsWith('=')) {
        cur.summary.push(line.slice(1).trim())
        last = 'summary'
      } else if (/^\d+(-\d+)?:/.test(line)) {
        const [, a, b, text] = line.match(/^(\d+)(?:-(\d+))?:\s*(.*)$/)
        cur.ranges.push({ from: +a, to: +(b ?? a), text: [text] })
        last = 'range'
      } else if (/^\s/.test(line) && last === 'range') cur.ranges.at(-1).text.push(line.trim())
      else if (/^\s/.test(line) && last === 'summary') cur.summary.push(line.trim())
      else throw new Error(`${relative(ROOT, path)}:${i + 1} อ่านไม่ออก: ${line}`)
    })
  }
  return entries
}

/* ---------- ตรวจ ---------- */
function problems(entry, body) {
  const out = []
  const n = body.lines.length
  const covered = new Array(n + 1).fill(false)
  for (const r of entry.ranges) {
    if (r.from < 1 || r.to > n || r.from > r.to) out.push(`ช่วงบรรทัด ${r.from}-${r.to} เกินจากไฟล์ (มี ${n} บรรทัด)`)
    for (let i = r.from; i <= Math.min(r.to, n); i++) covered[i] = true
  }
  const gaps = []
  for (let i = 1; i <= n; i++) if (!covered[i] && body.lines[i - 1].trim() !== '') gaps.push(i)
  if (gaps.length) out.push(`บรรทัดที่ยังไม่มีคำอธิบาย: ${compress(gaps)}`)
  if (entry.hash && entry.hash !== hashOf(body.lines)) out.push('โค้ดเปลี่ยนหลังเขียนคำอธิบาย — ตรวจคำอธิบายแล้วรัน --rehash')
  return out
}
function compress(nums) {
  const parts = []
  for (let i = 0; i < nums.length; i++) {
    let j = i
    while (j + 1 < nums.length && nums[j + 1] === nums[j] + 1) j++
    parts.push(i === j ? `${nums[i]}` : `${nums[i]}-${nums[j]}`)
    i = j
  }
  return parts.join(', ')
}

/* ---------- เขียนเอกสาร ---------- */
function render(entry, body) {
  const lang = langOf(entry.file)
  const depth = entry.file.split('/').length
  const up = '../'.repeat(depth)
  const md = [`# \`${entry.file}\``, '', `> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [\`${entry.file}\`](${up}../../${entry.file}) · [กลับหน้ารวม](${"../".repeat(depth - 1)}README.md)`, '']
  if (entry.summary.length) md.push('## ภาพรวม', '', entry.summary.join('\n'), '')
  md.push('## ทีละบรรทัด', '')
  if (body.offset) md.push(`> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (${body.offset} บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง`, '')
  for (const r of [...entry.ranges].sort((a, b) => a.from - b.from)) {
    const a = realLine(body, r.from)
    const b = realLine(body, r.to)
    md.push(`**บรรทัด ${a === b ? a : `${a}–${b}`}**`, '', '```' + lang, ...body.lines.slice(r.from - 1, r.to), '```', '', r.text.join('\n'), '')
  }
  return md.join('\n')
}

function writeIndex(entries) {
  const byDir = new Map()
  for (const e of entries) {
    const d = dirname(e.file)
    if (!byDir.has(d)) byDir.set(d, [])
    byDir.get(d).push(e)
  }
  const md = ['# อธิบายโค้ดทีละบรรทัด — หน้ารวม', '', '> สร้างโดย `node scripts/walkthrough.mjs` จากโน้ตใน `docs/code-guide/walkthrough-notes/` — อ่านภาพรวมก่อนที่ [../README.md](../README.md)', '']
  for (const [d, es] of [...byDir].sort(([a], [b]) => a.localeCompare(b))) {
    md.push(`## \`${d}/\``, '')
    for (const e of es.sort((a, b) => a.file.localeCompare(b.file))) md.push(`- [\`${e.file.split('/').pop()}\`](${e.file}.md) — ${(e.summary[0] ?? '').slice(0, 120)}`)
    md.push('')
  }
  writeFileSync(join(OUT_DIR, 'README.md'), md.join('\n'))
}

/* ---------- main ---------- */
const args = process.argv.slice(2)
if (args[0] === '--show') {
  const body = readBody(args[1])
  body.lines.forEach((l, i) => console.log(`${String(i + 1).padStart(4)}| ${l}`))
  process.exit(0)
}

const entries = parseNotes()
let bad = 0
const rehash = args[0] === '--rehash' ? args[1] : null
const stamp = new Map() // notesFile -> [{at, hash, replace}]
for (const e of entries) {
  if (!existsSync(join(ROOT, e.file))) {
    console.log(`✗ ${e.file}: ไม่พบไฟล์ (ถูกลบหรือย้าย?)`)
    bad++
    continue
  }
  const body = readBody(e.file)
  const h = hashOf(body.lines)
  if (!e.hash || e.file === rehash) {
    if (!stamp.has(e.notesFile)) stamp.set(e.notesFile, [])
    stamp.get(e.notesFile).push({ at: e.at, hash: h, replace: !!e.hash })
    e.hash = h
  }
  const p = problems(e, body)
  if (p.length) {
    bad++
    console.log(`✗ ${e.file}\n  - ${p.join('\n  - ')}`)
  }
  if (!args.includes('--check')) {
    const out = join(OUT_DIR, `${e.file}.md`)
    mkdirSync(dirname(out), { recursive: true })
    writeFileSync(out, render(e, body))
  }
}
if (!args.includes('--check')) {
  for (const [nf, list] of stamp) {
    const lines = readFileSync(nf, 'utf8').split('\n')
    for (const s of list.sort((a, b) => b.at - a.at)) {
      if (s.replace) lines[s.at + 1] = `# hash: ${s.hash}`
      else lines.splice(s.at + 1, 0, `# hash: ${s.hash}`)
    }
    writeFileSync(nf, lines.join('\n'))
  }
  mkdirSync(OUT_DIR, { recursive: true })
  writeIndex(entries)
}
/* ---------- ไฟล์โค้ดที่ยังไม่มีคำอธิบายทีละบรรทัด ---------- */
const CODE_RE = /\.(ts|tsx|js|mjs|css|prisma|ya?ml|sh|sql|conf|html)$|Dockerfile$|\.env\.example$/
const all = execFileSync('git', ['ls-files'], { cwd: ROOT, encoding: 'utf8' })
  .split('\n')
  .filter((f) => f && CODE_RE.test(f) && !f.startsWith('docs/') && !f.startsWith('scripts/') && !f.includes('/mocks/assets/') && existsSync(join(ROOT, f)))
const done = new Set(entries.map((e) => e.file))
const missing = all.filter((f) => !done.has(f))
if (args.includes('--missing')) console.log(missing.join('\n'))
console.log(`ไฟล์ที่มีคำอธิบาย: ${entries.length}/${all.length} · ยังไม่มี: ${missing.length} · มีปัญหา: ${bad}`)
if (args.includes('--check') && bad) process.exit(1)
