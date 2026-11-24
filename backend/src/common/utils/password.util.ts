import bycrpt from 'bcrypt';

/** แฮชรหัสผ่านก่อนเก็บ */
export async function hashPassword(plain: string) {
  const saltRounds = 10;
  const hash = await bycrpt.hash(plain, saltRounds);
  return hash;
}

/** เทียบรหัสผ่านกับค่าแฮช */
export async function verifyPassword(plain: string, hash: string) {
  const isMatch = await bycrpt.compare(plain, hash);
  return isMatch;
}
