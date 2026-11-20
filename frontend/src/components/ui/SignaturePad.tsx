type SignaturePadProps = {
  value?: string
  onChange: (dataUrl: string) => void
}

/** ช่องเซ็นชื่อด้วยเมาส์ / นิ้ว */
export default function SignaturePad(_props: SignaturePadProps) {
  /** เริ่มลากเส้น */
  function startDraw(e: PointerEvent) {
    // TODO
  }

  /** ลากเส้น */
  function draw(e: PointerEvent) {
    // TODO
  }

  /** จบเส้น */
  function endDraw() {
    // TODO
  }

  /** ล้างลายเซ็น */
  function clear() {
    // TODO
  }

  void [startDraw, draw, endDraw, clear]
  return null
}
