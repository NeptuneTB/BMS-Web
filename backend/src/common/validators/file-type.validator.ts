/**
 * ชนิดไฟล์ที่ระบบตรวจเนื้อไฟล์ (magic bytes) ได้: นามสกุล -> MIME
 * ชนิดที่เปิดให้อัปโหลดจริงเลือกจากรายการนี้ใน .env (UPLOAD_FILE_EXTENSIONS) — ชนิดอื่นใส่ใน .env ไม่ได้
 */
export const KNOWN_FILE_TYPES: Record<string, string> = {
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
  zip: 'application/zip',
};

/** นามสกุลรูปที่แสดงในแกลเลอรีได้ (ปุ่ม + Image) */
export const IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp'];

/** นามสกุลไฟล์ (ตัวพิมพ์เล็ก ไม่มีจุด) */
export const extOf = (name: string) =>
  name.includes('.') ? (name.toLowerCase().split('.').pop() ?? '') : '';

/** MIME ตามนามสกุล (ไม่เชื่อ MIME ที่เบราว์เซอร์ส่งมา) — null = ชนิดที่ระบบไม่รู้จัก */
export function mimeForName(fileName: string): string | null {
  return KNOWN_FILE_TYPES[extOf(fileName)] ?? null;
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
    case KNOWN_FILE_TYPES.docx:
    case KNOWN_FILE_TYPES.xlsx:
    case KNOWN_FILE_TYPES.pptx:
    case KNOWN_FILE_TYPES.zip:
      return (
        startsWith(buffer, [0x50, 0x4b, 0x03, 0x04]) ||
        startsWith(buffer, [0x50, 0x4b, 0x05, 0x06]) // zip ว่าง
      ); // ไฟล์ Office รุ่นใหม่ก็เป็น zip
    case KNOWN_FILE_TYPES.doc:
    case KNOWN_FILE_TYPES.xls:
    case KNOWN_FILE_TYPES.ppt:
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
