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
