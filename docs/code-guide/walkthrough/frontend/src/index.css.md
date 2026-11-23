# `frontend/src/index.css`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/index.css`](../../../../../frontend/src/index.css) · [กลับหน้ารวม](../../README.md)

## ภาพรวม

สไตล์ (หน้าตา) ของทุกหน้าในเว็บ ยกมาจาก mockup — สี ขนาดตัวอักษร ระยะห่าง ตาราง ปุ่ม แผง ปฏิทิน ฯลฯ
วิธีอ่าน CSS: แต่ละ "กฎ" มีรูปแบบ  ตัวเลือก { คุณสมบัติ: ค่า; ... }
ตัวเลือก (selector) บอกว่ากฎนี้ใช้กับอะไร เช่น .btn = ทุกอย่างที่มี className="btn", .btn:hover = ตอนเอาเมาส์ชี้, .a .b = .b ที่อยู่ใน .a
บรรทัดข้างในคือการตั้งค่าหน้าตาทีละอย่าง เช่น color = สีตัวอักษร, background = สีพื้น, padding = ระยะห่างด้านใน, margin = ระยะห่างด้านนอก,
font-size = ขนาดตัวอักษร, display: flex/grid = จัดเรียงลูก ๆ เป็นแถว/ตาราง, position: fixed/sticky = ลอยค้างกับหน้าจอ, z-index = ชั้นซ้อน (มากอยู่บน)
var(--ชื่อ) = ใช้ค่าจาก styles/variables.css
คำอธิบายด้านล่างจึงอธิบาย "ทีละกฎ" (หนึ่งกฎ = ตัวเลือก + บรรทัดค่าข้างใน + วงเล็บปิด) ว่าทำให้อะไรหน้าตาเป็นอย่างไร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (11 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 12–15**

```css
/* =====================================================================
   index.css — สไตล์ทั้งหมดของหน้าเว็บ (ยกมาจาก mockup css/style.css)
   ตัวแปรสี/ขนาดอยู่ที่ styles/variables.css
   ===================================================================== */
```

คอมเมนต์หัวไฟล์

**บรรทัด 16–18**

```css
* {
  box-sizing: border-box;
}
```

* (ทุกอย่าง) — นับขนาดกล่องรวมขอบและระยะด้านในแล้ว (คำนวณขนาดง่ายขึ้น)

**บรรทัด 19–21**

```css
[hidden] {
  display: none !important;
}
```

[hidden] — สิ่งที่สั่งซ่อน ให้ซ่อนจริงเสมอ

**บรรทัด 22–24**

```css
html, body {
  margin: 0;
}
```

html, body — ไม่มีระยะขอบรอบหน้า

**บรรทัด 25–32**

```css
body {
  font-family: var(--font);
  color: var(--ink);
  background: #fff;
  font-size: 17px;
  line-height: 1.4;
  -webkit-font-smoothing: antialiased;
}
```

body — ฟอนต์จาก variables.css, ตัวอักษรสีดำ, พื้นขาว, ขนาด 17px, ระยะบรรทัด 1.4 เท่า, ทำให้ตัวอักษรเรียบ

**บรรทัด 33–35**

```css
h1, h2, h3, p {
  margin: 0;
}
```

หัวข้อและย่อหน้า — ไม่มีระยะขอบเริ่มต้นของเบราว์เซอร์

**บรรทัด 36–38**

```css
button {
  font-family: inherit;
}
```

ปุ่ม — ใช้ฟอนต์เดียวกับหน้า

**บรรทัด 39–41**

```css
.grow {
  flex: 1;
}
```

.grow — ยืดเต็มพื้นที่ที่เหลือ (ใช้ดันของไปชิดขวา/ล่าง)

**บรรทัด 42–44**

```css
.muted {
  color: var(--muted);
}
```

.muted — ตัวอักษรสีเทา (ข้อความรอง)

**บรรทัด 45–50**

```css
.ico {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
}
```

.ico — กล่องไอคอน จัดไอคอนไว้กลาง ไม่ยืดไม่หด

**บรรทัด 51–53**

```css
.ico svg {
  display: block;
}
```

.ico svg — ภาพไอคอนเป็นกล่อง (ไม่มีช่องว่างใต้ภาพ)

**บรรทัด 55**

```css
/* ---------- โครงหน้า ---------- */
```

คอมเมนต์หัวกลุ่มโครงหน้า

**บรรทัด 56–60**

```css
.shell {
  display: grid;
  grid-template-columns: var(--sidebar-w) minmax(0, 1fr);
  min-height: 100vh;
}
```

.shell — โครงทั้งหน้าเป็นตาราง 2 คอลัมน์: เมนูซ้าย (กว้างตาม --sidebar-w) + ส่วนขวาที่เหลือ สูงอย่างน้อยเต็มจอ

**บรรทัด 61–71**

```css
.sidebar {
  position: sticky;
  top: 0;
  height: 100vh;
  background: #fff;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  padding-bottom: 28px;
  z-index: 50;
}
```

.sidebar — เมนูซ้ายค้างอยู่กับที่เมื่อเลื่อนหน้า สูงเต็มจอ พื้นขาว เรียงของจากบนลงล่าง เลื่อนได้ถ้ายาวเกิน

**บรรทัด 72–78**

```css
.brand {
  font-size: clamp(26px, 2.35vw, 34px);
  font-weight: 800;
  line-height: 1.16;
  padding: 36px 24px 0 31px;
  letter-spacing: -0.01em;
}
```

.brand — ชื่อระบบตัวใหญ่หนา (ขนาดปรับตามจอ 26–34px)

**บรรทัด 79–83**

```css
.brand-line {
  border: 0;
  border-top: 3px solid #000;
  margin: 30px 16px 31px;
}
```

.brand-line — เส้นดำหนา 3px ใต้ชื่อระบบ

**บรรทัด 84–87**

```css
.nav {
  display: flex;
  flex-direction: column;
}
```

.nav — กลุ่มเมนู เรียงจากบนลงล่าง

**บรรทัด 88–95**

```css
.nav-item {
  display: block;
  padding: 14px 31px;
  font-size: clamp(16px, 1.5vw, 20px);
  color: #000;
  text-decoration: none;
  line-height: 1.3;
}
```

.nav-item — รายการเมนู: ระยะด้านใน ขนาดตัวอักษรปรับตามจอ สีดำ ไม่มีขีดเส้นใต้

**บรรทัด 96–98**

```css
.nav-item:hover {
  background: #f4f4f4;
}
```

.nav-item:hover — เอาเมาส์ชี้ พื้นเทาอ่อน

**บรรทัด 99–101**

```css
.nav-item.active {
  background: var(--nav-active);
}
```

.nav-item.active — เมนูของหน้าที่เปิดอยู่ พื้นเทา

**บรรทัด 102–104**

```css
.nav-item.bottom {
  margin-top: 4px;
}
```

.nav-item.bottom — เมนู My Request ด้านล่าง เว้นระยะด้านบนเล็กน้อย

**บรรทัด 105–111**

```css
.nav-sep {
  padding: 22px 31px 6px;
  font-size: 13px;
  color: #777;
  text-transform: uppercase;
  letter-spacing: 0.09em;
}
```

.nav-sep — หัวข้อคั่น "ADMIN" ตัวเล็ก สีเทา ตัวพิมพ์ใหญ่ เว้นระยะห่างตัวอักษร

**บรรทัด 112–116**

```css
.main {
  min-width: 0;
  display: flex;
  flex-direction: column;
}
```

.main — ส่วนขวา (แถบบน + เนื้อหา) เรียงจากบนลงล่าง

**บรรทัด 117–127**

```css
.topbar {
  height: var(--topbar-h);
  background: var(--blue);
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 0 22px;
  position: sticky;
  top: 0;
  z-index: 40;
}
```

.topbar — แถบบนสีม่วง สูงตาม --topbar-h ค้างอยู่ด้านบนเมื่อเลื่อน ของข้างในเรียงเป็นแถวห่างกัน 20px

**บรรทัด 128–139**

```css
.tb-btn {
  background: none;
  border: 0;
  color: #fff;
  cursor: pointer;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  border-radius: 50%;
}
```

.tb-btn — ปุ่มบนแถบบน: ไม่มีพื้นไม่มีขอบ ไอคอนสีขาว ทรงกลม

**บรรทัด 140–142**

```css
.tb-btn:hover {
  background: rgba(255, 255, 255, 0.22);
}
```

.tb-btn:hover — เอาเมาส์ชี้ มีพื้นขาวจาง ๆ

**บรรทัด 143–146**

```css
.tb-btn.burger {
  display: none;
  border-radius: 6px;
}
```

.tb-btn.burger — ปุ่มเมนูขีด 3 ขีด ซ่อนไว้ (แสดงเฉพาะจอเล็ก ดูท้ายไฟล์)

**บรรทัด 147–151**

```css
.tb-btn.profile {
  width: 56px;
  height: 56px;
  padding: 0;
}
```

.tb-btn.profile — ปุ่มรูปโปรไฟล์ขนาด 56×56

**บรรทัด 152–157**

```css
.avatar-img {
  border-radius: 50%;
  object-fit: cover;
  display: block;
  border: 2px solid #fff;
}
```

.avatar-img — รูปโปรไฟล์ทรงกลม ตัดรูปให้เต็มวง มีขอบขาว

**บรรทัด 158–160**

```css
.avatar-ico {
  display: inline-flex;
}
```

.avatar-ico — กล่องไอคอนคน (กรณีไม่มีรูป)

**บรรทัด 161–177**

```css
.bell-badge {
  position: absolute;
  top: -2px;
  right: -4px;
  background: #e5172b;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  min-width: 20px;
  height: 20px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  padding: 0 5px;
  border: 2px solid var(--blue);
  line-height: 1;
}
```

.bell-badge — วงกลมแดงตัวเลขบนกระดิ่ง: วางมุมขวาบนของกระดิ่ง ตัวเลขขาวหนา ขอบสีม่วงตัดกับแถบ

**บรรทัด 178–182**

```css
.view {
  background: var(--bg);
  padding: 22px 20px 20px 19px;
  min-height: calc(100vh - var(--topbar-h));
}
```

.view — พื้นที่เนื้อหา พื้นสีเทา เว้นขอบรอบ สูงอย่างน้อยเต็มจอหักแถบบน

**บรรทัด 183–187**

```css
.card {
  background: #fff;
  min-height: calc(100vh - var(--topbar-h) - 42px);
  padding: 24px 18px 28px;
}
```

.card — การ์ดขาวที่วางเนื้อหาของแต่ละหน้า

**บรรทัด 188–193**

```css
.page-title {
  font-size: 30px;
  font-weight: 800;
  padding: 2px 19px 14px;
  letter-spacing: -0.01em;
}
```

.page-title — หัวข้อหน้า ตัวใหญ่ 30px หนา

**บรรทัด 194–197**

```css
.page-sub {
  color: var(--muted);
  font-size: 17px;
}
```

.page-sub — ข้อความรองใต้หัวข้อ สีเทา

**บรรทัด 198–202**

```css
.sub-title {
  font-size: 22px;
  font-weight: 700;
  margin: 26px 19px 12px;
}
```

.sub-title — หัวข้อย่อย 22px หนา

**บรรทัด 203–208**

```css
.title-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding-right: 2px;
}
```

.title-row — แถวหัวข้อหน้า + ปุ่ม Add แยกซ้าย-ขวา

**บรรทัด 209–211**

```css
.add-btn {
  margin-top: 4px;
}
```

.add-btn — ปุ่ม Add เลื่อนลงเล็กน้อยให้ตรงแนวหัวข้อ

**บรรทัด 213**

```css
/* ---------- ปุ่ม ---------- */
```

คอมเมนต์หัวกลุ่มปุ่ม

**บรรทัด 214–228**

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: #fff;
  border: 1px solid #444;
  border-radius: 3px;
  padding: 7px 15px;
  font-size: 17px;
  color: #000;
  cursor: pointer;
  line-height: 1.2;
  white-space: nowrap;
}
```

.btn — ปุ่มมาตรฐาน: พื้นขาว ขอบเทาเข้ม มุมมนเล็กน้อย ไอคอนกับข้อความห่าง 8px ไม่ตัดบรรทัด

**บรรทัด 229–231**

```css
.btn:hover {
  background: #f3f3f3;
}
```

.btn:hover — เอาเมาส์ชี้ พื้นเทาอ่อน

**บรรทัด 232–235**

```css
.btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
```

.btn:disabled — ปุ่มที่กดไม่ได้ จางลงและเมาส์เป็นรูปห้าม

**บรรทัด 236–239**

```css
.btn.small {
  padding: 5px 12px;
  font-size: 14px;
}
```

.btn.small — ปุ่มเล็ก

**บรรทัด 240–244**

```css
.btn.primary {
  background: var(--blue);
  border-color: var(--blue);
  color: #fff;
}
```

.btn.primary — ปุ่มหลัก พื้นม่วง ตัวอักษรขาว

**บรรทัด 245–247**

```css
.btn.primary:hover {
  background: var(--blue-dark);
}
```

.btn.primary:hover — เอาเมาส์ชี้ ม่วงเข้มขึ้น

**บรรทัด 248–255**

```css
.btn.blue {
  background: var(--blue);
  border-color: var(--blue);
  color: #fff;
  padding: 11px 22px;
  font-size: 16px;
  border-radius: 2px;
}
```

.btn.blue — ปุ่มใหญ่สีม่วง (ใช้ในหน้า Login / My Account)

**บรรทัด 256–258**

```css
.btn.blue:hover {
  background: var(--blue-dark);
}
```

.btn.blue:hover — ม่วงเข้มขึ้น

**บรรทัด 259–263**

```css
.btn.danger {
  background: #c62828;
  border-color: #c62828;
  color: #fff;
}
```

.btn.danger — ปุ่มอันตราย พื้นแดง ตัวอักษรขาว

**บรรทัด 264–272**

```css
.icon-btn {
  background: none;
  border: 0;
  cursor: pointer;
  color: inherit;
  padding: 6px;
  border-radius: 6px;
  display: inline-flex;
}
```

.icon-btn — ปุ่มที่มีแต่ไอคอน ไม่มีพื้นไม่มีขอบ

**บรรทัด 273–275**

```css
.icon-btn:hover {
  background: rgba(0, 0, 0, 0.07);
}
```

.icon-btn:hover — พื้นเทาจาง ๆ

**บรรทัด 276–285**

```css
.lnk,
.lnk-btn {
  color: #1a56d6;
  text-decoration: none;
  cursor: pointer;
  font-size: 13px;
  background: none;
  border: 0;
  padding: 0;
}
```

.lnk, .lnk-btn — ลิงก์/ปุ่มแบบตัวอักษรสีน้ำเงินเล็ก (เช่น Download, View)

**บรรทัด 286–289**

```css
.lnk:hover,
.lnk-btn:hover {
  text-decoration: underline;
}
```

เอาเมาส์ชี้ลิงก์ มีขีดเส้นใต้

**บรรทัด 290–295**

```css
.split {
  display: inline-flex;
  border: 1px solid #444;
  border-radius: 3px;
  background: #fff;
}
```

.split — ปุ่มสองส่วน (More + ลูกศร) มีกรอบเดียวกัน

**บรรทัด 296–299**

```css
.split-l {
  padding: 7px 12px;
  font-size: 17px;
}
```

.split-l — ส่วนข้อความ More

**บรรทัด 300–308**

```css
.split-r {
  border: 0;
  border-left: 1px solid #444;
  background: none;
  padding: 0 9px;
  cursor: pointer;
  display: flex;
  align-items: center;
}
```

.split-r — ส่วนลูกศร มีเส้นคั่นด้านซ้าย กดได้

**บรรทัด 309–311**

```css
.split-r:hover {
  background: #eee;
}
```

.split-r:hover — พื้นเทาอ่อน

**บรรทัด 313**

```css
/* ---------- ตารางรายการ (ID | Device) ---------- */
```

คอมเมนต์หัวกลุ่มตารางรายการ

**บรรทัด 314–319**

```css
.list-table {
  width: calc(100% - 36px);
  margin: 0 18px;
  border-collapse: collapse;
  border-top: 2px solid #000;
}
```

.list-table — ตารางรายการ: กว้างเกือบเต็มการ์ด เส้นขอบชิดกัน เส้นดำหนาด้านบน

**บรรทัด 320–327**

```css
.list-table th {
  font-size: 23px;
  font-weight: 500;
  padding: 14px 10px;
  border-bottom: 1px solid #555;
  text-align: center;
  position: relative;
}
```

.list-table th — หัวคอลัมน์ ตัวใหญ่ 23px จัดกลาง เส้นใต้

**บรรทัด 328–335**

```css
.list-table th.c-id::after {
  content: "";
  position: absolute;
  right: 0;
  top: 10px;
  bottom: 10px;
  border-right: 1px solid #aaa;
}
```

เส้นคั่นแนวตั้งบาง ๆ ทางขวาของหัวคอลัมน์ ID

**บรรทัด 336–342**

```css
.list-table td {
  padding: 0 12px;
  height: 78px;
  border-bottom: 1px solid #c9c9c9;
  text-align: center;
  font-size: 20px;
}
```

.list-table td — ช่องข้อมูล สูง 78px จัดกลาง ตัว 20px เส้นใต้สีเทา

**บรรทัด 343–345**

```css
.list-table .c-id {
  width: 96px;
}
```

.c-id — คอลัมน์ ID กว้าง 96px

**บรรทัด 346–348**

```css
.list-table .c-narrow {
  width: 150px;
}
```

.c-narrow — คอลัมน์แคบ 150px

**บรรทัด 349–351**

```css
.list-table .c-mid {
  width: 170px;
}
```

.c-mid — คอลัมน์กลาง 170px

**บรรทัด 352–355**

```css
.list-table .empty-cell {
  color: var(--muted);
  font-size: 17px;
}
```

.empty-cell — ข้อความ "ไม่มีข้อมูล / กำลังโหลด" สีเทา

**บรรทัด 356–358**

```css
tr.row {
  cursor: pointer;
}
```

tr.row — แถวที่กดได้ เมาส์เป็นรูปมือ

**บรรทัด 359–361**

```css
tr.row:hover td {
  background: #f4f4f4;
}
```

เอาเมาส์ชี้แถว พื้นเทาอ่อน

**บรรทัด 362–364**

```css
tr.row.sel td {
  background: #e5e5e5;
}
```

tr.row.sel — แถวที่เปิดอยู่ พื้นเทาเข้มกว่า

**บรรทัด 365–368**

```css
tr.row:focus-visible {
  outline: 2px solid var(--blue);
  outline-offset: -2px;
}
```

แถวที่เลือกด้วยแป้นพิมพ์ มีกรอบสีม่วง (ช่วยคนที่ใช้แป้นพิมพ์แทนเมาส์)

**บรรทัด 370**

```css
/* ---------- Home ---------- */
```

คอมเมนต์หัวกลุ่ม Home

**บรรทัด 371–377**

```css
.home-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 0 19px 14px;
}
```

.home-bar — แถบด้านบนหน้า Home ข้อความซ้าย ปุ่มปฏิทินขวา

**บรรทัด 378–381**

```css
.home-hint {
  color: var(--muted);
  font-size: 16px;
}
```

.home-hint — ข้อความ "ศูนย์ควบคุมอาคาร" สีเทา

**บรรทัด 382–385**

```css
.cal-main {
  padding: 8px 16px;
  font-size: 17px;
}
```

.cal-main — ปุ่ม "ปฏิทินรวม"

**บรรทัด 386–392**

```css
.hero {
  display: block;
  width: calc(100% - 38px);
  max-width: 892px;
  margin: 4px auto 18px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.15);
}
```

.hero — รูปอาคาร กว้างไม่เกิน 892px อยู่กลาง มีเงาบาง ๆ

**บรรทัด 393–396**

```css
.home .list-table td {
  font-size: 17px;
  height: 58px;
}
```

ตารางในหน้า Home แถวเตี้ยกว่าและตัวเล็กกว่าหน้าอื่น

**บรรทัด 397–399**

```css
.home .list-table th {
  font-size: 18px;
}
```

หัวตารางในหน้า Home ตัวเล็กลง

**บรรทัด 401**

```css
/* ---------- แผงสไลด์ด้านขวา ---------- */
```

คอมเมนต์หัวกลุ่มแผงสไลด์ด้านขวา

**บรรทัด 402–416**

```css
.panel {
  position: fixed;
  top: var(--topbar-h);
  right: 0;
  bottom: 0;
  width: min(881px, calc(100vw - var(--sidebar-w) - 28px));
  background: #fff;
  z-index: 45;
  display: flex;
  flex-direction: column;
  box-shadow: -34px 0 60px -12px rgba(0, 0, 0, 0.22);
  transform: translateX(104%);
  transition: transform 0.24s ease;
  border-left: 1px solid #d8d8d8;
}
```

.panel — แผงด้านขวา: ลอยค้างกับจอ (ใต้แถบบนถึงล่างสุด) กว้างไม่เกิน 881px ไม่ทับเมนูซ้าย มีเงาด้านซ้าย
ตั้งต้นเลื่อนออกไปนอกจอทางขวา (translateX 104%) และเลื่อนเข้า-ออกแบบนุ่มนวลใน 0.24 วินาที

**บรรทัด 417–419**

```css
.panel.open {
  transform: none;
}
```

.panel.open — เมื่อเปิด เลื่อนกลับเข้ามาในจอ

**บรรทัด 420–428**

```css
.panel-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 22px 10px 32px;
  border-bottom: 1px solid #ddd;
  min-height: 60px;
  flex: none;
}
```

.panel-head — หัวแผง เรียงของเป็นแถว เส้นคั่นด้านล่าง สูงอย่างน้อย 60px

**บรรทัด 429–437**

```css
.p-date {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 24px;
  font-weight: 500;
  letter-spacing: 0.01em;
  min-width: 0;
}
```

.p-date — วันที่ในหัวแผง ตัวใหญ่ 24px

**บรรทัด 438–442**

```css
.p-date span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
```

ข้อความวันที่/ชื่อที่ยาวเกิน ตัดเป็น "..." ไม่ขึ้นบรรทัดใหม่

**บรรทัด 443–445**

```css
.p-spacer {
  flex: 1;
}
```

.p-spacer — ช่องว่างยืดได้ในหัวแผง

**บรรทัด 446–448**

```css
.icon-btn.x {
  padding: 4px;
}
```

.icon-btn.x — ปุ่มปิดแผง ระยะด้านในน้อยลง

**บรรทัด 449–453**

```css
.panel-body {
  overflow-y: auto;
  flex: 1;
  padding: 6px 28px 60px 26px;
}
```

.panel-body — เนื้อหาแผง เลื่อนขึ้นลงได้เอง (หัวแผงไม่เลื่อนตาม)

**บรรทัด 454–458**

```css
.p-devname {
  margin: 12px 4px 0;
  color: var(--muted);
  font-size: 15px;
}
```

.p-devname — บรรทัด "หมวด · ชื่ออุปกรณ์" สีเทาตัวเล็ก

**บรรทัด 459–461**

```css
.sec {
  margin-top: 10px;
}
```

.sec — ส่วนในแผง เว้นระยะด้านบน

**บรรทัด 462–470**

```css
.sec-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  border-bottom: 1px solid #ccc;
  padding: 14px 4px 10px;
  margin-bottom: 26px;
}
```

.sec-head — หัวส่วน ชื่อซ้าย ปุ่มขวา มีเส้นใต้

**บรรทัด 471–475**

```css
.sec-head h2 {
  font-size: 30px;
  font-weight: 800;
  letter-spacing: -0.01em;
}
```

.sec-head h2 — ชื่อส่วน ตัวใหญ่ 30px หนา

**บรรทัด 476–479**

```css
.sec-actions {
  display: flex;
  gap: 8px;
}
```

.sec-actions — กลุ่มปุ่มในหัวส่วน ห่างกัน 8px

**บรรทัด 480–483**

```css
.sec-actions .btn {
  padding: 5px 14px;
  font-size: 17px;
}
```

ปุ่มในหัวส่วน ขนาดกะทัดรัด

**บรรทัด 484–491**

```css
.empty {
  padding: 60px 20px;
  text-align: center;
  color: var(--muted);
  display: grid;
  gap: 18px;
  justify-items: center;
}
```

.empty — กล่องข้อความ "ไม่มีข้อมูล / กำลังโหลด" อยู่กลาง สีเทา

**บรรทัด 493**

```css
/* ตารางข้อมูล (ช่องซ้ายเทา ช่องขวาขาว) */
```

คอมเมนต์หัวกลุ่มตารางข้อมูล (ช่องซ้ายเทา ช่องขวาขาว)

**บรรทัด 494–500**

```css
.kv {
  table-layout: fixed;
  width: calc(100% - 12px);
  margin: 0 6px 26px;
  border-collapse: collapse;
  border: 1px solid #333;
}
```

.kv — ตารางหัวข้อ:ค่า กว้างเกือบเต็มแผง ขอบเข้ม คอลัมน์กว้างคงที่

**บรรทัด 501–508**

```css
.kv th,
.kv td {
  border-bottom: 1px solid #c4c4c4;
  padding: 7px 16px;
  text-align: left;
  font-size: 17px;
  vertical-align: middle;
}
```

ช่องของตาราง .kv — เส้นใต้สีเทา ระยะด้านใน ชิดซ้าย ตัว 17px จัดกลางแนวตั้ง

**บรรทัด 509–512**

```css
.kv tr:last-child th,
.kv tr:last-child td {
  border-bottom: 0;
}
```

แถวสุดท้ายไม่มีเส้นใต้ (ใช้ขอบตารางแทน)

**บรรทัด 513–518**

```css
.kv th {
  width: 49.5%;
  background: var(--label);
  font-weight: 400;
  border-right: 1px solid #c4c4c4;
}
```

.kv th — ช่องซ้าย (ชื่อหัวข้อ) กว้างครึ่งหนึ่ง พื้นเทา มีเส้นคั่นขวา

**บรรทัด 519–522**

```css
.kv td {
  background: #fff;
  word-break: break-word;
}
```

.kv td — ช่องขวา (ค่า) พื้นขาว คำยาวตัดขึ้นบรรทัดใหม่ได้

**บรรทัด 523–528**

```css
.kv tr.tall td,
.kv tr.tall th {
  height: 80px;
  vertical-align: top;
  padding-top: 8px;
}
```

แถวสูง (tall) — สูง 80px ชิดบน (ใช้กับช่องรายละเอียด)

**บรรทัด 529–532**

```css
.kv tr.sigrow td,
.kv tr.sigrow th {
  height: 66px;
}
```

แถวลายเซ็น (sigrow) — สูง 66px

**บรรทัด 533–535**

```css
.pre {
  white-space: pre-wrap;
}
```

.pre — คงการขึ้นบรรทัดใหม่ตามที่พิมพ์ไว้

**บรรทัด 536–540**

```css
.detail-line {
  display: flex;
  gap: 2px 34px;
  flex-wrap: wrap;
}
```

.detail-line — แถว Model / S/N วางเคียงกัน ขึ้นบรรทัดใหม่ได้ถ้าที่ไม่พอ

**บรรทัด 541–545**

```css
.sig-img {
  max-height: 58px;
  max-width: 220px;
  display: block;
}
```

.sig-img — รูปลายเซ็น สูงไม่เกิน 58px กว้างไม่เกิน 220px

**บรรทัด 546–550**

```css
.inline2 {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}
```

.inline2 — ช่องกรอก Model และ S/N เคียงกัน

**บรรทัด 551–555**

```css
.inline2 label {
  display: flex;
  align-items: center;
  gap: 8px;
}
```

ป้ายชื่อในกลุ่มนั้นวางคู่กับช่องกรอกในแถวเดียว

**บรรทัด 556–560**

```css
.kv .in {
  padding: 6px 10px;
  border: 1px solid #aaa;
  font-size: 16px;
}
```

ช่องกรอกในตาราง .kv ขนาดเล็กลง

**บรรทัด 561–565**

```css
.kv .in.mini {
  width: 130px;
  display: inline-block;
  padding: 3px 8px;
}
```

.in.mini — ช่องกรอกจิ๋วกว้าง 130px (ค่าโอห์ม / ช่องอื่นๆ)

**บรรทัด 566–569**

```css
.kv textarea.in {
  resize: vertical;
  min-height: 84px;
}
```

กล่องข้อความหลายบรรทัดในตาราง ยืดความสูงได้ สูงอย่างน้อย 84px

**บรรทัด 571**

```css
/* ช่องเซ็นชื่อ */
```

คอมเมนต์หัวกลุ่มช่องเซ็นชื่อ

**บรรทัด 572–580**

```css
.sig-canvas {
  width: 100%;
  max-width: 440px;
  display: block;
  border: 1px dashed #8a8a8a;
  background: #fff;
  touch-action: none;
  cursor: crosshair;
}
```

.sig-canvas — ผืนเซ็นชื่อ กว้างไม่เกิน 440px ขอบเส้นประ ปิดการเลื่อนหน้าด้วยนิ้วบนผืน (ให้วาดได้) เมาส์เป็นกากบาท

**บรรทัด 581–589**

```css
.sig-tools {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-top: 6px;
  max-width: 440px;
  font-size: 14px;
}
```

.sig-tools — แถบใต้ผืนเซ็น: ข้อความซ้าย ปุ่ม Clear ขวา

**บรรทัด 591**

```css
/* ตาราง Inspection (หม้อแปลง / MDB / แรงสูง) */
```

คอมเมนต์หัวกลุ่มตารางแบบฟอร์มตรวจไฟฟ้า

**บรรทัด 592–595**

```css
.insp-table th.k {
  font-size: 16px;
  padding: 6px 14px;
}
```

ช่องชื่อหัวข้อในแบบฟอร์ม ตัว 16px

**บรรทัด 596–598**

```css
.insp-table td.vals {
  padding: 6px 10px;
}
```

ช่องค่าในแบบฟอร์ม

**บรรทัด 599–605**

```css
.k-flex {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}
```

.k-flex — ชื่อหัวข้อซ้าย ช่องเสริม (มีอุปกรณ์) ขวา

**บรรทัด 606–608**

```css
.insp.lvl1 .k-flex {
  padding-left: 4px;
}
```

หัวข้อระดับ 1 เยื้องเข้า 4px

**บรรทัด 609–611**

```css
.insp.lvl2 .k-flex {
  padding-left: 28px;
}
```

หัวข้อระดับ 2 เยื้องเข้า 28px

**บรรทัด 612–614**

```css
.insp.hdr th.k {
  font-weight: 600;
}
```

หัวข้อใหญ่ ตัวหนา

**บรรทัด 615–617**

```css
.insp.hdr td {
  background: #fafafa;
}
```

ช่องค่าของหัวข้อใหญ่ พื้นเทาอ่อนมาก

**บรรทัด 618–622**

```css
.pair {
  display: flex;
  justify-content: space-around;
  gap: 16px;
}
```

.pair — ช่องติ๊ก "ปกติ / ต้องปรับปรุง" วางเว้นระยะเท่ากัน

**บรรทัด 623–630**

```css
.chk {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 15px;
  cursor: pointer;
  white-space: nowrap;
}
```

.chk — ช่องติ๊กพร้อมข้อความ

**บรรทัด 631–636**

```css
.chk input,
.inst {
  width: 17px;
  height: 17px;
  accent-color: #1a56d6;
}
```

ขนาดช่องติ๊ก 17px สีน้ำเงิน

**บรรทัด 637–641**

```css
.chk input:disabled,
.inst:disabled {
  opacity: 1;
  cursor: default;
}
```

ช่องติ๊กที่กดไม่ได้ (โหมดอ่าน) ยังแสดงชัดเหมือนปกติ ไม่จาง

**บรรทัด 642–647**

```css
.opts {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 22px;
  justify-content: center;
}
```

.opts — กลุ่มตัวเลือก เรียงเป็นแถว ขึ้นบรรทัดใหม่ได้ จัดกลาง

**บรรทัด 648–653**

```css
.opts.cols2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  justify-items: start;
  padding-left: 36px;
}
```

.opts.cols2 — กลุ่มตัวเลือกแบบ 2 คอลัมน์

**บรรทัด 654–658**

```css
.ohm {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
```

.ohm — ช่องกรอกค่าโอห์มพร้อมหน่วย Ω

**บรรทัด 660**

```css
/* Report : รูป + เอกสาร */
```

คอมเมนต์หัวกลุ่มส่วน Report

**บรรทัด 661–663**

```css
.report .sec-head {
  margin-bottom: 14px;
}
```

หัวส่วน Report เว้นระยะด้านล่างน้อยลง

**บรรทัด 664–669**

```css
.att-card {
  border: 1px solid #ddd;
  padding: 14px 14px 12px;
  margin: 12px 6px 14px;
  border-radius: 2px;
}
```

.att-card — การ์ด Images / Documents มีขอบบาง

**บรรทัด 670–675**

```css
.att-head {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 12px;
}
```

.att-head — หัวการ์ด ชื่อ จำนวน และลิงก์ดาวน์โหลดทั้งหมด

**บรรทัด 676–679**

```css
.att-head b {
  font-size: 16px;
  font-weight: 700;
}
```

ชื่อการ์ดตัวหนา

**บรรทัด 680–683**

```css
.att-head small {
  font-size: 12px;
  color: #666;
}
```

จำนวนไฟล์ตัวเล็กสีเทา

**บรรทัด 684–686**

```css
.att-head .right {
  margin-left: auto;
}
```

ลิงก์ดาวน์โหลดทั้งหมดชิดขวา

**บรรทัด 687–691**

```css
.img-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}
```

.img-grid — ตารางรูป 3 คอลัมน์ ห่างกัน 14px

**บรรทัด 692–695**

```css
.img-item {
  margin: 0;
  min-width: 0;
}
```

.img-item — กล่องรูป 1 รูป

**บรรทัด 696–698**

```css
.thumb-wrap {
  position: relative;
}
```

.thumb-wrap — กรอบรูปย่อ (ให้ปุ่มลบวางทับมุมได้)

**บรรทัด 699–707**

```css
.thumb {
  width: 100%;
  height: 92px;
  object-fit: cover;
  border-radius: 6px;
  cursor: zoom-in;
  background: #e9e9e9;
  display: block;
}
```

.thumb — รูปย่อสูง 92px ตัดให้เต็มกรอบ มุมมน เมาส์เป็นแว่นขยาย

**บรรทัด 708–714**

```css
.img-item figcaption {
  font-size: 13px;
  margin-top: 8px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
```

ชื่อไฟล์ใต้รูป ตัวเล็ก ยาวเกินตัดเป็น "..."

**บรรทัด 715–721**

```css
.img-meta {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: #777;
  margin-top: 5px;
}
```

.img-meta — บรรทัดนามสกุล·ขนาด และลิงก์ View

**บรรทัด 722–725**

```css
.pad {
  padding: 10px 2px;
  font-size: 14px;
}
```

.pad — ข้อความ "ยังไม่มีรูป/เอกสาร"

**บรรทัด 726–741**

```css
.att-del {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 0;
  background: rgba(0, 0, 0, 0.62);
  color: #fff;
  display: grid;
  place-items: center;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.15s;
}
```

.att-del — ปุ่มลบกลมสีดำโปร่งใสที่มุมรูป ซ่อนไว้ (โปร่งใส 100%)

**บรรทัด 742–745**

```css
.thumb-wrap:hover .att-del,
.att-del:focus {
  opacity: 1;
}
```

เอาเมาส์ชี้รูป หรือเลือกด้วยแป้นพิมพ์ ปุ่มลบจึงปรากฏ

**บรรทัด 746–752**

```css
.doc-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 9px 0;
  border-top: 1px solid #eee;
}
```

.doc-row — แถวเอกสาร เรียงเป็นแถว มีเส้นคั่นด้านบน

**บรรทัด 753–755**

```css
.doc-row:first-child {
  border-top: 0;
}
```

แถวแรกไม่มีเส้นคั่น

**บรรทัด 756–767**

```css
.ftype {
  width: 44px;
  height: 38px;
  border-radius: 6px;
  display: grid;
  place-items: center;
  font-size: 10px;
  font-weight: 800;
  background: #eee;
  color: #555;
  flex: none;
}
```

.ftype — ป้ายชนิดไฟล์ ขนาด 44×38 มุมมน ตัวอักษรเล็กหนา

**บรรทัด 768–771**

```css
.ft-pdf {
  background: #fdeaea;
  color: #c0392b;
}
```

ป้าย PDF สีแดง

**บรรทัด 772–777**

```css
.ft-xlsx,
.ft-xls,
.ft-csv {
  background: #e4f5ea;
  color: #1e8449;
}
```

ป้าย Excel / CSV สีเขียว

**บรรทัด 778–782**

```css
.ft-docx,
.ft-doc {
  background: #e6eefc;
  color: #2456c9;
}
```

ป้าย Word สีน้ำเงิน

**บรรทัด 783–786**

```css
.doc-name {
  min-width: 0;
  flex: 1;
}
```

.doc-name — ส่วนชื่อเอกสาร ยืดเต็มที่เหลือ

**บรรทัด 787–792**

```css
.doc-name div {
  font-size: 14px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
```

ชื่อเอกสาร ยาวเกินตัดเป็น "..."

**บรรทัด 793–796**

```css
.doc-name small {
  font-size: 11px;
  color: #777;
}
```

บรรทัดนามสกุล·ขนาด ตัวเล็กสีเทา

**บรรทัด 797–801**

```css
.doc-btns {
  display: flex;
  align-items: center;
  gap: 12px;
}
```

.doc-btns — กลุ่มปุ่ม Open / Download / ลบ

**บรรทัด 802–808**

```css
.doc-btns .att-del {
  position: static;
  opacity: 0.8;
  background: #888;
  width: 24px;
  height: 24px;
}
```

ปุ่มลบในแถวเอกสาร แสดงตลอด (ไม่ซ่อน) สีเทา

**บรรทัด 810**

```css
/* ---------- ฟอร์ม ---------- */
```

คอมเมนต์หัวกลุ่มฟอร์ม

**บรรทัด 811–820**

```css
.in {
  font: inherit;
  font-size: 17px;
  padding: 10px 12px;
  border: 1px solid #9a9a9a;
  background: #fff;
  border-radius: 2px;
  width: 100%;
  color: #000;
}
```

.in — ช่องกรอกมาตรฐาน: ฟอนต์เดียวกับหน้า ขอบเทา เต็มความกว้าง

**บรรทัด 821–825**

```css
.in:focus {
  outline: 2px solid var(--blue);
  outline-offset: -1px;
  border-color: var(--blue);
}
```

ช่องกรอกที่กำลังพิมพ์ มีกรอบสีม่วง

**บรรทัด 826–832**

```css
.in.gray {
  background: #f0f0f0;
  border: 0;
  border-bottom: 1px solid #777;
  border-radius: 0;
  font-size: 18px;
}
```

.in.gray — ช่องกรอกแบบพื้นเทา มีแค่เส้นใต้ (ใช้ในฟอร์มเพิ่ม Request / เพิ่มบัญชี)

**บรรทัด 833–835**

```css
.in.wide {
  max-width: 580px;
}
```

.in.wide — ช่องกรอกกว้างไม่เกิน 580px

**บรรทัด 836–839**

```css
.in:disabled {
  background: #fafafa;
  color: #222;
}
```

ช่องกรอกที่แก้ไม่ได้ พื้นเทาอ่อนมาก

**บรรทัด 840–842**

```css
textarea.in {
  resize: vertical;
}
```

กล่องข้อความหลายบรรทัด ยืดความสูงได้

**บรรทัด 843–847**

```css
.fld {
  display: block;
  font-size: 16px;
  margin: 0 0 20px;
}
```

.fld — ป้ายชื่อ + ช่องกรอก (แบบซ้อนบนล่าง) เว้นระยะด้านล่าง

**บรรทัด 848–851**

```css
.fld .in {
  display: block;
  margin-top: 8px;
}
```

ช่องกรอกในป้ายชื่อ อยู่ใต้ข้อความ ห่าง 8px

**บรรทัด 852–858**

```css
.form-grid {
  display: grid;
  grid-template-columns: 230px minmax(0, 400px);
  gap: 24px 22px;
  padding: 34px 40px 40px;
  align-items: start;
}
```

.form-grid — ฟอร์มแบบ 2 คอลัมน์: ป้ายชื่อซ้ายกว้าง 230px ช่องกรอกขวากว้างไม่เกิน 400px

**บรรทัด 859–863**

```css
.f-label {
  font-size: 24px;
  font-weight: 700;
  padding-top: 4px;
}
```

.f-label — ป้ายชื่อในฟอร์ม ตัวใหญ่หนา

**บรรทัด 864–866**

```css
.req {
  color: #e00000;
}
```

.req — ดอกจันช่องบังคับ สีแดง

**บรรทัด 867–872**

```css
.f-actions {
  grid-column: 1 / -1;
  display: flex;
  gap: 12px;
  padding-top: 18px;
}
```

.f-actions — แถวปุ่มท้ายฟอร์ม กินเต็ม 2 คอลัมน์

**บรรทัด 873–878**

```css
.form-err {
  color: #c62828;
  font-size: 15px;
  min-height: 22px;
  margin-bottom: 8px;
}
```

.form-err — ข้อความผิดพลาดสีแดง (จองความสูงไว้ หน้าไม่กระโดดเมื่อข้อความโผล่)

**บรรทัด 879–882**

```css
.form-col {
  display: grid;
  gap: 12px;
}
```

.form-col — กล่องเรียงบนลงล่าง ห่างกัน 12px

**บรรทัด 883–887**

```css
.hint {
  color: var(--muted);
  font-size: 15px;
  margin: 4px 0 14px;
}
```

.hint — ข้อความแนะนำสีเทา

**บรรทัด 889**

```css
/* ---------- My Account ---------- */
```

คอมเมนต์หัวกลุ่ม My Account

**บรรทัด 890–892**

```css
.acc {
  padding: 34px 36px 40px;
}
```

.acc — การ์ดหน้า My Account ระยะด้านในกว้างขึ้น

**บรรทัด 893–896**

```css
.acc .page-title {
  padding-left: 0;
  font-size: 34px;
}
```

หัวข้อหน้าในหน้า My Account ตัว 34px ชิดซ้าย

**บรรทัด 897–899**

```css
.acc .sub-title {
  margin-left: 0;
}
```

หัวข้อย่อยชิดซ้าย

**บรรทัด 900–903**

```css
.sub-title.s {
  font-size: 21px;
  margin: 18px 0 6px;
}
```

.sub-title.s — หัวข้อย่อยขนาดเล็กลง

**บรรทัด 904–908**

```css
hr.thin {
  border: 0;
  border-top: 1px solid #ddd;
  margin: 14px 0 18px;
}
```

hr.thin — เส้นคั่นบางสีเทา

**บรรทัด 909–914**

```css
.acc-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
```

.acc-row — แถวหัวข้อซ้าย ปุ่มขวา

**บรรทัด 915–921**

```css
.acc-info-wrap {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 280px;
  gap: 24px;
  align-items: start;
  padding: 14px 0 34px;
}
```

.acc-info-wrap — ข้อมูลซ้าย รูปโปรไฟล์ขวา (กว้าง 280px)

**บรรทัด 922–927**

```css
.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px 40px;
  padding-top: 14px;
}
```

.info-grid — ข้อมูลส่วนตัวแบบ 2 คอลัมน์

**บรรทัด 928–931**

```css
.info-l {
  font-size: 14px;
  color: #555;
}
```

.info-l — ชื่อหัวข้อข้อมูล ตัวเล็กสีเทา

**บรรทัด 932–936**

```css
.info-v {
  font-size: 18px;
  margin-top: 12px;
  min-height: 26px;
}
```

.info-v — ค่าข้อมูล ตัว 18px

**บรรทัด 937–940**

```css
.avatar-big {
  display: grid;
  place-items: center;
}
```

.avatar-big — กล่องรูปโปรไฟล์ใหญ่ อยู่กลาง

**บรรทัด 941–943**

```css
.avatar-big .avatar-img {
  border: 0;
}
```

รูปใหญ่ไม่มีขอบขาว

**บรรทัด 944–946**

```css
.avatar-big.clickable {
  cursor: pointer;
}
```

รูปที่กดเปลี่ยนได้ เมาส์เป็นรูปมือ

**บรรทัด 947–949**

```css
.avatar-big.clickable:hover {
  opacity: 0.8;
}
```

เอาเมาส์ชี้ รูปจางลงเล็กน้อย

**บรรทัด 950–956**

```css
.edit-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 280px;
  gap: 24px;
  padding: 10px 0 26px;
  align-items: start;
}
```

.edit-grid — ฟอร์มแก้โปรไฟล์: ช่องกรอกซ้าย รูปขวา

**บรรทัด 957–961**

```css
.edit-fields {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 24px;
}
```

.edit-fields — ช่องกรอกแบบ 2 คอลัมน์

**บรรทัด 962–967**

```css
.acc-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 8px;
}
```

.acc-actions — แถวปุ่มชิดขวา

**บรรทัด 968–971**

```css
.demo-reset {
  margin-top: 36px;
  opacity: 0.85;
}
```

.demo-reset — สไตล์ปุ่มล้างข้อมูลทดสอบของ mockup เดิม (ปุ่มถูกตัดออกแล้ว ไม่ได้ใช้)

**บรรทัด 973**

```css
/* ---------- สถานะ (Badge) ---------- */
```

คอมเมนต์หัวกลุ่มป้ายสถานะ

**บรรทัด 974–981**

```css
.badge {
  display: inline-block;
  padding: 3px 12px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
}
```

.badge — ป้ายสถานะทรงแคปซูล ตัวเล็กหนา

**บรรทัด 982–985**

```css
.st-pending {
  background: #fff1cf;
  color: #8a5a00;
}
```

.st-pending — รอดำเนินการ: พื้นเหลืองอ่อน ตัวน้ำตาล

**บรรทัด 986–989**

```css
.st-progress {
  background: #dbeeff;
  color: #0a5cb0;
}
```

.st-progress — กำลังดำเนินการ: พื้นฟ้าอ่อน ตัวน้ำเงิน

**บรรทัด 990–993**

```css
.st-done {
  background: #d9f4e1;
  color: #17703a;
}
```

.st-done — เสร็จสิ้น: พื้นเขียวอ่อน ตัวเขียว

**บรรทัด 994–997**

```css
.st-cancel {
  background: #eee;
  color: #666;
}
```

.st-cancel — ยกเลิก: พื้นเทา ตัวเทา

**บรรทัด 999**

```css
/* ---------- ปฏิทิน (ป๊อปอัพเต็มด้านขวาของ Sidebar) ---------- */
```

คอมเมนต์หัวกลุ่มปฏิทิน

**บรรทัด 1000–1011**

```css
.cal-overlay {
  position: fixed;
  left: var(--sidebar-w);
  top: 0;
  right: 0;
  bottom: 0;
  background: #fff;
  z-index: 60;
  display: flex;
  flex-direction: column;
  animation: calIn 0.18s ease;
}
```

.cal-overlay — ปฏิทินเต็มจอด้านขวาของเมนูซ้าย พื้นขาว อยู่ชั้นบน โผล่ด้วยภาพเคลื่อนไหว calIn

**บรรทัด 1012–1021**

```css
@keyframes calIn {
  from {
    opacity: 0;
    transform: translateX(24px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
```

@keyframes calIn — ภาพเคลื่อนไหว: เริ่มโปร่งใสและเยื้องขวา 24px แล้วค่อย ๆ ชัดเข้าที่

**บรรทัด 1022–1032**

```css
.cal-head {
  background: var(--blue);
  color: #fff;
  min-height: var(--topbar-h);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 10px 22px;
  flex-wrap: wrap;
}
```

.cal-head — หัวปฏิทินสีม่วง ตัวอักษรขาว สูงเท่าแถบบน

**บรรทัด 1033–1037**

```css
.cal-head-l {
  display: flex;
  align-items: center;
  gap: 14px;
}
```

.cal-head-l — ฝั่งซ้ายของหัว (ไอคอน + ชื่อ)

**บรรทัด 1038–1041**

```css
.cal-scope {
  font-size: 24px;
  font-weight: 800;
}
```

.cal-scope — ชื่อปฏิทิน ตัวใหญ่หนา

**บรรทัด 1042–1044**

```css
.cal-sub {
  font-size: 14px;
}
```

.cal-sub — คำอธิบายขอบเขต ตัวเล็ก

**บรรทัด 1045–1049**

```css
.cal-nav {
  display: flex;
  align-items: center;
  gap: 8px;
}
```

.cal-nav — กลุ่มปุ่มเลื่อนเดือน

**บรรทัด 1050–1052**

```css
.cal-nav .btn.small {
  background: #fff;
}
```

ปุ่ม "วันนี้" พื้นขาว

**บรรทัด 1053–1058**

```css
.cal-title {
  font-size: 24px;
  font-weight: 700;
  min-width: 190px;
  text-align: center;
}
```

.cal-title — ชื่อเดือนและปี ตัวใหญ่ กว้างคงที่ (ปุ่มไม่ขยับเมื่อชื่อเดือนยาวไม่เท่ากัน)

**บรรทัด 1059–1061**

```css
.icon-btn.close {
  margin-left: 8px;
}
```

ปุ่มปิดปฏิทิน เว้นระยะซ้าย

**บรรทัด 1062–1068**

```css
.cal-body {
  flex: 1;
  padding: 18px 20px 20px;
  background: var(--bg);
  min-height: 0;
  display: flex;
}
```

.cal-body — พื้นที่ใต้หัว พื้นเทา

**บรรทัด 1069–1078**

```css
.cal-grid {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  grid-template-rows: 38px repeat(6, minmax(0, 1fr));
  background: #fff;
  border-top: 1px solid #cfcfcf;
  border-left: 1px solid #cfcfcf;
  min-height: 0;
}
```

.cal-grid — ตารางปฏิทิน 7 คอลัมน์ แถวแรกสูง 38px (ชื่อวัน) อีก 6 แถวแบ่งความสูงเท่ากัน

**บรรทัด 1079–1087**

```css
.cal-dow {
  display: grid;
  place-items: center;
  font-weight: 700;
  background: #f3f3f3;
  border-right: 1px solid #cfcfcf;
  border-bottom: 1px solid #cfcfcf;
  font-size: 15px;
}
```

.cal-dow — ช่องชื่อวัน ตัวหนา พื้นเทาอ่อน

**บรรทัด 1088–1102**

```css
.cal-cell {
  border: 0;
  border-right: 1px solid #cfcfcf;
  border-bottom: 1px solid #cfcfcf;
  background: #fff;
  text-align: left;
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  cursor: default;
  font: inherit;
  min-height: 0;
  overflow: hidden;
}
```

.cal-cell — ช่องวันที่ เส้นขอบขวาและล่าง เนื้อหาชิดซ้ายบน

**บรรทัด 1103–1106**

```css
.cal-cell.other {
  background: #fafafa;
  color: #aaa;
}
```

ช่องวันของเดือนอื่น พื้นเทาอ่อน ตัวเลขจาง

**บรรทัด 1107–1110**

```css
.cal-cell.has {
  cursor: pointer;
  background: #f1f8ff;
}
```

ช่องที่มีงาน พื้นฟ้าอ่อน กดได้

**บรรทัด 1111–1113**

```css
.cal-cell.has:hover {
  background: #ddeeff;
}
```

เอาเมาส์ชี้ช่องที่มีงาน ฟ้าเข้มขึ้น

**บรรทัด 1114–1116**

```css
.cal-cell.has.other {
  background: #f6faff;
}
```

ช่องที่มีงานแต่เป็นเดือนอื่น ฟ้าจางกว่า

**บรรทัด 1117–1125**

```css
.cal-num {
  font-size: 17px;
  font-weight: 600;
  width: 30px;
  height: 30px;
  display: grid;
  place-items: center;
  border-radius: 50%;
}
```

.cal-num — ตัวเลขวันที่ในวงกลม 30px

**บรรทัด 1126–1129**

```css
.cal-cell.today .cal-num {
  background: var(--blue);
  color: #fff;
}
```

วันนี้ — วงกลมตัวเลขเป็นสีม่วง ตัวขาว

**บรรทัด 1130–1138**

```css
.cal-chip {
  background: var(--blue);
  color: #fff;
  border-radius: 4px;
  padding: 3px 8px;
  font-size: 13px;
  font-weight: 600;
  align-self: flex-start;
}
```

.cal-chip — ป้าย "มีการตรวจสอบ" สีม่วง ตัวขาว

**บรรทัด 1139–1141**

```css
.cal-cell.other .cal-chip {
  opacity: 0.55;
}
```

ป้ายในวันของเดือนอื่น จางลง

**บรรทัด 1143**

```css
/* ป๊อปอัพรายละเอียดวันที่ */
```

คอมเมนต์หัวกลุ่มกล่องรายการในวัน

**บรรทัด 1144–1147**

```css
.day-list {
  display: grid;
  gap: 14px;
}
```

.day-list — รายการงาน ห่างกัน 14px

**บรรทัด 1148–1154**

```css
.day-item {
  border: 1px solid #d5d5d5;
  border-radius: 6px;
  padding: 14px 16px;
  display: grid;
  gap: 8px;
}
```

.day-item — กล่องงาน 1 งาน มีขอบมุมมน

**บรรทัด 1155–1160**

```css
.day-item-top {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: flex-start;
}
```

.day-item-top — แถวบน: ชื่ออุปกรณ์ซ้าย ป้ายสถานะขวา

**บรรทัด 1161–1164**

```css
.day-dev {
  font-size: 18px;
  font-weight: 700;
}
```

.day-dev — ชื่ออุปกรณ์ ตัวหนา

**บรรทัด 1165–1168**

```css
.day-cat {
  font-size: 13px;
  color: var(--muted);
}
```

.day-cat — ชื่อหมวด ตัวเล็กสีเทา

**บรรทัด 1169–1177**

```css
.day-detail {
  display: flex;
  gap: 26px;
  flex-wrap: wrap;
  background: #f3f3f3;
  padding: 8px 12px;
  border-radius: 4px;
  font-size: 15px;
}
```

.day-detail — แถบ Detail (Model / S/N) พื้นเทา

**บรรทัด 1178–1180**

```css
.day-detail span {
  color: var(--muted);
}
```

คำว่า Detail สีเทา

**บรรทัด 1181–1185**

```css
.day-line {
  font-size: 15px;
  display: flex;
  gap: 12px;
}
```

.day-line — บรรทัด Request / Location

**บรรทัด 1186–1189**

```css
.day-line span {
  color: var(--muted);
  min-width: 66px;
}
```

ชื่อหัวข้อในบรรทัด สีเทา กว้างอย่างน้อย 66px

**บรรทัด 1190–1193**

```css
.day-actions {
  display: flex;
  justify-content: flex-end;
}
```

.day-actions — ปุ่ม "เปิดรายละเอียด" ชิดขวา

**บรรทัด 1195**

```css
/* ---------- Modal / Toast / เมนู ---------- */
```

คอมเมนต์หัวกลุ่มหน้าต่าง / ข้อความแจ้งเตือน / เมนู

**บรรทัด 1196–1205**

```css
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.42);
  z-index: 100;
  display: grid;
  place-items: center;
  padding: 20px;
  animation: fade 0.12s ease;
}
```

.modal-overlay — พื้นหลังมืดเต็มจอหลังหน้าต่าง หน้าต่างอยู่กลางจอ ค่อย ๆ ปรากฏ

**บรรทัด 1206–1213**

```css
@keyframes fade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
```

@keyframes fade — ภาพเคลื่อนไหวค่อย ๆ ชัดขึ้น

**บรรทัด 1214–1222**

```css
.modal {
  background: #fff;
  border-radius: 8px;
  width: min(480px, 100%);
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35);
}
```

.modal — หน้าต่างกลางจอ พื้นขาว มุมมน กว้างไม่เกิน 480px สูงไม่เกิน 90% ของจอ มีเงาเข้ม

**บรรทัด 1223–1225**

```css
.modal.wide {
  width: min(780px, 100%);
}
```

.modal.wide — หน้าต่างแบบกว้าง ไม่เกิน 780px

**บรรทัด 1226–1232**

```css
.modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px 12px 22px;
  border-bottom: 1px solid #e3e3e3;
}
```

.modal-head — หัวหน้าต่าง ชื่อซ้าย ปุ่มปิดขวา เส้นคั่นล่าง

**บรรทัด 1233–1239**

```css
.modal-head h3 {
  font-size: 20px;
  font-weight: 700;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
```

ชื่อหน้าต่าง ตัวหนา 20px ยาวเกินตัดเป็น "..."

**บรรทัด 1240–1243**

```css
.modal-body {
  padding: 18px 22px;
  overflow: auto;
}
```

.modal-body — เนื้อหาหน้าต่าง เลื่อนได้ถ้ายาวเกิน

**บรรทัด 1244–1250**

```css
.modal-foot {
  padding: 12px 22px 16px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  border-top: 1px solid #eee;
}
```

.modal-foot — แถวปุ่มล่างชิดขวา เส้นคั่นบน

**บรรทัด 1251–1253**

```css
.confirm-msg {
  font-size: 17px;
}
```

.confirm-msg — ข้อความคำถามในหน้าต่างยืนยัน

**บรรทัด 1254–1258**

```css
.file-frame {
  width: 100%;
  height: 62vh;
  border: 1px solid #ccc;
}
```

.file-frame — กรอบแสดงตัวอย่าง PDF สูง 62% ของจอ

**บรรทัด 1259–1264**

```css
.file-prev {
  padding: 6px 4px;
  max-height: 62vh;
  overflow: auto;
  font-size: 16px;
}
```

.file-prev — กล่องข้อความแทนตัวอย่างไฟล์ เลื่อนได้

**บรรทัด 1265–1267**

```css
.file-prev p {
  margin: 8px 0;
}
```

ย่อหน้าในกล่องนั้น

**บรรทัด 1268–1270**

```css
.file-prev h3 {
  margin-bottom: 12px;
}
```

หัวข้อในกล่องนั้น

**บรรทัด 1271–1274**

```css
.grid-prev {
  border-collapse: collapse;
  width: 100%;
}
```

.grid-prev — ตารางตัวอย่างข้อมูล (เผื่อแสดงตัวอย่าง CSV — ปัจจุบันไม่ได้ใช้)

**บรรทัด 1275–1280**

```css
.grid-prev th,
.grid-prev td {
  border: 1px solid #bbb;
  padding: 6px 12px;
  text-align: left;
}
```

ช่องของตารางตัวอย่าง มีเส้นขอบทุกด้าน

**บรรทัด 1281–1283**

```css
.grid-prev th {
  background: #eee;
}
```

หัวตารางตัวอย่าง พื้นเทา

**บรรทัด 1284–1288**

```css
.lightbox {
  display: flex;
  align-items: center;
  gap: 6px;
}
```

.lightbox — กล่องดูรูป: ปุ่มซ้าย รูป ปุ่มขวา เรียงแถวเดียว

**บรรทัด 1289–1296**

```css
.lb-img {
  flex: 1;
  min-width: 0;
  max-height: 62vh;
  object-fit: contain;
  background: #111;
  border-radius: 4px;
}
```

.lb-img — รูปใหญ่ ย่อให้พอดีกรอบโดยไม่ตัด พื้นดำ สูงไม่เกิน 62% ของจอ

**บรรทัด 1297–1302**

```css
.lb-cap {
  text-align: center;
  color: var(--muted);
  font-size: 14px;
  margin-top: 10px;
}
```

.lb-cap — คำบรรยายใต้รูป (ชื่อและลำดับ)

**บรรทัด 1303–1310**

```css
#toasts {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 300;
  display: grid;
  gap: 8px;
}
```

#toasts — กล่องรวมข้อความแจ้งเตือนชั่วคราว ลอยมุมขวาล่าง อยู่ชั้นบนสุด

**บรรทัด 1311–1319**

```css
.toast {
  background: #1f2d3d;
  color: #fff;
  padding: 11px 18px;
  border-radius: 6px;
  font-size: 15px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
  transition: opacity 0.35s;
}
```

.toast — ข้อความแจ้งเตือน 1 อัน พื้นน้ำเงินเข้ม ตัวขาว มุมมน มีเงา จางหายอย่างนุ่มนวล

**บรรทัด 1320–1322**

```css
.toast.err {
  background: #b3261e;
}
```

.toast.err — ข้อความผิดพลาด พื้นแดง

**บรรทัด 1323–1325**

```css
.toast.out {
  opacity: 0;
}
```

.toast.out — กำลังจะหาย โปร่งใส (ค่อย ๆ จางตามบรรทัด 1307)

**บรรทัด 1326–1336**

```css
.popmenu {
  position: fixed;
  z-index: 120;
  background: #fff;
  border: 1px solid #bdbdbd;
  border-radius: 6px;
  box-shadow: 0 12px 34px rgba(0, 0, 0, 0.24);
  min-width: 200px;
  padding: 6px 0;
  max-width: calc(100vw - 16px);
}
```

.popmenu — เมนูเด้ง ลอยเหนือทุกอย่าง พื้นขาว ขอบมน มีเงา กว้างอย่างน้อย 200px

**บรรทัด 1337–1347**

```css
.menu-item {
  display: block;
  width: 100%;
  text-align: left;
  background: none;
  border: 0;
  padding: 10px 18px;
  font-size: 16px;
  cursor: pointer;
  color: #000;
}
```

.menu-item — รายการเมนู เต็มความกว้าง ชิดซ้าย

**บรรทัด 1348–1350**

```css
.menu-item:hover:not(:disabled) {
  background: #f0f0f0;
}
```

เอาเมาส์ชี้รายการ (ที่กดได้) พื้นเทาอ่อน

**บรรทัด 1351–1354**

```css
.menu-item:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
```

รายการที่กดไม่ได้ จางลง

**บรรทัด 1355–1357**

```css
.menu-item.danger {
  color: #c62828;
}
```

.menu-item.danger — รายการอันตราย ตัวแดง

**บรรทัด 1358–1362**

```css
.profile-menu {
  width: 250px;
  padding: 0;
  overflow: hidden;
}
```

.profile-menu — เมนูโปรไฟล์กว้าง 250px

**บรรทัด 1363–1369**

```css
.pm-head {
  padding: 14px 18px;
  background: #f5f5f5;
  display: grid;
  gap: 2px;
  border-bottom: 1px solid #ddd;
}
```

.pm-head — หัวเมนูโปรไฟล์ (ชื่อ + บทบาท) พื้นเทาอ่อน

**บรรทัด 1370–1373**

```css
.pm-head span {
  font-size: 13px;
  color: var(--muted);
}
```

คำอธิบายบทบาท ตัวเล็กสีเทา

**บรรทัด 1374–1379**

```css
.profile-menu .menu-item.tab {
  padding: 14px 18px;
  font-size: 17px;
  border-bottom: 1px solid #eee;
  border-left: 4px solid transparent;
}
```

รายการในเมนูโปรไฟล์ ตัวใหญ่ขึ้น มีแถบซ้ายโปร่งใส

**บรรทัด 1380–1382**

```css
.profile-menu .menu-item.tab:hover {
  border-left-color: var(--blue);
}
```

เอาเมาส์ชี้ แถบซ้ายเป็นสีม่วง

**บรรทัด 1383–1386**

```css
.profile-menu .menu-item small {
  color: var(--muted);
  font-size: 12px;
}
```

คำเล็ก "สลับบัญชี" สีเทา

**บรรทัด 1387–1392**

```css
.notif-menu {
  width: 390px;
  max-height: 70vh;
  overflow-y: auto;
  padding: 0;
}
```

.notif-menu — เมนูแจ้งเตือนกว้าง 390px สูงไม่เกิน 70% ของจอ เลื่อนได้

**บรรทัด 1393–1401**

```css
.notif-head {
  padding: 12px 16px;
  background: #f5f5f5;
  border-bottom: 1px solid #ddd;
  display: grid;
  gap: 2px;
  position: sticky;
  top: 0;
}
```

.notif-head — หัวเมนูแจ้งเตือน ค้างอยู่ด้านบนเมื่อเลื่อน

**บรรทัด 1402–1405**

```css
.notif-head span {
  font-size: 13px;
  color: var(--muted);
}
```

คำ "ทุกอุปกรณ์" ตัวเล็กสีเทา

**บรรทัด 1406–1410**

```css
.notif-empty {
  padding: 26px 16px;
  text-align: center;
  color: var(--muted);
}
```

.notif-empty — ข้อความเมื่อไม่มีแจ้งเตือน

**บรรทัด 1411–1422**

```css
.notif {
  display: block;
  width: 100%;
  text-align: left;
  background: none;
  border: 0;
  border-bottom: 1px solid #eee;
  border-left: 4px solid var(--blue);
  padding: 10px 14px;
  cursor: pointer;
  font-size: 15px;
}
```

.notif — รายการแจ้งเตือน มีแถบซ้ายสีม่วง (ยังไม่ถึงกำหนด)

**บรรทัด 1423–1425**

```css
.notif:hover {
  background: #f0f7ff;
}
```

เอาเมาส์ชี้ พื้นฟ้าอ่อน

**บรรทัด 1426–1429**

```css
.notif.now {
  border-left-color: #f59e0b;
  background: #fffaf0;
}
```

.notif.now — ถึงกำหนดวันนี้ แถบซ้ายสีส้ม พื้นเหลืองอ่อน

**บรรทัด 1430–1432**

```css
.notif.late {
  border-left-color: #d32f2f;
}
```

.notif.late — เลยกำหนดแล้ว แถบซ้ายสีแดง

**บรรทัด 1433–1437**

```css
.notif-top {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}
```

.notif-top — บรรทัดบน: ชื่อซ้าย จำนวนวันขวา

**บรรทัด 1438–1442**

```css
.notif-day {
  font-size: 12px;
  color: var(--muted);
  white-space: nowrap;
}
```

.notif-day — "อีก N วัน / เลยกำหนด" ตัวเล็กสีเทา

**บรรทัด 1443–1447**

```css
.notif-sub {
  font-size: 13px;
  color: #444;
  margin-top: 2px;
}
```

.notif-sub — บรรทัดรอง (วันที่ บริการ Model/S/N)

**บรรทัด 1449**

```css
/* ---------- Login ---------- */
```

คอมเมนต์หัวกลุ่มหน้า Login

**บรรทัด 1450–1456**

```css
.login-page {
  min-height: 100vh;
  background: var(--bg);
  display: grid;
  place-items: center;
  padding: 24px;
}
```

.login-page — พื้นหลังเทาเต็มจอ การ์ดอยู่กลาง

**บรรทัด 1457–1461**

```css
.login-card {
  background: #fff;
  width: min(540px, 100%);
  padding: 10px 36px 34px;
}
```

.login-card — การ์ดขาวกว้างไม่เกิน 540px

**บรรทัด 1462–1465**

```css
.login-card .brand {
  padding: 30px 0 0;
  font-size: 30px;
}
```

ชื่อระบบในหน้า Login ตัว 30px

**บรรทัด 1466–1468**

```css
.login-card .brand-line {
  margin: 22px 0 22px;
}
```

เส้นใต้ชื่อระบบในหน้า Login

**บรรทัด 1469–1471**

```css
.login-card .page-title {
  padding-left: 0;
}
```

หัวข้อ Login ชิดซ้าย

**บรรทัด 1472–1474**

```css
.login-card .page-sub {
  margin: -6px 0 18px;
}
```

ข้อความรองในหน้า Login ขยับขึ้นเล็กน้อย

**บรรทัด 1475–1482**

```css
.demo-box {
  margin-top: 26px;
  border: 1px dashed #aaa;
  padding: 12px 14px;
  display: grid;
  gap: 6px;
  font-size: 14px;
}
```

.demo-box — กล่องบัญชีตัวอย่างของ mockup เดิม (ถูกตัดออกแล้ว ไม่ได้ใช้)

**บรรทัด 1483–1495**

```css
.demo-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  border: 0;
  background: #f3f6fa;
  padding: 8px 10px;
  cursor: pointer;
  font-size: 14px;
  text-align: left;
  border-radius: 4px;
}
```

.demo-row — แถวบัญชีตัวอย่าง (ไม่ได้ใช้)

**บรรทัด 1496–1498**

```css
.demo-row:hover {
  background: #e3eefc;
}
```

เอาเมาส์ชี้แถวนั้น (ไม่ได้ใช้)

**บรรทัด 1499–1502**

```css
.demo-row code {
  font-size: 13px;
  color: #124a99;
}
```

ตัวอักษรโค้ดในแถวนั้น (ไม่ได้ใช้)

**บรรทัด 1503–1506**

```css
.demo-note {
  color: var(--muted);
  font-size: 12px;
}
```

.demo-note — หมายเหตุของกล่องนั้น (ไม่ได้ใช้)

**บรรทัด 1508**

```css
/* ---------- จอเล็ก / พิมพ์ ---------- */
```

คอมเมนต์หัวกลุ่มจอเล็กและการพิมพ์

**บรรทัด 1509**

```css
@media (max-width: 900px) {
```

@media (max-width: 900px) — กฎในวงเล็บนี้ใช้เฉพาะจอที่กว้างไม่เกิน 900px (มือถือ/แท็บเล็ต)

**บรรทัด 1510–1512**

```css
  .shell {
    grid-template-columns: 1fr;
  }
```

โครงหน้าเหลือคอลัมน์เดียว (ไม่มีที่ให้เมนูซ้ายถาวร)

**บรรทัด 1513–1521**

```css
  .sidebar {
    position: fixed;
    left: 0;
    top: 0;
    width: 280px;
    transform: translateX(-102%);
    transition: transform 0.2s;
    box-shadow: 4px 0 24px rgba(0, 0, 0, 0.3);
  }
```

เมนูซ้ายกลายเป็นแผงลอยกว้าง 280px ซ่อนไว้นอกจอทางซ้าย เลื่อนเข้าออกได้

**บรรทัด 1522–1524**

```css
  body.nav-open .sidebar {
    transform: none;
  }
```

เมื่อกดปุ่มเมนู (body มี nav-open) เมนูเลื่อนเข้ามา

**บรรทัด 1525–1527**

```css
  .tb-btn.burger {
    display: flex;
  }
```

แสดงปุ่มเมนูขีด 3 ขีด

**บรรทัด 1528–1530**

```css
  .cal-overlay {
    left: 0;
  }
```

ปฏิทินเต็มจอตั้งแต่ขอบซ้าย

**บรรทัด 1531–1533**

```css
  .panel {
    width: 100vw;
  }
```

แผงด้านขวากว้างเต็มจอ

**บรรทัด 1534–1540**

```css
  .list-table th,
  .list-table td {
    font-size: 16px;
  }
  .list-table td {
    height: 62px;
  }
```

ตารางรายการตัวเล็กลงและแถวเตี้ยลง

**บรรทัด 1541–1545**

```css
  .form-grid {
    grid-template-columns: 1fr;
    padding: 22px 20px;
    gap: 8px;
  }
```

ฟอร์มเหลือคอลัมน์เดียว (ป้ายชื่ออยู่บนช่องกรอก)

**บรรทัด 1546–1549**

```css
  .f-label {
    font-size: 19px;
    padding-top: 12px;
  }
```

ป้ายชื่อในฟอร์มเล็กลง

**บรรทัด 1550–1553**

```css
  .acc-info-wrap,
  .edit-grid {
    grid-template-columns: 1fr;
  }
```

หน้า My Account / แก้โปรไฟล์ เหลือคอลัมน์เดียว (รูปอยู่ใต้ข้อมูล)

**บรรทัด 1554–1556**

```css
  .avatar-big {
    justify-self: center;
  }
```

รูปโปรไฟล์ใหญ่อยู่กลาง

**บรรทัด 1557–1560**

```css
  .info-grid,
  .edit-fields {
    grid-template-columns: 1fr;
  }
```

ข้อมูล/ช่องกรอกในหน้า My Account เหลือคอลัมน์เดียว

**บรรทัด 1561–1563**

```css
  .img-grid {
    grid-template-columns: repeat(2, 1fr);
  }
```

ตารางรูปเหลือ 2 คอลัมน์

**บรรทัด 1564–1566**

```css
  .kv th {
    width: 42%;
  }
```

ช่องชื่อหัวข้อในตาราง .kv แคบลงเหลือ 42%

**บรรทัด 1567–1569**

```css
  .card {
    overflow-x: auto;
  }
```

การ์ดเลื่อนซ้าย-ขวาได้ ถ้าตารางกว้างเกินจอ

**บรรทัด 1570–1572**

```css
  .list-table {
    min-width: 520px;
  }
```

ตารางรายการกว้างอย่างน้อย 520px (ไม่บีบจนอ่านไม่ออก)

**บรรทัด 1573–1575**

```css
  .list-table td:first-child {
    white-space: nowrap;
  }
```

คอลัมน์แรกไม่ตัดบรรทัด

**บรรทัด 1576–1578**

```css
  .cal-cell {
    padding: 4px;
  }
```

ช่องปฏิทินระยะด้านในน้อยลง

**บรรทัด 1579–1582**

```css
  .cal-chip {
    font-size: 10px;
    padding: 2px 4px;
  }
```

ป้าย "มีการตรวจสอบ" ตัวเล็กลง

**บรรทัด 1583–1586**

```css
  .cal-title {
    min-width: 130px;
    font-size: 19px;
  }
```

ชื่อเดือนในหัวปฏิทินเล็กลง

**บรรทัด 1587**

```css
}
```

ปิดกลุ่มจอเล็ก

**บรรทัด 1588**

```css
@media print {
```

@media print — กฎในวงเล็บนี้ใช้เฉพาะตอนสั่งพิมพ์

**บรรทัด 1589–1593**

```css
  body.print-panel .shell,
  body.print-panel .cal-overlay,
  body.print-panel .popmenu {
    display: none !important;
  }
```

เมื่อพิมพ์แผงรายละเอียด (body มี print-panel) ซ่อนโครงหน้า ปฏิทิน และเมนูเด้ง

**บรรทัด 1594–1602**

```css
  body.print-panel .panel {
    position: static;
    width: auto;
    transform: none;
    box-shadow: none;
    border: 0;
    height: auto;
    display: block;
  }
```

แผงรายละเอียดกลับมาอยู่ในหน้าปกติ (ไม่ลอย ไม่มีเงา ไม่มีขอบ) ให้พิมพ์ได้เต็มหน้า

**บรรทัด 1603–1605**

```css
  body.print-panel .panel-body {
    overflow: visible;
  }
```

เนื้อหาแผงแสดงทั้งหมด ไม่ตัดส่วนที่ต้องเลื่อน

**บรรทัด 1606–1612**

```css
  body.print-panel .sec-actions,
  body.print-panel .split,
  body.print-panel .icon-btn,
  body.print-panel .btn,
  body.print-panel .att-del {
    display: none !important;
  }
```

ซ่อนปุ่มทุกชนิดในงานพิมพ์ (Edit, More, ไอคอน, ปุ่ม, ปุ่มลบรูป)

**บรรทัด 1613**

```css
}
```

ปิดกลุ่มการพิมพ์
