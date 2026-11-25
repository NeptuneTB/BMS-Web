/**
 * สร้างเอกสารฐานข้อมูลจาก schema.prisma (ใช้คอมเมนต์ /// เป็นคำอธิบาย)
 * - docs/database/erd.md            — ERD (Mermaid) แสดงตาราง + PK / FK / ความสัมพันธ์
 * - docs/database/data-dictionary.md — ทุกตาราง / คอลัมน์ / ชนิด / ค่าเริ่มต้น / PK / FK / Unique / Index + enum
 *
 * รัน: npm run docs:db -w backend  (แก้ schema แล้วรันใหม่ — ห้ามแก้ไฟล์ที่สร้างด้วยมือ)
 */
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../../', import.meta.url);
const schema = readFileSync(new URL('backend/prisma/schema.prisma', root), 'utf8');

/* ---------- อ่าน schema ---------- */

interface Field {
  name: string;
  column: string;
  type: string;
  list: boolean;
  optional: boolean;
  attrs: string;
  doc: string;
  /** ช่องความสัมพันธ์ (ไม่ใช่คอลัมน์จริง) */
  relation: boolean;
}
interface Model {
  name: string;
  table: string;
  doc: string;
  fields: Field[];
  blockAttrs: string[];
}
interface Enum {
  name: string;
  doc: string;
  values: { name: string; doc: string }[];
}

const models: Model[] = [];
const enums: Enum[] = [];
const lines = schema.split('\n');
let doc: string[] = [];

for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim();
  if (line.startsWith('///')) {
    doc.push(line.slice(3).trim());
    continue;
  }
  const m = /^(model|enum)\s+(\w+)\s*\{/.exec(line);
  if (!m) {
    if (line && !line.startsWith('//')) doc = [];
    continue;
  }
  const blockDoc = doc.join(' ');
  doc = [];
  const body: string[] = [];
  for (i++; i < lines.length && lines[i].trim() !== '}'; i++) body.push(lines[i].trim());

  if (m[1] === 'enum') {
    const e: Enum = { name: m[2], doc: blockDoc, values: [] };
    let d: string[] = [];
    for (const b of body) {
      if (b.startsWith('///')) d.push(b.slice(3).trim());
      else if (/^\w+$/.test(b)) {
        e.values.push({ name: b, doc: d.join(' ') });
        d = [];
      }
    }
    enums.push(e);
    continue;
  }

  const model: Model = { name: m[2], table: m[2], doc: blockDoc, fields: [], blockAttrs: [] };
  let d: string[] = [];
  for (const b of body) {
    if (b.startsWith('///')) {
      d.push(b.slice(3).trim());
      continue;
    }
    if (!b || b.startsWith('//')) {
      d = [];
      continue;
    }
    if (b.startsWith('@@')) {
      const map = /^@@map\("([^"]+)"\)/.exec(b);
      if (map) model.table = map[1];
      else model.blockAttrs.push(b);
      continue;
    }
    const f = /^(\w+)\s+(\w+)(\[\])?(\?)?\s*(.*)$/.exec(b);
    if (!f) continue;
    const attrs = f[5].replace(/\s*\/\/.*$/, '');
    model.fields.push({
      name: f[1],
      column: /@map\("([^"]+)"\)/.exec(attrs)?.[1] ?? f[1],
      type: f[2],
      list: !!f[3],
      optional: !!f[4],
      attrs,
      doc: [...d, /\/\/\s*(.*)$/.exec(f[5])?.[1] ?? ''].filter(Boolean).join(' '),
      relation: false,
    });
    d = [];
  }
  models.push(model);
}

const modelNames = new Set(models.map((m) => m.name));
const enumNames = new Set(enums.map((e) => e.name));
for (const m of models) for (const f of m.fields) f.relation = modelNames.has(f.type);
const byName = new Map(models.map((m) => [m.name, m]));

/* ---------- ตัวช่วย ---------- */

/** ชนิดคอลัมน์ใน PostgreSQL */
function sqlType(f: Field) {
  const db = /@db\.(\w+)(\(([^)]*)\))?/.exec(f.attrs);
  if (db) return db[1] === 'Timestamptz' ? 'timestamptz' : db[1].toLowerCase() + (db[3] ? `(${db[3]})` : '');
  if (enumNames.has(f.type)) return `enum ${f.type}`;
  const t: Record<string, string> = {
    String: 'text',
    Int: 'integer',
    BigInt: 'bigint',
    Boolean: 'boolean',
    DateTime: 'timestamp(3)',
    Json: 'jsonb',
  };
  return (t[f.type] ?? f.type) + (f.list ? '[]' : '');
}

