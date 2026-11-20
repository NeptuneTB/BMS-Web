type MoreMenuProps = {
  recordId: string
}

/** More: Print / Export / Mark as Completed / Delete */
export default function MoreMenu(_props: MoreMenuProps) {
  /** Print */
  function handlePrint() {
    // TODO
  }

  /** Export */
  function handleExport() {
    // TODO
  }

  /** Mark as Completed */
  function handleMarkCompleted() {
    // TODO
  }

  /** Delete (Admin) */
  function handleDelete() {
    // TODO
  }

  void [handlePrint, handleExport, handleMarkCompleted, handleDelete]
  return null
}
