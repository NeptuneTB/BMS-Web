# `frontend/src/components/ui/Icon.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/ui/`](README.md) · ไฟล์จริง: [`frontend/src/components/ui/Icon.tsx`](../../../../../../frontend/src/components/ui/Icon.tsx)

## ไฟล์นี้ทำอะไร

คลังไอคอนทั้งหมดของเว็บ (วาดด้วย SVG — ภาพเวกเตอร์ที่ขยายแล้วไม่แตก) เรียกใช้ด้วยชื่อ เช่น <Icon name="bell" />
ไอคอนทุกตัววาดบนตาราง 24×24 และใช้สีเดียวกับตัวอักษรรอบ ๆ (currentColor)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/calendar/CalendarModal.tsx`](../calendar/CalendarModal.tsx.md)
- [`frontend/src/components/detail/DetailHeader.tsx`](../detail/DetailHeader.tsx.md)
- [`frontend/src/components/detail/MoreMenu.tsx`](../detail/MoreMenu.tsx.md)
- [`frontend/src/components/detail/SlidePanel.tsx`](../detail/SlidePanel.tsx.md)
- [`frontend/src/components/detail/report/DocCard.tsx`](../detail/report/DocCard.tsx.md)
- [`frontend/src/components/detail/report/ImageCard.tsx`](../detail/report/ImageCard.tsx.md)
- [`frontend/src/components/detail/report/ImageViewer.tsx`](../detail/report/ImageViewer.tsx.md)
- [`frontend/src/components/layout/NotificationBell.tsx`](../layout/NotificationBell.tsx.md)
- [`frontend/src/components/layout/Topbar.tsx`](../layout/Topbar.tsx.md)
- [`frontend/src/components/ui/Avatar.tsx`](Avatar.tsx.md)
- [`frontend/src/components/ui/Button.tsx`](Button.tsx.md)
- [`frontend/src/components/ui/Modal.tsx`](Modal.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../../pages/my-request/AddRequestForm.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
/** path ของไอคอน SVG (viewBox 0 0 24 24) */
```

คอมเมนต์

**บรรทัด 2**

```tsx
const ICONS = {
```

เริ่มรายการไอคอน (ชื่อ → รูปร่าง)

**บรรทัด 3**

```tsx
  bell: <path d="M12 2.5a1.6 1.6 0 0 0-1.6 1.6v.6C7.6 5.4 6 7.8 6 10.7v3.2l-1.8 3.1c-.4.7.1 1.5.9 1.5h13.8c.8 0 1.3-.8.9-1.5L18 13.9v-3.2c0-2.9-1.6-5.3-4.4-6v-.6A1.6 1.6 0 0 0 12 2.5zM9.6 20h4.8a2.4 2.4 0 0 1-4.8 0z" />,
```

bell — กระดิ่ง (ตัวกระดิ่งและลูกตุ้มด้านล่าง วาดด้วยเส้นทาง path)

**บรรทัด 4–10**

```tsx
  user: (
    <>
      <circle cx="12" cy="12" r="10.4" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="9.2" r="3.7" />
      <path d="M4.9 18.6c1.2-3 4-4.4 7.1-4.4s5.9 1.4 7.1 4.4a10.2 10.2 0 0 1-14.2 0z" />
    </>
  ),
```

user — ไอคอนคน: วงกลมกรอบนอก (6), หัวกลม (7), ไหล่ (8)

**บรรทัด 11–24**

```tsx
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M3.5 9.6h17M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <g fill="currentColor">
        <rect x="7" y="12" width="2" height="2" />
        <rect x="11" y="12" width="2" height="2" />
        <rect x="15" y="12" width="2" height="2" />
        <rect x="7" y="15.8" width="2" height="2" />
        <rect x="11" y="15.8" width="2" height="2" />
        <rect x="15" y="15.8" width="2" height="2" />
      </g>
    </>
  ),
```

calendar — ปฏิทิน: กรอบสี่เหลี่ยมมุมมน (13), เส้นคั่นหัวและห่วง 2 อัน (14), ช่องวันเล็ก ๆ 6 ช่อง (15-22)

**บรรทัด 25–30**

