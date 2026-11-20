type CategoryPageProps = {
  cat: import('../../types/device').DeviceCategory
}

/** หน้าหมวดอุปกรณ์: ตาราง All Requests + แผงรายละเอียดด้านขวา */
export default function CategoryPage(_props: CategoryPageProps) {
  /** โหลดรายการของหมวด */
  function loadRecords() {
    // TODO
  }

  /** เลือกแถว -> เปิด DetailPanel */
  function selectRecord(id: string) {
    // TODO
  }

  /** ปิดแผง */
  function closeDetail() {
    // TODO
  }

  void [loadRecords, selectRecord, closeDetail]
  return null
}
