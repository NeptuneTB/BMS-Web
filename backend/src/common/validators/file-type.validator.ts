/** นามสกุลอยู่ใน allowlist (JPG/PNG/WEBP/PDF/DOCX/XLSX/CSV) */
export function isAllowedExtension(fileName: string) {
  // TODO
}

/** MIME อยู่ใน allowlist */
export function isAllowedMime(mime: string) {
  // TODO
}

/** ตรวจ magic bytes ตรงกับชนิดไฟล์ */
export function matchesFileSignature(buffer: Buffer, mime: string) {
  // TODO
}
