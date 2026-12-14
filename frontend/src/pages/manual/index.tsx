import Markdown from './Markdown'
import manual from './user-manual.md?raw'

/** หน้าคู่มือการใช้งาน — เนื้อหามาจากไฟล์ user-manual.md (แก้ไฟล์นั้นไฟล์เดียว) */
export default function Manual() {
  return (
    <div className="card">
      <h1 className="page-title">คู่มือการใช้งาน Building Maintenance System (BMS)</h1>
      <div className="page-body">
        <article className="manual">
          <Markdown source={manual.replace(/^# .*\n/, '')} />
        </article>
      </div>
    </div>
  )
}