/** ค่าเริ่มต้น */
function defaultOf(f: Field) {
  const m = /@default\((.*?)\)(\s|$)/.exec(f.attrs);
  if (/@updatedAt/.test(f.attrs)) return 'เวลาที่แก้ไขล่าสุด (อัตโนมัติ)';
  if (!m) return '';
  if (m[1] === '""') return "'' (ข้อความว่าง)";
  return m[1]
    .replace('uuid()', 'uuid อัตโนมัติ')
    .replace('now()', 'เวลาปัจจุบัน')
    .replace('autoincrement()', 'เลขลำดับอัตโนมัติ');
}

/** FK ของตาราง: { column -> { table, column, onDelete } } */
function foreignKeys(m: Model) {
  const out = new Map<string, { table: string; column: string; onDelete: string; field: Field }>();
  for (const f of m.fields) {
    if (!f.relation) continue;
    const r = /@relation\(([^)]*)\)/.exec(f.attrs)?.[1];
    if (!r || !/fields:/.test(r)) continue;
    const cols = /fields:\s*\[([^\]]+)\]/.exec(r)![1].split(',').map((s) => s.trim());
    const refs = /references:\s*\[([^\]]+)\]/.exec(r)![1].split(',').map((s) => s.trim());
    const target = byName.get(f.type)!;
    const onDelete = /onDelete:\s*(\w+)/.exec(r)?.[1] ?? 'Restrict';
    cols.forEach((c, i) => {
      const col = m.fields.find((x) => x.name === c)!;
      const ref = target.fields.find((x) => x.name === refs[i])!;
      out.set(col.name, { table: target.table, column: ref.column, onDelete, field: f });
    });
  }
  return out;
}

const colName = (m: Model, field: string) => m.fields.find((f) => f.name === field)?.column ?? field;
const blockCols = (m: Model, a: string) =>
  /\[([^\]]+)\]/.exec(a)![1].split(',').map((s) => colName(m, s.trim()));
const pkCols = (m: Model) => {
  const block = m.blockAttrs.find((a) => a.startsWith('@@id'));
  return block ? blockCols(m, block) : m.fields.filter((f) => /@id\b/.test(f.attrs)).map((f) => f.column);
};
const ON_DELETE: Record<string, string> = {
  Cascade: 'ลบตาม',
  SetNull: 'ตั้งเป็น NULL',
  Restrict: 'ห้ามลบ (ยังมีข้อมูลอ้างถึง)',
};
const esc = (s: string) => s.replace(/\|/g, '\\|');

/** คำอธิบายของคอลัมน์ทั่วไปที่ไม่มีคอมเมนต์ใน schema */
function describe(f: Field, fk?: { table: string }) {
  if (f.doc) return f.doc;
  if (f.column === 'id') return 'รหัส';
  if (f.column === 'created_at') return 'เวลาที่สร้าง';
  if (f.column === 'updated_at') return 'เวลาที่แก้ไขล่าสุด';
  if (fk) return `อ้างถึง \`${fk.table}\``;
  return '';
}

/* ---------- ERD ---------- */

