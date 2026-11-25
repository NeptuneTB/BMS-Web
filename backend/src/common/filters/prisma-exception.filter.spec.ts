import { describe, expect, it } from 'vitest';
import { Prisma } from '../../generated/prisma/client.ts';
import { fromPrismaError } from './prisma-exception.filter.ts';

const prismaError = (code: string) =>
  new Prisma.PrismaClientKnownRequestError('x', {
    code,
    clientVersion: 'test',
  });

describe('fromPrismaError', () => {
  it('แปลงรหัสที่รู้จักเป็น 409 / 404', () => {
    expect(fromPrismaError(prismaError('P2002'))?.getStatus()).toBe(409);
    expect(fromPrismaError(prismaError('P2003'))?.getStatus()).toBe(409);
    expect(fromPrismaError(prismaError('P2025'))?.getStatus()).toBe(404);
  });
  it('รหัสอื่น / error ทั่วไป = null (เป็น 500 ตามเดิม)', () => {
    expect(fromPrismaError(prismaError('P1001'))).toBeNull();
    expect(fromPrismaError(new Error('x'))).toBeNull();
  });
});