```tsx
  copy: (
    <>
      <rect x="8" y="8" width="12" height="12" rx="1.6" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M16 8V5.6A1.6 1.6 0 0 0 14.4 4H5.6A1.6 1.6 0 0 0 4 5.6v8.8A1.6 1.6 0 0 0 5.6 16H8" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </>
  ),
```

copy — คัดลอก: สี่เหลี่ยมด้านหน้า (27) และสี่เหลี่ยมด้านหลัง (28)

**บรรทัด 31**

```tsx
  chevron: <path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
```

chevron — ลูกศรชี้ลง (ใช้ในปุ่ม More)

**บรรทัด 32**

```tsx
  close: <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />,
```

close — กากบาท (ปุ่มปิด)

**บรรทัด 33–38**

```tsx
  edit: (
    <>
      <path d="M11 4H5.6A1.6 1.6 0 0 0 4 5.6v12.8A1.6 1.6 0 0 0 5.6 20h12.8a1.6 1.6 0 0 0 1.6-1.6V13" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M17.6 3.6a1.9 1.9 0 0 1 2.7 2.7L12 14.6l-3.6.9.9-3.6z" fill="currentColor" />
    </>
  ),
```

edit — ดินสอ: กรอบกระดาษ (35) และตัวดินสอ (36)

**บรรทัด 39**

```tsx
  plus: <path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
```

plus — เครื่องหมายบวก (ปุ่ม Add)

**บรรทัด 40**

```tsx
  check: <path d="M4.5 12.5l5 5 10-11" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />,
```

check — เครื่องหมายถูก (ปุ่ม Apply / Save)

**บรรทัด 41–46**

```tsx
  reset: (
    <>
      <path d="M20 12a8 8 0 1 1-2.6-5.9" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M20 3.5v4.6h-4.6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
```

reset — ลูกศรวน (ปุ่ม Reset): ส่วนโค้ง (43) และหัวลูกศร (44)

**บรรทัด 47**

```tsx
  trash: <path d="M4 7h16M9 7V4.6h6V7M6.5 7l.9 12.4h9.2L17.5 7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
```

trash — ถังขยะ (ปุ่มลบ)

**บรรทัด 48**

```tsx
  menu: <path d="M4 6.5h16M4 12h16M4 17.5h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
```

menu — ขีด 3 ขีด (ปุ่มเมนูบนจอเล็ก)

**บรรทัด 49**

```tsx
  left: <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />,
```

left — ลูกศรซ้าย (เดือนก่อนในปฏิทิน)

**บรรทัด 50**

```tsx
  right: <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />,
```

right — ลูกศรขวา (เดือนถัดไป)

**บรรทัด 51**

```tsx
}
```

ปิดรายการ

**บรรทัด 53**

```tsx
export type IconName = keyof typeof ICONS
```

IconName — ชื่อไอคอนที่มีในรายการ ใช้กันพิมพ์ชื่อผิด

**บรรทัด 55–58**

```tsx
type IconProps = {
  name: IconName
  size?: number
}
```

ไอคอนรับค่า name (ชื่อ) และ size (ขนาด ไม่ใส่ก็ได้)

**บรรทัด 60**

```tsx
/** ไอคอน SVG ตามชื่อ */
```

คอมเมนต์

**บรรทัด 61**

```tsx
export default function Icon({ name, size = 18 }: IconProps) {
```

ประกาศชิ้นส่วน Icon (ขนาดเริ่มต้น 18 พิกเซล)

**บรรทัด 62**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 63**

```tsx
    <span className="ico" style={{ width: size, height: size }}>
```

กล่องครอบไอคอน กำหนดกว้าง/สูงตามขนาด

**บรรทัด 64**

```tsx
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
```

เริ่มภาพ SVG ขนาดตามที่กำหนด ใช้สีตามตัวอักษร (aria-hidden = โปรแกรมอ่านหน้าจอไม่ต้องอ่านไอคอน)

**บรรทัด 65**

```tsx
        {ICONS[name]}
```

วาดรูปร่างของไอคอนตามชื่อที่ขอ

**บรรทัด 66–69**

```tsx
      </svg>
    </span>
  )
}
```

ปิดภาพ ปิดกล่อง ปิดการส่งคืน และปิดชิ้นส่วน
