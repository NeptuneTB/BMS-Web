import bcrypt from 'bcrypt';

const ROUNDS = 12;

/** แฮชรหัสผ่านก่อนเก็บ (ไม่เคยเก็บรหัสผ่านจริง) */
export async function hashPassword(plain: string) {
  return bcrypt.hash(plain, ROUNDS);
}

/** เทียบรหัสผ่านกับค่าแฮช */
export async function verifyPassword(plain: string, hash: string) {
  return bcrypt.compare(plain, hash);
}

/** hash จำลองไว้เทียบเมื่อไม่พบ username — ให้เวลาตอบเท่ากับกรณีพบ (กันเดาว่ามีบัญชีนี้ไหม) */
export const DUMMY_HASH = bcrypt.hashSync('dummy-password-for-timing', ROUNDS);
