# `frontend/src/components/ui/ListTable.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/ui/ListTable.tsx`](../../../../../../../frontend/src/components/ui/ListTable.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ตารางรายการมาตรฐาน — ใช้ในทุกหน้าที่มีตาราง (Home, หมวดอุปกรณ์, My Request, จัดการบัญชี)
คลิกแถว (หรือกด Enter) เพื่อเปิดรายละเอียด แถวที่เปิดอยู่จะถูกไฮไลต์

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (13 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 14**

```tsx
export type ListColumn = { label: string; cls?: string }
```

นิยามคอลัมน์: ชื่อหัวคอลัมน์ และสไตล์ (ไม่บังคับ)

**บรรทัด 15**

```tsx
export type ListRow = { key: string; cells: React.ReactNode[] }
```

นิยามแถว: key (รหัสแถว) และ cells (ข้อมูลแต่ละช่อง)

**บรรทัด 17**

```tsx
type ListTableProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 18**

```tsx
  cols: ListColumn[]
```

cols — รายการคอลัมน์

**บรรทัด 19**

```tsx
  rows: ListRow[]
```

rows — รายการแถว

**บรรทัด 20–21**

```tsx
  /** แถวที่กำลังเปิดในแผงรายละเอียด (ไฮไลต์) */
  selectedKey?: string | null
```

selectedKey — รหัสแถวที่กำลังเปิด (ไฮไลต์)

**บรรทัด 22**

```tsx
  loading?: boolean
```

loading — กำลังโหลดอยู่ไหม

**บรรทัด 23**

```tsx
  onRowClick?: (key: string) => void
```

onRowClick — ทำอะไรเมื่อคลิกแถว

**บรรทัด 24**

```tsx
}
```

ปิดรายการ

**บรรทัด 26**

```tsx
/** ตารางรายการแบบที่ออกแบบไว้ (เช่น ID | Device) คลิกแถวเพื่อเปิดรายละเอียด */
```

คอมเมนต์

**บรรทัด 27**

```tsx
export default function ListTable({ cols, rows, selectedKey, loading, onRowClick }: ListTableProps) {
```

ประกาศชิ้นส่วน ListTable

**บรรทัด 28**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 29**

```tsx
    <table className="list-table">
```

เริ่มตาราง

**บรรทัด 30–38**

```tsx
      <thead>
        <tr>
          {cols.map((c) => (
            <th key={c.label} className={c.cls}>
              {c.label}
            </th>
          ))}
        </tr>
      </thead>
```

หัวตาราง: วนทุกคอลัมน์ สร้างช่องหัวพร้อมชื่อ

**บรรทัด 39**

```tsx
      <tbody>
```

เริ่มเนื้อตาราง

**บรรทัด 40**

```tsx
        {rows.length ? (
```

ถ้ามีแถว...

**บรรทัด 41**

```tsx
          rows.map((r) => (
```

วนทุกแถว

**บรรทัด 42–48**

```tsx
            <tr
              key={r.key}
              className={`row${selectedKey === r.key ? ' sel' : ''}`}
              tabIndex={0}
              onClick={() => onRowClick?.(r.key)}
              onKeyDown={(e) => e.key === 'Enter' && onRowClick?.(r.key)}
            >
```

สร้างแถว: ใส่รหัส, ใส่สไตล์ sel ถ้าเป็นแถวที่เลือก, ให้กดแป้น Tab มาถึงได้ (tabIndex), คลิกหรือกด Enter แล้วเรียก onRowClick พร้อมรหัสแถว

**บรรทัด 49–53**

```tsx
              {r.cells.map((c, i) => (
                <td key={i} className={cols[i]?.cls}>
                  {c}
                </td>
              ))}
```

วนทุกช่องในแถว สร้างช่องข้อมูล (ใช้สไตล์เดียวกับหัวคอลัมน์)

**บรรทัด 54–55**

```tsx
            </tr>
          ))
```

ปิดแถวและปิดการวน

**บรรทัด 56**

```tsx
        ) : (
```

...ถ้าไม่มีแถวเลย

**บรรทัด 57–61**

```tsx
          <tr>
            <td colSpan={cols.length} className="empty-cell">
              {loading ? 'กำลังโหลด...' : 'ไม่มีข้อมูล'}
            </td>
          </tr>
```

แสดงแถวเดียวเต็มความกว้าง: ข้อความ "กำลังโหลด..." หรือ "ไม่มีข้อมูล"

**บรรทัด 62–66**

```tsx
        )}
      </tbody>
    </table>
  )
}
```

ปิดเงื่อนไข ปิดเนื้อตาราง ปิดตาราง ปิดการส่งคืน และปิดชิ้นส่วน
