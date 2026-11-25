/** ชนิดไฟล์ที่อนุญาต: นามสกุล -> MIME (allowlist) */
export const ALLOWED_FILES: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  pdf: 'application/pdf',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  doc: 'application/msword',
  xls: 'application/vnd.ms-excel',
  ppt: 'application/vnd.ms-powerpoint',
  csv: 'text/csv',
  txt: 'text/plain',
};

/** รูปที่แสดงในแกลเลอรีได้ */
export const IMAGE_MIMES = ['image/jpeg', 'image/png', 'image/webp'];

const ext = (name: string) => name.toLowerCase().split('.').pop() ?? '';

/** นามสกุลอยู่ใน allowlist */
export function isAllowedExtension(fileName: string) {
  return ext(fileName) in ALLOWED_FILES;
}

/** MIME ที่ถูกต้องตามนามสกุล (ไม่เชื่อ MIME ที่เบราว์เซอร์ส่งมา) */
export function mimeForName(fileName: string): string | null {
  return ALLOWED_FILES[ext(fileName)] ?? null;
}

/** MIME อยู่ใน allowlist */
export function isAllowedMime(mime: string) {
  return Object.values(ALLOWED_FILES).includes(mime);
}

const startsWith = (b: Buffer, sig: number[], offset = 0) =>
  sig.every((v, i) => b[offset + i] === v);

/** ตรวจ magic bytes ตรงกับชนิดไฟล์ (กันไฟล์ปลอมนามสกุล) */
export function matchesFileSignature(buffer: Buffer, mime: string) {
  switch (mime) {
    case 'image/jpeg':
      return startsWith(buffer, [0xff, 0xd8, 0xff]);
    case 'image/png':
      return startsWith(
        buffer,
        [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
      );
    case 'image/webp':
      return (
        startsWith(buffer, [0x52, 0x49, 0x46, 0x46]) &&
        startsWith(buffer, [0x57, 0x45, 0x42, 0x50], 8)
      );
    case 'application/pdf':
      return startsWith(buffer, [0x25, 0x50, 0x44, 0x46]);
    case ALLOWED_FILES.docx:
    case ALLOWED_FILES.xlsx:
    case ALLOWED_FILES.pptx:
      return startsWith(buffer, [0x50, 0x4b, 0x03, 0x04]); // ไฟล์ Office เป็น zip
    case ALLOWED_FILES.doc:
    case ALLOWED_FILES.xls:
    case ALLOWED_FILES.ppt:
      return startsWith(
        buffer,
        [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1],
      ); // Office รุ่นเก่า (OLE)
    case 'text/csv':
    case 'text/plain':
      return !buffer.subarray(0, 4096).includes(0); // ข้อความ: ไม่มี byte 0
    default:
      return false;
  }
}
