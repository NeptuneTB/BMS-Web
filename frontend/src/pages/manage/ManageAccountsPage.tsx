type ManageAccountsPageProps = {
  kind: import('../../types/account').Role
}

/** จัดการบัญชีช่าง / ผู้ใช้ทั่วไป / Admin */
export default function ManageAccountsPage(_props: ManageAccountsPageProps) {
  /** โหลดรายการบัญชี */
  function loadAccounts() {
    // TODO
  }

  /** เปิดแผงจัดการบัญชี */
  function selectAccount(id: string) {
    // TODO
  }

  /** เพิ่มบัญชี */
  function openAddAccount() {
    // TODO
  }

  void [loadAccounts, selectAccount, openAddAccount]
  return null
}
