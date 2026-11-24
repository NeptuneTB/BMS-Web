# `frontend/src/components/ui/ListTable.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/ui/`](README.md) · ไฟล์จริง: [`frontend/src/components/ui/ListTable.tsx`](../../../../../../frontend/src/components/ui/ListTable.tsx)

## ไฟล์นี้ทำอะไร

ตารางรายการมาตรฐาน — ใช้ในทุกหน้าที่มีตาราง (Home, หมวดอุปกรณ์, My Request, จัดการบัญชี)
คลิกแถว (หรือกด Enter) เพื่อเปิดรายละเอียด แถวที่เปิดอยู่จะถูกไฮไลต์

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/category/CategoryPage.tsx`](../../pages/category/CategoryPage.tsx.md)
- [`frontend/src/pages/home/UpcomingList.tsx`](../../pages/home/UpcomingList.tsx.md)
- [`frontend/src/pages/manage/ManageAccountsPage.tsx`](../../pages/manage/ManageAccountsPage.tsx.md)
- [`frontend/src/pages/my-request/index.tsx`](../../pages/my-request/index.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
export type ListColumn = { label: string; cls?: string }
```

นิยามคอลัมน์: ชื่อหัวคอลัมน์ และสไตล์ (ไม่บังคับ)

**บรรทัด 2**

```tsx
export type ListRow = { key: string; cells: React.ReactNode[] }
```

นิยามแถว: key (รหัสแถว) และ cells (ข้อมูลแต่ละช่อง)

**บรรทัด 4**

```tsx
type ListTableProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 5**

```tsx
  cols: ListColumn[]
```

cols — รายการคอลัมน์

**บรรทัด 6**

```tsx
  rows: ListRow[]
```

rows — รายการแถว

**บรรทัด 7–8**

```tsx
  /** แถวที่กำลังเปิดในแผงรายละเอียด (ไฮไลต์) */
  selectedKey?: string | null
```

selectedKey — รหัสแถวที่กำลังเปิด (ไฮไลต์)

**บรรทัด 9**

```tsx
  loading?: boolean
```

loading — กำลังโหลดอยู่ไหม

**บรรทัด 10**

```tsx
  onRowClick?: (key: string) => void
```

onRowClick — ทำอะไรเมื่อคลิกแถว

**บรรทัด 11**

```tsx
}
```

ปิดรายการ

**บรรทัด 13**

```tsx
/** ตารางรายการแบบที่ออกแบบไว้ (เช่น ID | Device) คลิกแถวเพื่อเปิดรายละเอียด */
```

คอมเมนต์

**บรรทัด 14**

```tsx
export default function ListTable({ cols, rows, selectedKey, loading, onRowClick }: ListTableProps) {
```

ประกาศชิ้นส่วน ListTable

**บรรทัด 15**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 16**

```tsx
    <table className="list-table">
```

เริ่มตาราง

**บรรทัด 17–25**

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

**บรรทัด 26**

```tsx
      <tbody>
```

เริ่มเนื้อตาราง

**บรรทัด 27**

```tsx
        {rows.length ? (
```

ถ้ามีแถว...

**บรรทัด 28**

```tsx
          rows.map((r) => (
```

วนทุกแถว

**บรรทัด 29–35**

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

**บรรทัด 36–40**

```tsx
              {r.cells.map((c, i) => (
                <td key={i} className={cols[i]?.cls}>
                  {c}
                </td>
              ))}
```

วนทุกช่องในแถว สร้างช่องข้อมูล (ใช้สไตล์เดียวกับหัวคอลัมน์)

**บรรทัด 41–42**

```tsx
            </tr>
          ))
```

ปิดแถวและปิดการวน

**บรรทัด 43**

```tsx
        ) : (
```

...ถ้าไม่มีแถวเลย

**บรรทัด 44–48**

```tsx
          <tr>
            <td colSpan={cols.length} className="empty-cell">
              {loading ? 'กำลังโหลด...' : 'ไม่มีข้อมูล'}
            </td>
          </tr>
```

แสดงแถวเดียวเต็มความกว้าง: ข้อความ "กำลังโหลด..." หรือ "ไม่มีข้อมูล"

**บรรทัด 49–53**

```tsx
        )}
      </tbody>
    </table>
  )
}
```

ปิดเงื่อนไข ปิดเนื้อตาราง ปิดตาราง ปิดการส่งคืน และปิดชิ้นส่วน
