# `frontend/src/index.css`

> [หน้ารวม](../../README.md) · [โฟลเดอร์ `frontend/src/`](README.md) · ไฟล์จริง: [`frontend/src/index.css`](../../../../frontend/src/index.css)

## ไฟล์นี้ทำอะไร

สไตล์ (หน้าตา) ของทุกหน้าในเว็บ ยกมาจาก mockup — สี ขนาดตัวอักษร ระยะห่าง ตาราง ปุ่ม แผง ปฏิทิน ฯลฯ
วิธีอ่าน CSS: แต่ละ "กฎ" มีรูปแบบ  ตัวเลือก { คุณสมบัติ: ค่า; ... }
ตัวเลือก (selector) บอกว่ากฎนี้ใช้กับอะไร เช่น .btn = ทุกอย่างที่มี className="btn", .btn:hover = ตอนเอาเมาส์ชี้, .a .b = .b ที่อยู่ใน .a
บรรทัดข้างในคือการตั้งค่าหน้าตาทีละอย่าง เช่น color = สีตัวอักษร, background = สีพื้น, padding = ระยะห่างด้านใน, margin = ระยะห่างด้านนอก,
font-size = ขนาดตัวอักษร, display: flex/grid = จัดเรียงลูก ๆ เป็นแถว/ตาราง, position: fixed/sticky = ลอยค้างกับหน้าจอ, z-index = ชั้นซ้อน (มากอยู่บน)
var(--ชื่อ) = ใช้ค่าจาก styles/variables.css
คำอธิบายด้านล่างจึงอธิบาย "ทีละกฎ" (หนึ่งกฎ = ตัวเลือก + บรรทัดค่าข้างใน + วงเล็บปิด) ว่าทำให้อะไรหน้าตาเป็นอย่างไร

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/main.tsx`](main.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–4**

```css
/* =====================================================================
   index.css — สไตล์ทั้งหมดของหน้าเว็บ (ยกมาจาก mockup css/style.css)
   ตัวแปรสี/ขนาดอยู่ที่ styles/variables.css
   ===================================================================== */
