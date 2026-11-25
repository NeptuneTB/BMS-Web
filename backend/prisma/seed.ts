/**
 * ใส่ข้อมูลตั้งต้นลงฐานข้อมูล — รันซ้ำได้ (idempotent)
 *   npm run prisma:seed -w backend
 *
 * 1. อุปกรณ์ 17 ตัว (รายการล็อกตายตัว): เพิ่มตัวที่ยังไม่มี — ตัวที่มีแล้วอัปเดตแค่ชื่อ/หมวด/ลำดับ ไม่ทับ model / sn / location ที่ผู้ใช้แก้ไว้
 * 2. บัญชี:
 *    - SEED_DEMO_USERS=true → บัญชีทดสอบ 11 บัญชี (เครื่องพัฒนาเท่านั้น)
 *    - ถ้ายังไม่มีบัญชีเลย และตั้ง SEED_ADMIN_USERNAME / SEED_ADMIN_PASSWORD → สร้าง Super Admin คนแรก (เครื่องจริง)
 */
import bcrypt from 'bcrypt';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.ts';
import { DEVICES } from '../src/modules/equipment/data/equipment.data.ts';
import { DEMO_ACCOUNTS } from './data/demo-accounts.ts';

try {
  process.loadEnvFile('.env');
} catch {
  // ไม่มีไฟล์ .env — ใช้ค่าจาก environment
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL ?? '' }),
});
const BCRYPT_ROUNDS = 12;

async function seedEquipment() {
  let added = 0;
  for (const [i, d] of DEVICES.entries()) {
    const fixed = {
      cat: d.cat,
      name: d.name,
      tag: d.tag ?? null,
      form: d.form,
      hasDetail: d.hasDetail,
      sortOrder: i,
    };
    const exists = await prisma.equipment.findUnique({ where: { id: d.id } });
    if (exists)
      await prisma.equipment.update({ where: { id: d.id }, data: fixed });
    else {
      await prisma.equipment.create({
        data: {
          id: d.id,
          ...fixed,
          model: d.model,
          sn: d.sn,
          location: d.location,
        },
      });
      added++;
    }
  }
  console.log(`อุปกรณ์: ${DEVICES.length} ตัว (เพิ่มใหม่ ${added})`);
}

async function seedUsers() {
  if (process.env.SEED_DEMO_USERS === 'true') {
    for (const a of DEMO_ACCOUNTS) {
      const { password, ...rest } = a;
      await prisma.user.upsert({
        where: { username: a.username },
        update: {},
        create: {
          ...rest,
          passwordHash: await bcrypt.hash(password, BCRYPT_ROUNDS),
        },
      });
    }
    console.log(`บัญชีทดสอบ: ${DEMO_ACCOUNTS.length} บัญชี (เฉพาะเครื่องพัฒนา)`);
  }

  const count = await prisma.user.count();
  const username = process.env.SEED_ADMIN_USERNAME?.trim().toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD ?? '';
  if (count === 0 && username) {
    if (password.length < 12)
      throw new Error('SEED_ADMIN_PASSWORD ต้องยาวอย่างน้อย 12 ตัวอักษร');
    await prisma.user.create({
      data: {
        username,
        passwordHash: await bcrypt.hash(password, BCRYPT_ROUNDS),
        role: 'SUPER_ADMIN',
        firstName: 'Super',
        lastName: 'Admin',
      },
    });
    console.log(`สร้าง Super Admin คนแรก: ${username}`);
  } else if (count === 0) {
    console.log(
      'ยังไม่มีบัญชี — ตั้ง SEED_ADMIN_USERNAME / SEED_ADMIN_PASSWORD (หรือ SEED_DEMO_USERS=true บนเครื่องพัฒนา) แล้วรันใหม่',
    );
  }
}

try {
  await seedEquipment();
  await seedUsers();
} finally {
  await prisma.$disconnect();
}
