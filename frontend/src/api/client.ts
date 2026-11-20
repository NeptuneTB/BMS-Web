import { env } from '../config/env'

void env

/** เรียก API (แนบ token อัตโนมัติ) */
export function request(method: string, path: string, body?: unknown) {
  // TODO
}

/** GET */
export function get(path: string) {
  // TODO
}

/** POST */
export function post(path: string, body?: unknown) {
  // TODO
}

/** PATCH */
export function patch(path: string, body?: unknown) {
  // TODO
}

/** DELETE */
export function del(path: string) {
  // TODO
}

/** อัปโหลดไฟล์ (multipart) */
export function upload(path: string, file: File) {
  // TODO
}

/** ดาวน์โหลดไฟล์เป็น Blob */
export function download(path: string) {
  // TODO
}

/** อ่าน token ที่เก็บไว้ */
export function getToken() {
  // TODO
}

/** เก็บ / ลบ token */
export function setToken(token: string | null) {
  // TODO
}