```

คอมเมนต์หัวไฟล์

**บรรทัด 5–7**

```css
* {
  box-sizing: border-box;
}
```

* (ทุกอย่าง) — นับขนาดกล่องรวมขอบและระยะด้านในแล้ว (คำนวณขนาดง่ายขึ้น)

**บรรทัด 8–10**

```css
[hidden] {
  display: none !important;
}
```

[hidden] — สิ่งที่สั่งซ่อน ให้ซ่อนจริงเสมอ

**บรรทัด 11–13**

```css
html, body {
  margin: 0;
}
```

html, body — ไม่มีระยะขอบรอบหน้า

**บรรทัด 14–21**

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

**บรรทัด 22–24**

```css
h1, h2, h3, p {
  margin: 0;
}
```

หัวข้อและย่อหน้า — ไม่มีระยะขอบเริ่มต้นของเบราว์เซอร์

**บรรทัด 25–27**

```css
button {
  font-family: inherit;
}
```

ปุ่ม — ใช้ฟอนต์เดียวกับหน้า

**บรรทัด 28–30**

```css
.grow {
  flex: 1;
}
```

.grow — ยืดเต็มพื้นที่ที่เหลือ (ใช้ดันของไปชิดขวา/ล่าง)

**บรรทัด 31–33**

```css
.muted {
  color: var(--muted);
}
```

.muted — ตัวอักษรสีเทา (ข้อความรอง)

**บรรทัด 34–39**

```css
.ico {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
}
```

.ico — กล่องไอคอน จัดไอคอนไว้กลาง ไม่ยืดไม่หด

**บรรทัด 40–42**

```css
.ico svg {
  display: block;
}
```

.ico svg — ภาพไอคอนเป็นกล่อง (ไม่มีช่องว่างใต้ภาพ)

**บรรทัด 44**

```css
/* ---------- โครงหน้า ---------- */
```

คอมเมนต์หัวกลุ่มโครงหน้า

**บรรทัด 45–49**

```css
.shell {
  display: grid;
  grid-template-columns: var(--sidebar-w) minmax(0, 1fr);
  min-height: 100vh;
}
```

.shell — โครงทั้งหน้าเป็นตาราง 2 คอลัมน์: เมนูซ้าย (กว้างตาม --sidebar-w) + ส่วนขวาที่เหลือ สูงอย่างน้อยเต็มจอ

**บรรทัด 50–60**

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

**บรรทัด 61–67**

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

**บรรทัด 68–72**

```css
.brand-line {
  border: 0;
  border-top: 3px solid #000;
  margin: 30px 16px 31px;
}
```

.brand-line — เส้นดำหนา 3px ใต้ชื่อระบบ

**บรรทัด 73–76**

```css
.nav {
  display: flex;
  flex-direction: column;
}
```

.nav — กลุ่มเมนู เรียงจากบนลงล่าง

**บรรทัด 77–84**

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

**บรรทัด 85–87**

```css
.nav-item:hover {
  background: #f4f4f4;
}
```

.nav-item:hover — เอาเมาส์ชี้ พื้นเทาอ่อน

**บรรทัด 88–90**

```css
.nav-item.active {
  background: var(--nav-active);
}
```

.nav-item.active — เมนูของหน้าที่เปิดอยู่ พื้นเทา

**บรรทัด 91–93**

```css
.nav-item.bottom {
  margin-top: 4px;
}
```

.nav-item.bottom — เมนู My Request ด้านล่าง เว้นระยะด้านบนเล็กน้อย

**บรรทัด 94–100**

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

**บรรทัด 101–105**

```css
.main {
  min-width: 0;
  display: flex;
  flex-direction: column;
}
```

.main — ส่วนขวา (แถบบน + เนื้อหา) เรียงจากบนลงล่าง

**บรรทัด 106–116**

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

**บรรทัด 117–128**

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

**บรรทัด 129–131**

```css
.tb-btn:hover {
  background: rgba(255, 255, 255, 0.22);
}
```

.tb-btn:hover — เอาเมาส์ชี้ มีพื้นขาวจาง ๆ

**บรรทัด 132–135**

```css
.tb-btn.burger {
  display: none;
  border-radius: 6px;
}
```

.tb-btn.burger — ปุ่มเมนูขีด 3 ขีด ซ่อนไว้ (แสดงเฉพาะจอเล็ก ดูท้ายไฟล์)

**บรรทัด 136–140**

```css
.tb-btn.profile {
  width: 56px;
  height: 56px;
  padding: 0;
}
```

.tb-btn.profile — ปุ่มรูปโปรไฟล์ขนาด 56×56

**บรรทัด 141–146**

```css
.avatar-img {
  border-radius: 50%;
  object-fit: cover;
  display: block;
  border: 2px solid #fff;
}
```

.avatar-img — รูปโปรไฟล์ทรงกลม ตัดรูปให้เต็มวง มีขอบขาว

**บรรทัด 147–149**

```css
.avatar-ico {
  display: inline-flex;
}
```

.avatar-ico — กล่องไอคอนคน (กรณีไม่มีรูป)

**บรรทัด 150–166**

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

**บรรทัด 167–171**

```css
.view {
  background: var(--bg);
  padding: 22px 20px 20px 19px;
  min-height: calc(100vh - var(--topbar-h));
}
```

.view — พื้นที่เนื้อหา พื้นสีเทา เว้นขอบรอบ สูงอย่างน้อยเต็มจอหักแถบบน

**บรรทัด 172–176**

```css
.card {
  background: #fff;
  min-height: calc(100vh - var(--topbar-h) - 42px);
  padding: 24px 18px 28px;
}
```

.card — การ์ดขาวที่วางเนื้อหาของแต่ละหน้า

**บรรทัด 177–182**

```css
.page-title {
  font-size: 30px;
  font-weight: 800;
  padding: 2px 19px 14px;
  letter-spacing: -0.01em;
}
```

.page-title — หัวข้อหน้า ตัวใหญ่ 30px หนา

**บรรทัด 183–186**

```css
.page-sub {
  color: var(--muted);
  font-size: 17px;
}
```

.page-sub — ข้อความรองใต้หัวข้อ สีเทา

**บรรทัด 187–191**

```css
.sub-title {
  font-size: 22px;
  font-weight: 700;
  margin: 26px 19px 12px;
}
```

.sub-title — หัวข้อย่อย 22px หนา

**บรรทัด 192–197**

```css
.title-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding-right: 2px;
}
```

.title-row — แถวหัวข้อหน้า + ปุ่ม Add แยกซ้าย-ขวา

**บรรทัด 198–200**

```css
.add-btn {
  margin-top: 4px;
}
```

.add-btn — ปุ่ม Add เลื่อนลงเล็กน้อยให้ตรงแนวหัวข้อ

**บรรทัด 202**

```css
/* ---------- ปุ่ม ---------- */
```

คอมเมนต์หัวกลุ่มปุ่ม

**บรรทัด 203–217**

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

**บรรทัด 218–220**

```css
.btn:hover {
  background: #f3f3f3;
}
```

.btn:hover — เอาเมาส์ชี้ พื้นเทาอ่อน

**บรรทัด 221–224**

```css
.btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
```

.btn:disabled — ปุ่มที่กดไม่ได้ จางลงและเมาส์เป็นรูปห้าม

**บรรทัด 225–228**

```css
.btn.small {
  padding: 5px 12px;
  font-size: 14px;
}
```

.btn.small — ปุ่มเล็ก

**บรรทัด 229–233**

```css
.btn.primary {
  background: var(--blue);
  border-color: var(--blue);
  color: #fff;
}
```

.btn.primary — ปุ่มหลัก พื้นม่วง ตัวอักษรขาว

**บรรทัด 234–236**

```css
.btn.primary:hover {
  background: var(--blue-dark);
}
```

.btn.primary:hover — เอาเมาส์ชี้ ม่วงเข้มขึ้น

**บรรทัด 237–244**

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

**บรรทัด 245–247**

```css
.btn.blue:hover {
  background: var(--blue-dark);
}
```

.btn.blue:hover — ม่วงเข้มขึ้น

**บรรทัด 248–252**

```css
.btn.danger {
  background: #c62828;
  border-color: #c62828;
  color: #fff;
}
```

.btn.danger — ปุ่มอันตราย พื้นแดง ตัวอักษรขาว

**บรรทัด 253–261**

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

**บรรทัด 262–264**

```css
.icon-btn:hover {
  background: rgba(0, 0, 0, 0.07);
}
```

.icon-btn:hover — พื้นเทาจาง ๆ

**บรรทัด 265–274**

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

**บรรทัด 275–278**

```css
.lnk:hover,
.lnk-btn:hover {
  text-decoration: underline;
}
```

เอาเมาส์ชี้ลิงก์ มีขีดเส้นใต้

**บรรทัด 279–284**

```css
.split {
  display: inline-flex;
  border: 1px solid #444;
  border-radius: 3px;
  background: #fff;
}
```

.split — ปุ่มสองส่วน (More + ลูกศร) มีกรอบเดียวกัน

**บรรทัด 285–288**

```css
.split-l {
  padding: 7px 12px;
  font-size: 17px;
}
```

.split-l — ส่วนข้อความ More

**บรรทัด 289–297**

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

**บรรทัด 298–300**

```css
.split-r:hover {
  background: #eee;
}
```

.split-r:hover — พื้นเทาอ่อน

**บรรทัด 302**

```css
/* ---------- ตารางรายการ (ID | Device) ---------- */
```

คอมเมนต์หัวกลุ่มตารางรายการ

**บรรทัด 303–308**

```css
.list-table {
  width: calc(100% - 36px);
  margin: 0 18px;
  border-collapse: collapse;
  border-top: 2px solid #000;
}
```

.list-table — ตารางรายการ: กว้างเกือบเต็มการ์ด เส้นขอบชิดกัน เส้นดำหนาด้านบน

**บรรทัด 309–316**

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

**บรรทัด 317–324**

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

**บรรทัด 325–331**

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

**บรรทัด 332–334**

```css
.list-table .c-id {
  width: 96px;
}
```

.c-id — คอลัมน์ ID กว้าง 96px

**บรรทัด 335–337**

```css
.list-table .c-narrow {
  width: 150px;
}
```

.c-narrow — คอลัมน์แคบ 150px

**บรรทัด 338–340**

```css
.list-table .c-mid {
  width: 170px;
}
```

.c-mid — คอลัมน์กลาง 170px

**บรรทัด 341–344**

```css
.list-table .empty-cell {
  color: var(--muted);
  font-size: 17px;
}
```

.empty-cell — ข้อความ "ไม่มีข้อมูล / กำลังโหลด" สีเทา

**บรรทัด 345–347**

```css
tr.row {
  cursor: pointer;
}
```

tr.row — แถวที่กดได้ เมาส์เป็นรูปมือ

**บรรทัด 348–350**

```css
tr.row:hover td {
  background: #f4f4f4;
}
```

เอาเมาส์ชี้แถว พื้นเทาอ่อน

**บรรทัด 351–353**

```css
tr.row.sel td {
  background: #e5e5e5;
}
```

tr.row.sel — แถวที่เปิดอยู่ พื้นเทาเข้มกว่า

**บรรทัด 354–357**

```css
tr.row:focus-visible {
  outline: 2px solid var(--blue);
  outline-offset: -2px;
}
```

แถวที่เลือกด้วยแป้นพิมพ์ มีกรอบสีม่วง (ช่วยคนที่ใช้แป้นพิมพ์แทนเมาส์)

**บรรทัด 359**

```css
/* ---------- Home ---------- */
```

คอมเมนต์หัวกลุ่ม Home

**บรรทัด 360–366**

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

**บรรทัด 367–370**

```css
.home-hint {
  color: var(--muted);
  font-size: 16px;
}
```

.home-hint — ข้อความ "ศูนย์ควบคุมอาคาร" สีเทา

**บรรทัด 371–374**

```css
.cal-main {
  padding: 8px 16px;
  font-size: 17px;
}
```

.cal-main — ปุ่ม "ปฏิทินรวม"

**บรรทัด 375–381**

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

**บรรทัด 382–385**

```css
.home .list-table td {
  font-size: 17px;
  height: 58px;
}
```

ตารางในหน้า Home แถวเตี้ยกว่าและตัวเล็กกว่าหน้าอื่น

**บรรทัด 386–388**

```css
.home .list-table th {
  font-size: 18px;
}
```

หัวตารางในหน้า Home ตัวเล็กลง

**บรรทัด 390**

```css
/* ---------- แผงสไลด์ด้านขวา ---------- */
```

คอมเมนต์หัวกลุ่มแผงสไลด์ด้านขวา

**บรรทัด 391–405**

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

**บรรทัด 406–408**

```css
.panel.open {
  transform: none;
}
```

.panel.open — เมื่อเปิด เลื่อนกลับเข้ามาในจอ

**บรรทัด 409–417**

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

**บรรทัด 418–426**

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

**บรรทัด 427–431**

```css
.p-date span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
```

ข้อความวันที่/ชื่อที่ยาวเกิน ตัดเป็น "..." ไม่ขึ้นบรรทัดใหม่

**บรรทัด 432–434**

```css
.p-spacer {
  flex: 1;
}
```

.p-spacer — ช่องว่างยืดได้ในหัวแผง

**บรรทัด 435–437**

```css
.icon-btn.x {
  padding: 4px;
}
```

.icon-btn.x — ปุ่มปิดแผง ระยะด้านในน้อยลง

**บรรทัด 438–442**

```css
.panel-body {
  overflow-y: auto;
  flex: 1;
  padding: 6px 28px 60px 26px;
}
```

.panel-body — เนื้อหาแผง เลื่อนขึ้นลงได้เอง (หัวแผงไม่เลื่อนตาม)

**บรรทัด 443–447**

```css
.p-devname {
  margin: 12px 4px 0;
  color: var(--muted);
  font-size: 15px;
}
```

.p-devname — บรรทัด "หมวด · ชื่ออุปกรณ์" สีเทาตัวเล็ก

**บรรทัด 448–450**

```css
.sec {
  margin-top: 10px;
}
```

.sec — ส่วนในแผง เว้นระยะด้านบน

**บรรทัด 451–459**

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

**บรรทัด 460–464**

```css
.sec-head h2 {
  font-size: 30px;
  font-weight: 800;
  letter-spacing: -0.01em;
}
```

.sec-head h2 — ชื่อส่วน ตัวใหญ่ 30px หนา

**บรรทัด 465–468**

```css
.sec-actions {
  display: flex;
  gap: 8px;
}
```

.sec-actions — กลุ่มปุ่มในหัวส่วน ห่างกัน 8px

**บรรทัด 469–472**

```css
.sec-actions .btn {
  padding: 5px 14px;
  font-size: 17px;
}
```

ปุ่มในหัวส่วน ขนาดกะทัดรัด

**บรรทัด 473–480**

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

**บรรทัด 482**

```css
/* ตารางข้อมูล (ช่องซ้ายเทา ช่องขวาขาว) */
```

คอมเมนต์หัวกลุ่มตารางข้อมูล (ช่องซ้ายเทา ช่องขวาขาว)

**บรรทัด 483–489**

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

**บรรทัด 490–497**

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

**บรรทัด 498–501**

```css
.kv tr:last-child th,
.kv tr:last-child td {
  border-bottom: 0;
}
```

แถวสุดท้ายไม่มีเส้นใต้ (ใช้ขอบตารางแทน)

**บรรทัด 502–507**

```css
.kv th {
  width: 49.5%;
  background: var(--label);
  font-weight: 400;
  border-right: 1px solid #c4c4c4;
}
```

.kv th — ช่องซ้าย (ชื่อหัวข้อ) กว้างครึ่งหนึ่ง พื้นเทา มีเส้นคั่นขวา

**บรรทัด 508–511**

```css
.kv td {
  background: #fff;
  word-break: break-word;
}
```

.kv td — ช่องขวา (ค่า) พื้นขาว คำยาวตัดขึ้นบรรทัดใหม่ได้

**บรรทัด 512–517**

```css
.kv tr.tall td,
.kv tr.tall th {
  height: 80px;
  vertical-align: top;
  padding-top: 8px;
}
```

แถวสูง (tall) — สูง 80px ชิดบน (ใช้กับช่องรายละเอียด)

**บรรทัด 518–521**

```css
.kv tr.sigrow td,
.kv tr.sigrow th {
  height: 66px;
}
```

แถวลายเซ็น (sigrow) — สูง 66px

**บรรทัด 522–524**

```css
.pre {
  white-space: pre-wrap;
}
```

.pre — คงการขึ้นบรรทัดใหม่ตามที่พิมพ์ไว้

**บรรทัด 525–529**

```css
.detail-line {
  display: flex;
  gap: 2px 34px;
  flex-wrap: wrap;
}
```

.detail-line — แถว Model / S/N วางเคียงกัน ขึ้นบรรทัดใหม่ได้ถ้าที่ไม่พอ

**บรรทัด 530–534**

```css
.sig-img {
  max-height: 58px;
  max-width: 220px;
  display: block;
}
```

.sig-img — รูปลายเซ็น สูงไม่เกิน 58px กว้างไม่เกิน 220px

**บรรทัด 535–539**

```css
.inline2 {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}
```

.inline2 — ช่องกรอก Model และ S/N เคียงกัน

**บรรทัด 540–544**

```css
.inline2 label {
  display: flex;
  align-items: center;
  gap: 8px;
}
```

ป้ายชื่อในกลุ่มนั้นวางคู่กับช่องกรอกในแถวเดียว

**บรรทัด 545–549**

```css
.kv .in {
  padding: 6px 10px;
  border: 1px solid #aaa;
  font-size: 16px;
}
```

ช่องกรอกในตาราง .kv ขนาดเล็กลง

**บรรทัด 550–554**

```css
.kv .in.mini {
  width: 130px;
  display: inline-block;
  padding: 3px 8px;
}
```

.in.mini — ช่องกรอกจิ๋วกว้าง 130px (ค่าโอห์ม / ช่องอื่นๆ)

**บรรทัด 555–558**

```css
.kv textarea.in {
  resize: vertical;
  min-height: 84px;
}
```

กล่องข้อความหลายบรรทัดในตาราง ยืดความสูงได้ สูงอย่างน้อย 84px

**บรรทัด 560**

```css
/* ช่องเซ็นชื่อ */
```

คอมเมนต์หัวกลุ่มช่องเซ็นชื่อ

**บรรทัด 561–569**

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

**บรรทัด 570–578**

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

**บรรทัด 580**

```css
/* ตาราง Inspection (หม้อแปลง / MDB / แรงสูง) */
```

คอมเมนต์หัวกลุ่มตารางแบบฟอร์มตรวจไฟฟ้า

**บรรทัด 581–584**

```css
.insp-table th.k {
  font-size: 16px;
  padding: 6px 14px;
}
```

ช่องชื่อหัวข้อในแบบฟอร์ม ตัว 16px

**บรรทัด 585–587**

```css
.insp-table td.vals {
  padding: 6px 10px;
}
```

ช่องค่าในแบบฟอร์ม

**บรรทัด 588–594**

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

**บรรทัด 595–597**

```css
.insp.lvl1 .k-flex {
  padding-left: 4px;
}
```

หัวข้อระดับ 1 เยื้องเข้า 4px

**บรรทัด 598–600**

```css
.insp.lvl2 .k-flex {
  padding-left: 28px;
}
```

หัวข้อระดับ 2 เยื้องเข้า 28px

**บรรทัด 601–603**

```css
.insp.hdr th.k {
  font-weight: 600;
}
```

หัวข้อใหญ่ ตัวหนา

**บรรทัด 604–606**

```css
.insp.hdr td {
  background: #fafafa;
}
```

ช่องค่าของหัวข้อใหญ่ พื้นเทาอ่อนมาก

**บรรทัด 607–611**

```css
.pair {
  display: flex;
  justify-content: space-around;
  gap: 16px;
}
```

.pair — ช่องติ๊ก "ปกติ / ต้องปรับปรุง" วางเว้นระยะเท่ากัน

**บรรทัด 612–619**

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

**บรรทัด 620–625**

```css
.chk input,
.inst {
  width: 17px;
  height: 17px;
  accent-color: #1a56d6;
}
```

ขนาดช่องติ๊ก 17px สีน้ำเงิน

**บรรทัด 626–630**

```css
.chk input:disabled,
.inst:disabled {
  opacity: 1;
  cursor: default;
}
```

ช่องติ๊กที่กดไม่ได้ (โหมดอ่าน) ยังแสดงชัดเหมือนปกติ ไม่จาง

**บรรทัด 631–636**

```css
.opts {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 22px;
  justify-content: center;
}
```

.opts — กลุ่มตัวเลือก เรียงเป็นแถว ขึ้นบรรทัดใหม่ได้ จัดกลาง

**บรรทัด 637–642**

```css
.opts.cols2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  justify-items: start;
  padding-left: 36px;
}
```

.opts.cols2 — กลุ่มตัวเลือกแบบ 2 คอลัมน์

**บรรทัด 643–647**

```css
.ohm {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
```

.ohm — ช่องกรอกค่าโอห์มพร้อมหน่วย Ω

**บรรทัด 649**

```css
/* Report : รูป + เอกสาร */
```

คอมเมนต์หัวกลุ่มส่วน Report

**บรรทัด 650–652**

```css
.report .sec-head {
  margin-bottom: 14px;
}
```

หัวส่วน Report เว้นระยะด้านล่างน้อยลง

**บรรทัด 653–658**

```css
.att-card {
  border: 1px solid #ddd;
  padding: 14px 14px 12px;
  margin: 12px 6px 14px;
  border-radius: 2px;
}
```

.att-card — การ์ด Images / Documents มีขอบบาง

**บรรทัด 659–664**

```css
.att-head {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 12px;
}
```

.att-head — หัวการ์ด ชื่อ จำนวน และลิงก์ดาวน์โหลดทั้งหมด

**บรรทัด 665–668**

```css
.att-head b {
  font-size: 16px;
  font-weight: 700;
}
```

ชื่อการ์ดตัวหนา

**บรรทัด 669–672**

```css
.att-head small {
  font-size: 12px;
  color: #666;
}
```

จำนวนไฟล์ตัวเล็กสีเทา

**บรรทัด 673–675**

```css
.att-head .right {
  margin-left: auto;
}
```

ลิงก์ดาวน์โหลดทั้งหมดชิดขวา

**บรรทัด 676–680**

```css
.img-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}
```

.img-grid — ตารางรูป 3 คอลัมน์ ห่างกัน 14px

**บรรทัด 681–684**

```css
.img-item {
  margin: 0;
  min-width: 0;
}
```

.img-item — กล่องรูป 1 รูป

**บรรทัด 685–687**

```css
.thumb-wrap {
  position: relative;
}
```

.thumb-wrap — กรอบรูปย่อ (ให้ปุ่มลบวางทับมุมได้)

**บรรทัด 688–696**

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

**บรรทัด 697–703**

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

**บรรทัด 704–710**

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

**บรรทัด 711–714**

```css
.pad {
  padding: 10px 2px;
  font-size: 14px;
}
```

.pad — ข้อความ "ยังไม่มีรูป/เอกสาร"

**บรรทัด 715–730**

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

**บรรทัด 731–734**

```css
.thumb-wrap:hover .att-del,
.att-del:focus {
  opacity: 1;
}
```

เอาเมาส์ชี้รูป หรือเลือกด้วยแป้นพิมพ์ ปุ่มลบจึงปรากฏ

**บรรทัด 735–741**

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

**บรรทัด 742–744**

```css
.doc-row:first-child {
  border-top: 0;
}
```

แถวแรกไม่มีเส้นคั่น

**บรรทัด 745–756**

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

**บรรทัด 757–760**

```css
.ft-pdf {
  background: #fdeaea;
  color: #c0392b;
}
```

ป้าย PDF สีแดง

**บรรทัด 761–766**

```css
.ft-xlsx,
.ft-xls,
.ft-csv {
  background: #e4f5ea;
  color: #1e8449;
}
```

ป้าย Excel / CSV สีเขียว

**บรรทัด 767–771**

```css
.ft-docx,
.ft-doc {
  background: #e6eefc;
  color: #2456c9;
}
```

ป้าย Word สีน้ำเงิน

**บรรทัด 772–775**

```css
.doc-name {
  min-width: 0;
  flex: 1;
}
```

.doc-name — ส่วนชื่อเอกสาร ยืดเต็มที่เหลือ

**บรรทัด 776–781**

```css
.doc-name div {
  font-size: 14px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
```

ชื่อเอกสาร ยาวเกินตัดเป็น "..."

**บรรทัด 782–785**

```css
.doc-name small {
  font-size: 11px;
  color: #777;
}
```

บรรทัดนามสกุล·ขนาด ตัวเล็กสีเทา

**บรรทัด 786–790**

```css
.doc-btns {
  display: flex;
  align-items: center;
  gap: 12px;
}
```

.doc-btns — กลุ่มปุ่ม Open / Download / ลบ

**บรรทัด 791–797**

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

**บรรทัด 799**

```css
/* ---------- ฟอร์ม ---------- */
```

คอมเมนต์หัวกลุ่มฟอร์ม

**บรรทัด 800–809**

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

**บรรทัด 810–814**

```css
.in:focus {
  outline: 2px solid var(--blue);
  outline-offset: -1px;
  border-color: var(--blue);
}
```

ช่องกรอกที่กำลังพิมพ์ มีกรอบสีม่วง

**บรรทัด 815–821**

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

**บรรทัด 822–824**

```css
.in.wide {
  max-width: 580px;
}
```

.in.wide — ช่องกรอกกว้างไม่เกิน 580px

**บรรทัด 825–828**

```css
.in:disabled {
  background: #fafafa;
  color: #222;
}
```

ช่องกรอกที่แก้ไม่ได้ พื้นเทาอ่อนมาก

**บรรทัด 829–831**

```css
textarea.in {
  resize: vertical;
}
```

กล่องข้อความหลายบรรทัด ยืดความสูงได้

**บรรทัด 832–836**

```css
.fld {
  display: block;
  font-size: 16px;
  margin: 0 0 20px;
}
```

.fld — ป้ายชื่อ + ช่องกรอก (แบบซ้อนบนล่าง) เว้นระยะด้านล่าง

**บรรทัด 837–840**

```css
.fld .in {
  display: block;
  margin-top: 8px;
}
```

ช่องกรอกในป้ายชื่อ อยู่ใต้ข้อความ ห่าง 8px

**บรรทัด 841–847**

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

**บรรทัด 848–852**

```css
.f-label {
  font-size: 24px;
  font-weight: 700;
  padding-top: 4px;
}
```

.f-label — ป้ายชื่อในฟอร์ม ตัวใหญ่หนา

**บรรทัด 853–855**

```css
.req {
  color: #e00000;
}
```

.req — ดอกจันช่องบังคับ สีแดง

**บรรทัด 856–861**

```css
.f-actions {
  grid-column: 1 / -1;
  display: flex;
  gap: 12px;
  padding-top: 18px;
}
```

.f-actions — แถวปุ่มท้ายฟอร์ม กินเต็ม 2 คอลัมน์

**บรรทัด 862–865**

```css
.auto-confirm {
  display: grid;
  gap: 8px;
}
```

.auto-confirm — กล่องช่อง "ยืนยันงาน" ในฟอร์มเพิ่ม Request เรียงบนลงล่าง ห่างกัน 8px

**บรรทัด 866–870**

```css
.auto-row {
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: 10px;
}
```

.auto-row — ช่องจำนวน (กว้าง 110px) กับช่องเลือกหน่วย วางเคียงกัน

**บรรทัด 871–874**

```css
.auto-confirm .chk {
  font-size: 17px;
  white-space: normal;
}
```

ช่องติ๊กยืนยันอัตโนมัติ ตัว 17px และให้ข้อความขึ้นบรรทัดใหม่ได้

**บรรทัด 875–880**

```css
.field-err {
  color: #c62828;
  font-size: 14px;
  margin-top: 4px;
  width: 100%;
}
```

.field-err — ข้อความผิดพลาดสีแดงใต้ช่องกรอก (Model / S/N / Location ในส่วน Request)

**บรรทัด 881–886**

```css
.form-err {
  color: #c62828;
  font-size: 15px;
  min-height: 22px;
  margin-bottom: 8px;
}
```

.form-err — ข้อความผิดพลาดสีแดง (จองความสูงไว้ หน้าไม่กระโดดเมื่อข้อความโผล่)

**บรรทัด 887–890**

```css
.form-col {
  display: grid;
  gap: 12px;
}
```

.form-col — กล่องเรียงบนลงล่าง ห่างกัน 12px

**บรรทัด 891–895**

```css
.hint {
  color: var(--muted);
  font-size: 15px;
  margin: 4px 0 14px;
}
```

.hint — ข้อความแนะนำสีเทา

**บรรทัด 897**

```css
/* ---------- My Account ---------- */
```

คอมเมนต์หัวกลุ่ม My Account

**บรรทัด 898–900**

```css
.acc {
  padding: 34px 36px 40px;
}
```

.acc — การ์ดหน้า My Account ระยะด้านในกว้างขึ้น

**บรรทัด 901–904**

```css
.acc .page-title {
  padding-left: 0;
  font-size: 34px;
}
```

หัวข้อหน้าในหน้า My Account ตัว 34px ชิดซ้าย

**บรรทัด 905–907**

```css
.acc .sub-title {
  margin-left: 0;
}
```

หัวข้อย่อยชิดซ้าย

**บรรทัด 908–911**

```css
.sub-title.s {
  font-size: 21px;
  margin: 18px 0 6px;
}
```

.sub-title.s — หัวข้อย่อยขนาดเล็กลง

**บรรทัด 912–916**

```css
hr.thin {
  border: 0;
  border-top: 1px solid #ddd;
  margin: 14px 0 18px;
}
```

hr.thin — เส้นคั่นบางสีเทา

**บรรทัด 917–922**

```css
.acc-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
```

.acc-row — แถวหัวข้อซ้าย ปุ่มขวา

**บรรทัด 923–929**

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

**บรรทัด 930–935**

```css
.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px 40px;
  padding-top: 14px;
}
```

.info-grid — ข้อมูลส่วนตัวแบบ 2 คอลัมน์

**บรรทัด 936–939**

```css
.info-l {
  font-size: 14px;
  color: #555;
}
```

.info-l — ชื่อหัวข้อข้อมูล ตัวเล็กสีเทา

**บรรทัด 940–944**

```css
.info-v {
  font-size: 18px;
  margin-top: 12px;
  min-height: 26px;
}
```

.info-v — ค่าข้อมูล ตัว 18px

**บรรทัด 945–948**

```css
.avatar-big {
  display: grid;
  place-items: center;
}
```

.avatar-big — กล่องรูปโปรไฟล์ใหญ่ อยู่กลาง

**บรรทัด 949–951**

```css
.avatar-big .avatar-img {
  border: 0;
}
```

รูปใหญ่ไม่มีขอบขาว

**บรรทัด 952–954**

```css
.avatar-big.clickable {
  cursor: pointer;
}
```

รูปที่กดเปลี่ยนได้ เมาส์เป็นรูปมือ

**บรรทัด 955–957**

```css
.avatar-big.clickable:hover {
  opacity: 0.8;
}
```

เอาเมาส์ชี้ รูปจางลงเล็กน้อย

**บรรทัด 958–964**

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

**บรรทัด 965–969**

```css
.edit-fields {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 24px;
}
```

.edit-fields — ช่องกรอกแบบ 2 คอลัมน์

**บรรทัด 970–975**

```css
.acc-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 8px;
}
```

.acc-actions — แถวปุ่มชิดขวา

**บรรทัด 976–979**

```css
.demo-reset {
  margin-top: 36px;
  opacity: 0.85;
}
```

.demo-reset — สไตล์ปุ่มล้างข้อมูลทดสอบของ mockup เดิม (ปุ่มถูกตัดออกแล้ว ไม่ได้ใช้)

**บรรทัด 981**

```css
/* ---------- สถานะ (Badge) ---------- */
```

คอมเมนต์หัวกลุ่มป้ายสถานะ

**บรรทัด 982–989**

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

**บรรทัด 990–993**

```css
.st-pending {
  background: #fff1cf;
  color: #8a5a00;
}
```

.st-pending — รอดำเนินการ: พื้นเหลืองอ่อน ตัวน้ำตาล

**บรรทัด 994–997**

```css
.st-progress {
  background: #dbeeff;
  color: #0a5cb0;
}
```

.st-progress — กำลังดำเนินการ: พื้นฟ้าอ่อน ตัวน้ำเงิน

**บรรทัด 998–1001**

```css
.st-review {
  background: #f3e3f6;
  color: #7a1a6b;
}
```

.st-review — รอการยืนยัน: พื้นม่วงอ่อน ตัวม่วงเข้ม

**บรรทัด 1002–1005**

```css
.st-done {
  background: #d9f4e1;
  color: #17703a;
}
```

.st-done — เสร็จสิ้น: พื้นเขียวอ่อน ตัวเขียว

**บรรทัด 1006–1009**

```css
.st-cancel {
  background: #eee;
  color: #666;
}
```

.st-cancel — ยกเลิก: พื้นเทา ตัวเทา

**บรรทัด 1011**

```css
/* ---------- ปฏิทิน (ป๊อปอัพเต็มด้านขวาของ Sidebar) ---------- */
```

คอมเมนต์หัวกลุ่มปฏิทิน

**บรรทัด 1012–1023**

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

**บรรทัด 1024–1033**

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

**บรรทัด 1034–1044**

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

**บรรทัด 1045–1049**

```css
.cal-head-l {
  display: flex;
  align-items: center;
  gap: 14px;
}
```

.cal-head-l — ฝั่งซ้ายของหัว (ไอคอน + ชื่อ)

**บรรทัด 1050–1053**

```css
.cal-scope {
  font-size: 24px;
  font-weight: 800;
}
```

.cal-scope — ชื่อปฏิทิน ตัวใหญ่หนา

**บรรทัด 1054–1056**

```css
.cal-sub {
  font-size: 14px;
}
```

.cal-sub — คำอธิบายขอบเขต ตัวเล็ก

**บรรทัด 1057–1061**

```css
.cal-nav {
  display: flex;
  align-items: center;
  gap: 8px;
}
```

.cal-nav — กลุ่มปุ่มเลื่อนเดือน

**บรรทัด 1062–1064**

```css
.cal-nav .btn.small {
  background: #fff;
}
```

ปุ่ม "วันนี้" พื้นขาว

**บรรทัด 1065–1070**

```css
.cal-title {
  font-size: 24px;
  font-weight: 700;
  min-width: 190px;
  text-align: center;
}
```

.cal-title — ชื่อเดือนและปี ตัวใหญ่ กว้างคงที่ (ปุ่มไม่ขยับเมื่อชื่อเดือนยาวไม่เท่ากัน)

**บรรทัด 1071–1073**

```css
.icon-btn.close {
  margin-left: 8px;
}
```

ปุ่มปิดปฏิทิน เว้นระยะซ้าย

**บรรทัด 1074–1080**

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

**บรรทัด 1081–1090**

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

**บรรทัด 1091–1099**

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

**บรรทัด 1100–1114**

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

**บรรทัด 1115–1118**

```css
.cal-cell.other {
  background: #fafafa;
  color: #aaa;
}
```

ช่องวันของเดือนอื่น พื้นเทาอ่อน ตัวเลขจาง

**บรรทัด 1119–1122**

```css
.cal-cell.has {
  cursor: pointer;
  background: #f1f8ff;
}
```

ช่องที่มีงาน พื้นฟ้าอ่อน กดได้

**บรรทัด 1123–1125**

```css
.cal-cell.has:hover {
  background: #ddeeff;
}
```

เอาเมาส์ชี้ช่องที่มีงาน ฟ้าเข้มขึ้น

**บรรทัด 1126–1128**

```css
.cal-cell.has.other {
  background: #f6faff;
}
```

ช่องที่มีงานแต่เป็นเดือนอื่น ฟ้าจางกว่า

**บรรทัด 1129–1137**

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

**บรรทัด 1138–1141**

```css
.cal-cell.today .cal-num {
  background: var(--blue);
  color: #fff;
}
```

วันนี้ — วงกลมตัวเลขเป็นสีม่วง ตัวขาว

**บรรทัด 1142–1150**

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

**บรรทัด 1151–1153**

```css
.cal-cell.other .cal-chip {
  opacity: 0.55;
}
```

ป้ายในวันของเดือนอื่น จางลง

**บรรทัด 1155**

```css
/* ป๊อปอัพรายละเอียดวันที่ */
```

คอมเมนต์หัวกลุ่มกล่องรายการในวัน

**บรรทัด 1156–1159**

```css
.day-list {
  display: grid;
  gap: 14px;
}
```

.day-list — รายการงาน ห่างกัน 14px

**บรรทัด 1160–1166**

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

**บรรทัด 1167–1172**

```css
.day-item-top {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: flex-start;
}
```

.day-item-top — แถวบน: ชื่ออุปกรณ์ซ้าย ป้ายสถานะขวา

**บรรทัด 1173–1176**

```css
.day-dev {
  font-size: 18px;
  font-weight: 700;
}
```

.day-dev — ชื่ออุปกรณ์ ตัวหนา

**บรรทัด 1177–1180**

```css
.day-cat {
  font-size: 13px;
  color: var(--muted);
}
```

.day-cat — ชื่อหมวด ตัวเล็กสีเทา

**บรรทัด 1181–1189**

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

**บรรทัด 1190–1192**

```css
.day-detail span {
  color: var(--muted);
}
```

คำว่า Detail สีเทา

**บรรทัด 1193–1197**

```css
.day-line {
  font-size: 15px;
  display: flex;
  gap: 12px;
}
```

.day-line — บรรทัด Request / Location

**บรรทัด 1198–1201**

```css
.day-line span {
  color: var(--muted);
  min-width: 66px;
}
```

ชื่อหัวข้อในบรรทัด สีเทา กว้างอย่างน้อย 66px

**บรรทัด 1202–1205**

```css
.day-actions {
  display: flex;
  justify-content: flex-end;
}
```

.day-actions — ปุ่ม "เปิดรายละเอียด" ชิดขวา

**บรรทัด 1207**

```css
/* ---------- Modal / Toast / เมนู ---------- */
```

คอมเมนต์หัวกลุ่มหน้าต่าง / ข้อความแจ้งเตือน / เมนู

**บรรทัด 1208–1217**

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

**บรรทัด 1218–1225**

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

**บรรทัด 1226–1234**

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

**บรรทัด 1235–1237**

```css
.modal.wide {
  width: min(780px, 100%);
}
```

.modal.wide — หน้าต่างแบบกว้าง ไม่เกิน 780px

**บรรทัด 1238–1244**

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

**บรรทัด 1245–1251**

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

**บรรทัด 1252–1255**

```css
.modal-body {
  padding: 18px 22px;
  overflow: auto;
}
```

.modal-body — เนื้อหาหน้าต่าง เลื่อนได้ถ้ายาวเกิน

**บรรทัด 1256–1262**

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

**บรรทัด 1263–1265**

```css
.confirm-msg {
  font-size: 17px;
}
```

.confirm-msg — ข้อความคำถามในหน้าต่างยืนยัน

**บรรทัด 1266–1270**

```css
.file-frame {
  width: 100%;
  height: 62vh;
  border: 1px solid #ccc;
}
```

.file-frame — กรอบแสดงตัวอย่าง PDF สูง 62% ของจอ

**บรรทัด 1271–1276**

```css
.file-prev {
  padding: 6px 4px;
  max-height: 62vh;
  overflow: auto;
  font-size: 16px;
}
```

.file-prev — กล่องข้อความแทนตัวอย่างไฟล์ เลื่อนได้

**บรรทัด 1277–1279**

```css
.file-prev p {
  margin: 8px 0;
}
```

ย่อหน้าในกล่องนั้น

**บรรทัด 1280–1282**

```css
.file-prev h3 {
  margin-bottom: 12px;
}
```

หัวข้อในกล่องนั้น

**บรรทัด 1283–1286**

```css
.grid-prev {
  border-collapse: collapse;
  width: 100%;
}
```

.grid-prev — ตารางตัวอย่างข้อมูล (เผื่อแสดงตัวอย่าง CSV — ปัจจุบันไม่ได้ใช้)

**บรรทัด 1287–1292**

```css
.grid-prev th,
.grid-prev td {
  border: 1px solid #bbb;
  padding: 6px 12px;
  text-align: left;
}
```

ช่องของตารางตัวอย่าง มีเส้นขอบทุกด้าน

**บรรทัด 1293–1295**

```css
.grid-prev th {
  background: #eee;
}
```

หัวตารางตัวอย่าง พื้นเทา

**บรรทัด 1296–1300**

```css
.lightbox {
  display: flex;
  align-items: center;
  gap: 6px;
}
```

.lightbox — กล่องดูรูป: ปุ่มซ้าย รูป ปุ่มขวา เรียงแถวเดียว

**บรรทัด 1301–1308**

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

**บรรทัด 1309–1314**

```css
.lb-cap {
  text-align: center;
  color: var(--muted);
  font-size: 14px;
  margin-top: 10px;
}
```

.lb-cap — คำบรรยายใต้รูป (ชื่อและลำดับ)

**บรรทัด 1315–1322**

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

**บรรทัด 1323–1331**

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

**บรรทัด 1332–1334**

```css
.toast.err {
  background: #b3261e;
}
```

.toast.err — ข้อความผิดพลาด พื้นแดง

**บรรทัด 1335–1337**

```css
.toast.out {
  opacity: 0;
}
```

.toast.out — กำลังจะหาย โปร่งใส (ค่อย ๆ จางตามบรรทัด 1307)

**บรรทัด 1338–1348**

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

**บรรทัด 1349–1359**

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

**บรรทัด 1360–1362**

```css
.menu-item:hover:not(:disabled) {
  background: #f0f0f0;
}
```

เอาเมาส์ชี้รายการ (ที่กดได้) พื้นเทาอ่อน

**บรรทัด 1363–1366**

```css
.menu-item:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
```

รายการที่กดไม่ได้ จางลง

**บรรทัด 1367–1369**

```css
.menu-item.danger {
  color: #c62828;
}
```

.menu-item.danger — รายการอันตราย ตัวแดง

**บรรทัด 1370–1374**

```css
.profile-menu {
  width: 250px;
  padding: 0;
  overflow: hidden;
}
```

.profile-menu — เมนูโปรไฟล์กว้าง 250px

**บรรทัด 1375–1381**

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

**บรรทัด 1382–1385**

```css
.pm-head span {
  font-size: 13px;
  color: var(--muted);
}
```

คำอธิบายบทบาท ตัวเล็กสีเทา

**บรรทัด 1386–1391**

```css
.profile-menu .menu-item.tab {
  padding: 14px 18px;
  font-size: 17px;
  border-bottom: 1px solid #eee;
  border-left: 4px solid transparent;
}
```

รายการในเมนูโปรไฟล์ ตัวใหญ่ขึ้น มีแถบซ้ายโปร่งใส

**บรรทัด 1392–1394**

```css
.profile-menu .menu-item.tab:hover {
  border-left-color: var(--blue);
}
```

เอาเมาส์ชี้ แถบซ้ายเป็นสีม่วง

**บรรทัด 1395–1398**

```css
.profile-menu .menu-item small {
  color: var(--muted);
  font-size: 12px;
}
```

คำเล็ก "สลับบัญชี" สีเทา

**บรรทัด 1399–1404**

```css
.notif-menu {
  width: 390px;
  max-height: 70vh;
  overflow-y: auto;
  padding: 0;
}
```

.notif-menu — เมนูแจ้งเตือนกว้าง 390px สูงไม่เกิน 70% ของจอ เลื่อนได้

**บรรทัด 1405–1413**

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

**บรรทัด 1414–1417**

```css
.notif-head span {
  font-size: 13px;
  color: var(--muted);
}
```

คำ "ทุกอุปกรณ์" ตัวเล็กสีเทา

**บรรทัด 1418–1422**

```css
.notif-empty {
  padding: 26px 16px;
  text-align: center;
  color: var(--muted);
}
```

.notif-empty — ข้อความเมื่อไม่มีแจ้งเตือน

**บรรทัด 1423–1434**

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

**บรรทัด 1435–1437**

```css
.notif:hover {
  background: #f0f7ff;
}
```

เอาเมาส์ชี้ พื้นฟ้าอ่อน

**บรรทัด 1438–1441**

```css
.notif.now {
  border-left-color: #f59e0b;
  background: #fffaf0;
}
```

.notif.now — ถึงกำหนดวันนี้ แถบซ้ายสีส้ม พื้นเหลืองอ่อน

**บรรทัด 1442–1445**

```css
.notif.review {
  border-left-color: #7a1a6b;
  background: #fbf3fc;
}
```

.notif.review — แจ้งเตือนงาน รอการยืนยัน (เห็นเฉพาะ Admin): แถบซ้ายสีม่วง พื้นม่วงอ่อน

**บรรทัด 1446–1448**

```css
.notif.late {
  border-left-color: #d32f2f;
}
```

.notif.late — เลยกำหนดแล้ว แถบซ้ายสีแดง

**บรรทัด 1449–1453**

```css
.notif-top {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}
```

.notif-top — บรรทัดบน: ชื่อซ้าย จำนวนวันขวา

**บรรทัด 1454–1458**

```css
.notif-day {
  font-size: 12px;
  color: var(--muted);
  white-space: nowrap;
}
```

.notif-day — "อีก N วัน / เลยกำหนด" ตัวเล็กสีเทา

**บรรทัด 1459–1463**

```css
.notif-sub {
  font-size: 13px;
  color: #444;
  margin-top: 2px;
}
```

.notif-sub — บรรทัดรอง (วันที่ บริการ Model/S/N)

**บรรทัด 1465**

```css
/* ---------- Login ---------- */
```

คอมเมนต์หัวกลุ่มหน้า Login

**บรรทัด 1466–1472**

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

**บรรทัด 1473–1477**

```css
.login-card {
  background: #fff;
  width: min(540px, 100%);
  padding: 10px 36px 34px;
}
```

.login-card — การ์ดขาวกว้างไม่เกิน 540px

**บรรทัด 1478–1481**

```css
.login-card .brand {
  padding: 30px 0 0;
  font-size: 30px;
}
```

ชื่อระบบในหน้า Login ตัว 30px

**บรรทัด 1482–1484**

```css
.login-card .brand-line {
  margin: 22px 0 22px;
}
```

เส้นใต้ชื่อระบบในหน้า Login

**บรรทัด 1485–1487**

```css
.login-card .page-title {
  padding-left: 0;
}
```

หัวข้อ Login ชิดซ้าย

**บรรทัด 1488–1490**

```css
.login-card .page-sub {
  margin: -6px 0 18px;
}
```

ข้อความรองในหน้า Login ขยับขึ้นเล็กน้อย

**บรรทัด 1491–1498**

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

**บรรทัด 1499–1511**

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

**บรรทัด 1512–1514**

```css
.demo-row:hover {
  background: #e3eefc;
}
```

เอาเมาส์ชี้แถวนั้น (ไม่ได้ใช้)

**บรรทัด 1515–1518**

```css
.demo-row code {
  font-size: 13px;
  color: #124a99;
}
```

ตัวอักษรโค้ดในแถวนั้น (ไม่ได้ใช้)

**บรรทัด 1519–1522**

```css
.demo-note {
  color: var(--muted);
  font-size: 12px;
}
```

.demo-note — หมายเหตุของกล่องนั้น (ไม่ได้ใช้)

**บรรทัด 1524**

```css
/* ---------- จอเล็ก / พิมพ์ ---------- */
```

คอมเมนต์หัวกลุ่มจอเล็กและการพิมพ์

**บรรทัด 1525**

```css
@media (max-width: 900px) {
```

@media (max-width: 900px) — กฎในวงเล็บนี้ใช้เฉพาะจอที่กว้างไม่เกิน 900px (มือถือ/แท็บเล็ต)

**บรรทัด 1526–1528**

```css
  .shell {
    grid-template-columns: 1fr;
  }
```

โครงหน้าเหลือคอลัมน์เดียว (ไม่มีที่ให้เมนูซ้ายถาวร)

**บรรทัด 1529–1537**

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

**บรรทัด 1538–1540**

```css
  body.nav-open .sidebar {
    transform: none;
  }
```

เมื่อกดปุ่มเมนู (body มี nav-open) เมนูเลื่อนเข้ามา

**บรรทัด 1541–1543**

```css
  .tb-btn.burger {
    display: flex;
  }
```

แสดงปุ่มเมนูขีด 3 ขีด

**บรรทัด 1544–1546**

```css
  .cal-overlay {
    left: 0;
  }
```

ปฏิทินเต็มจอตั้งแต่ขอบซ้าย

**บรรทัด 1547–1549**

```css
  .panel {
    width: 100vw;
  }
```

แผงด้านขวากว้างเต็มจอ

**บรรทัด 1550–1556**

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

**บรรทัด 1557–1561**

```css
  .form-grid {
    grid-template-columns: 1fr;
    padding: 22px 20px;
    gap: 8px;
  }
```

ฟอร์มเหลือคอลัมน์เดียว (ป้ายชื่ออยู่บนช่องกรอก)

**บรรทัด 1562–1565**

```css
  .f-label {
    font-size: 19px;
    padding-top: 12px;
  }
```

ป้ายชื่อในฟอร์มเล็กลง

**บรรทัด 1566–1569**

```css
  .acc-info-wrap,
  .edit-grid {
    grid-template-columns: 1fr;
  }
```

หน้า My Account / แก้โปรไฟล์ เหลือคอลัมน์เดียว (รูปอยู่ใต้ข้อมูล)

**บรรทัด 1570–1572**

```css
  .avatar-big {
    justify-self: center;
  }
```

รูปโปรไฟล์ใหญ่อยู่กลาง

**บรรทัด 1573–1576**

```css
  .info-grid,
  .edit-fields {
    grid-template-columns: 1fr;
  }
```

ข้อมูล/ช่องกรอกในหน้า My Account เหลือคอลัมน์เดียว

**บรรทัด 1577–1579**

```css
  .img-grid {
    grid-template-columns: repeat(2, 1fr);
  }
```

ตารางรูปเหลือ 2 คอลัมน์

**บรรทัด 1580–1582**

```css
  .kv th {
    width: 42%;
  }
```

ช่องชื่อหัวข้อในตาราง .kv แคบลงเหลือ 42%

**บรรทัด 1583–1585**

```css
  .card {
    overflow-x: auto;
  }
```

การ์ดเลื่อนซ้าย-ขวาได้ ถ้าตารางกว้างเกินจอ

**บรรทัด 1586–1588**

```css
  .list-table {
    min-width: 520px;
  }
```

ตารางรายการกว้างอย่างน้อย 520px (ไม่บีบจนอ่านไม่ออก)

**บรรทัด 1589–1591**

```css
  .list-table td:first-child {
    white-space: nowrap;
  }
```

คอลัมน์แรกไม่ตัดบรรทัด

**บรรทัด 1592–1594**

```css
  .cal-cell {
    padding: 4px;
  }
```

ช่องปฏิทินระยะด้านในน้อยลง

**บรรทัด 1595–1598**

```css
  .cal-chip {
    font-size: 10px;
    padding: 2px 4px;
  }
```

ป้าย "มีการตรวจสอบ" ตัวเล็กลง

**บรรทัด 1599–1602**

```css
  .cal-title {
    min-width: 130px;
    font-size: 19px;
  }
```

ชื่อเดือนในหัวปฏิทินเล็กลง

**บรรทัด 1603**

```css
}
```

ปิดกลุ่มจอเล็ก

**บรรทัด 1604**

```css
@media print {
```

@media print — กฎในวงเล็บนี้ใช้เฉพาะตอนสั่งพิมพ์

**บรรทัด 1605–1609**

```css
  body.print-panel .shell,
  body.print-panel .cal-overlay,
  body.print-panel .popmenu {
    display: none !important;
  }
```

เมื่อพิมพ์แผงรายละเอียด (body มี print-panel) ซ่อนโครงหน้า ปฏิทิน และเมนูเด้ง

**บรรทัด 1610–1618**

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

**บรรทัด 1619–1621**

```css
  body.print-panel .panel-body {
    overflow: visible;
  }
```

เนื้อหาแผงแสดงทั้งหมด ไม่ตัดส่วนที่ต้องเลื่อน

**บรรทัด 1622–1628**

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

**บรรทัด 1629**

```css
}
```

ปิดกลุ่มการพิมพ์