const erd: string[] = [
  '# ERD',
  '',
  '> สร้างจาก `backend/prisma/schema.prisma` ด้วย `npm run docs:db -w backend` — ห้ามแก้ไฟล์นี้ด้วยมือ',
  '',
  'ตารางและความสัมพันธ์ (แสดงเฉพาะ PK / FK / Unique — คอลัมน์ทั้งหมดดู `data-dictionary.md`)',
  '',
  '```mermaid',
  'erDiagram',
];
for (const m of models) {
  const fks = foreignKeys(m);
  const pk = new Set(pkCols(m));
  erd.push(`    ${m.table} {`);
  for (const f of m.fields) {
    if (f.relation) continue;
    const keys = [pk.has(f.column) && 'PK', fks.has(f.name) && 'FK', /@unique\b/.test(f.attrs) && 'UK']
      .filter(Boolean)
      .join(',');
    if (!keys) continue;
    erd.push(`        ${sqlType(f).replace(/[\s()[\]]+/g, '_').replace(/_$/, '')} ${f.column} ${keys}`);
  }
  erd.push('    }');
}
// ความสัมพันธ์: ตารางแม่ ||--o{ ตารางลูก (FK บังคับ) / |o--o{ (FK ไม่บังคับ)
for (const m of models) {
  for (const [col, fk] of foreignKeys(m)) {
    const optional = m.fields.find((f) => f.name === col)!.optional;
    erd.push(`    ${fk.table} ${optional ? '|o' : '||'}--o{ ${m.table} : "${colName(m, col)}"`);
  }
}
erd.push('```', '');
erd.push('## ข้อกำหนดที่อยู่ใน migration (ไม่แสดงใน Prisma schema)', '');
erd.push('- `attachments`: CHECK ให้มี `request_id` หรือ `work_order_id` อย่างใดอย่างหนึ่งเท่านั้น (ไฟล์แนบเป็นของ Request หรือ Work Order)');
erd.push('- `role_permissions` / `notification_rules`: ใส่ค่าตั้งต้นใน migration `schedule_workorders_notifications`');
erd.push('');
writeFileSync(new URL('docs/database/erd.md', root), erd.join('\n'));

/* ---------- Data dictionary ---------- */

const dd: string[] = [
  '# Data Dictionary',
  '',
  '> สร้างจาก `backend/prisma/schema.prisma` ด้วย `npm run docs:db -w backend` — ห้ามแก้ไฟล์นี้ด้วยมือ (แก้คำอธิบายที่คอมเมนต์ `///` ใน schema)',
  '',
  '- ฐานข้อมูล PostgreSQL, ชื่อตาราง/คอลัมน์เป็น snake_case',
  '- เวลาเป็น `timestamptz` (เก็บ UTC แสดงผล Asia/Bangkok); วันที่ของงานเป็น `date`',
  '- ไฟล์แนบไม่อยู่ในฐานข้อมูล — เก็บแค่ `storage_key` (ตัวไฟล์อยู่บน NAS)',
  '',
  '## ตาราง',
  '',
  ...models.map((m) => `- [\`${m.table}\`](#${m.table}) — ${m.doc || m.name}`),
  '',
];
for (const m of models) {
  const fks = foreignKeys(m);
  const pk = new Set(pkCols(m));
  dd.push(`## ${m.table}`, '');
  if (m.doc) dd.push(m.doc, '');
  dd.push('| คอลัมน์ | ชนิด | ว่างได้ | ค่าเริ่มต้น | คีย์ | คำอธิบาย |', '|---|---|:---:|---|---|---|');
  for (const f of m.fields) {
    if (f.relation) continue;
    const fk = fks.get(f.name);
    const key = [
      pk.has(f.column) && 'PK',
      /@unique\b/.test(f.attrs) && 'Unique',
      fk && `FK → \`${fk.table}.${fk.column}\` (ลบแม่: ${ON_DELETE[fk.onDelete] ?? fk.onDelete})`,
    ]
      .filter(Boolean)
      .join(', ');
    dd.push(
      `| \`${f.column}\` | ${sqlType(f)} | ${f.optional ? '✓' : ''} | ${esc(defaultOf(f))} | ${key} | ${esc(describe(f, fk))} |`,
    );
  }
  const extra = m.blockAttrs.filter((a) => !a.startsWith('@@id'));
  if (extra.length) {
    dd.push('', '**Unique / Index**', '');
    for (const a of extra)
      dd.push(`- ${a.startsWith('@@unique') ? 'Unique' : 'Index'} (${blockCols(m, a).map((c) => `\`${c}\``).join(', ')})`);
  }
  if (pk.size > 1) dd.push('', `PK รวม: (${[...pk].map((c) => `\`${c}\``).join(', ')})`);
  dd.push('');
}
dd.push('## Enum', '');
for (const e of enums) {
  dd.push(`### ${e.name}`, '');
  if (e.doc) dd.push(e.doc, '');
  dd.push(e.values.map((v) => `- \`${v.name}\`${v.doc ? ` — ${v.doc}` : ''}`).join('\n'), '');
}
writeFileSync(new URL('docs/database/data-dictionary.md', root), dd.join('\n'));

console.log(`ERD + data dictionary: ${models.length} ตาราง, ${enums.length} enum`);
