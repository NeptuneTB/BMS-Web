/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   หัวของหน้า My Account (ชื่อหน้าและคำอธิบาย)
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - pages/my-account/ChangePasswordForm.tsx
 *   - pages/my-account/EditProfileForm.tsx
 *   - pages/my-account/index.tsx
 * ── จบคู่มือไฟล์ ──
 */
/** หัวหน้า My Account: ชื่อ + คำอธิบาย + เส้นคั่น */
export default function AccountHead({ title, sub }: { title: string; sub: string }) {
  return (
    <>
      <h1 className="page-title">{title}</h1>
      <p className="page-sub">{sub}</p>
      <hr className="thin" />
    </>
  )
}
