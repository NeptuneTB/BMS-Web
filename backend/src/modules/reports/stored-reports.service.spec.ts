import { BadRequestException, NotFoundException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import { cleanDisplayName, parseCat, StoredReportsService } from './stored-reports.service.ts';

const actor = { id: 'u1', username: 'tech' } as AuthUser;
const PDF = Buffer.from('%PDF-1.4 test');
const XLSX = Buffer.from([0x50, 0x4b, 0x03, 0x04, 0, 0]);
const file = (originalname: string, buffer: Buffer) => ({
  originalname,
  buffer,
  size: buffer.length,
});

type Row = Record<string, unknown>;
const mkRow = (over: Row = {}): Row => ({
  id: 'r1',
  cat: 'ups',
  format: 'pdf',
  originalName: 'old.pdf',
  mimeType: 'application/pdf',
  sizeBytes: 5,
  storageKey: 'reports/ups/old-key.pdf',
  checksumSha256: 'x',
  uploadedBy: { username: 'tech' },
  createdAt: new Date('2026-12-14T03:00:00Z'),
  updatedAt: new Date('2026-12-14T03:00:00Z'),
  ...over,
});

/** In-memory stand-ins for Prisma / storage / audit (no database needed) */
function setup(existing: Row | null = null) {
  const prisma = {
    storedReport: {
      create: vi.fn(async ({ data }: { data: Row }) => mkRow({ id: 'new', ...data })),
      findUnique: vi.fn(async () => existing),
      findMany: vi.fn(async (): Promise<Row[]> => []),
      update: vi.fn(async ({ data }: { data: Row }) => mkRow({ ...existing, ...data })),
      delete: vi.fn(async () => existing),
    },
  };
  const storage = {
    putObject: vi.fn(async (i: { key: string; body: Buffer }) => ({
      key: i.key,
      size: i.body.length,
      checksumSha256: 'sum',
    })),
    deleteObject: vi.fn(async (_: { key: string }) => undefined),
    getObject: vi.fn(),
  };
  const audit = { record: vi.fn(async () => undefined) };
  const service = new StoredReportsService(prisma as never, audit as never, storage as never);
  return { service, prisma, storage, audit };
}

describe('parseCat', () => {
  it('accepts only the four categories', () => {
    expect(parseCat('ups')).toBe('ups');
    expect(() => parseCat('chilller')).toThrow(BadRequestException);
  });
});

describe('StoredReportsService.upload', () => {
  it('derives the format from the extension and stores under reports/<cat>/', async () => {
    const { service, storage, audit } = setup();
    const dto = await service.upload('ups', file('r.pdf', PDF), actor);
    expect(dto).toMatchObject({ format: 'pdf', name: 'r.pdf', uploadedBy: 'tech' });
    expect(storage.putObject.mock.calls[0][0].key).toMatch(/^reports\/ups\/[0-9a-f-]{36}\.pdf$/);
    expect(audit.record).toHaveBeenCalledWith(expect.objectContaining({ action: 'report.store' }));
  });

  it('accepts xlsx whose content is a zip container', async () => {
    const { service } = setup();
    expect((await service.upload('battery', file('r.xlsx', XLSX), actor)).format).toBe('xlsx');
  });

  it('rejects other extensions, fake content and an empty upload without touching storage', async () => {
    const { service, storage } = setup();
    await expect(service.upload('ups', file('r.docx', XLSX), actor)).rejects.toThrow('.pdf หรือ .xlsx');
    await expect(service.upload('ups', file('r.pdf', Buffer.from('not a pdf')), actor)).rejects.toThrow(
      'เนื้อไฟล์ไม่ตรงกับนามสกุลไฟล์',
    );
    await expect(service.upload('ups', undefined, actor)).rejects.toThrow('ไม่พบไฟล์');
    expect(storage.putObject).not.toHaveBeenCalled();
  });

  it('removes the stored object if the database insert fails', async () => {
    const { service, prisma, storage } = setup();
    prisma.storedReport.create.mockRejectedValueOnce(new Error('db down'));
    await expect(service.upload('ups', file('r.pdf', PDF), actor)).rejects.toThrow('db down');
    expect(storage.deleteObject).toHaveBeenCalledOnce();
  });
});

describe('StoredReportsService.history', () => {
  const row = (id: string, at: string) => mkRow({ id, createdAt: new Date(at) });

  it('returns newest uploads first with uploader and edit time', async () => {
    const { service, prisma } = setup();
    prisma.storedReport.findMany.mockResolvedValueOnce([
      row('a2', '2026-12-14T05:00:00Z'),
      row('a1', '2026-12-14T03:00:00Z'),
    ]);
    const { items, nextBefore } = await service.history('ups', 20);
    expect(items.map((r) => [r.id, r.uploadedBy])).toEqual([['a2', 'tech'], ['a1', 'tech']]);
    expect(items[0]).toHaveProperty('updatedAt');
    expect(nextBefore).toBeNull();
  });

  it('pages with a keyset cursor: asks for limit + 1 rows and returns nextBefore', async () => {
    const { service, prisma } = setup();
    prisma.storedReport.findMany.mockResolvedValueOnce([
      row('a3', '2026-12-14T05:00:00Z'),
      row('a2', '2026-12-14T04:00:00Z'),
      row('a1', '2026-12-14T03:00:00Z'),
    ]);
    const { items, nextBefore } = await service.history('ups', 2, '2026-12-15T00:00:00Z');
    expect(prisma.storedReport.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ take: 3, where: expect.objectContaining({ createdAt: { lt: new Date('2026-12-15T00:00:00Z') } }) }),
    );
    expect(items).toHaveLength(2);
    expect(nextBefore).toBe('2026-12-14T04:00:00.000Z');
  });

  it('rejects a malformed cursor', async () => {
    const { service } = setup();
    await expect(service.history('ups', 20, 'yesterday')).rejects.toThrow(BadRequestException);
  });
});

describe('StoredReportsService.open / remove / rename / replace', () => {
  it('returns 404 for an unknown id', async () => {
    const { service } = setup(null);
    await expect(service.open('x')).rejects.toThrow(NotFoundException);
    await expect(service.remove('x', actor)).rejects.toThrow(NotFoundException);
    await expect(service.rename('x', 'n', actor)).rejects.toThrow(NotFoundException);
    await expect(service.replace('x', file('r.pdf', PDF), actor)).rejects.toThrow(NotFoundException);
  });

  it('rename keeps the file extension and rejects an empty name', async () => {
    const { service, prisma, audit } = setup(mkRow());
    expect((await service.rename('r1', 'December report', actor)).name).toBe('December report.pdf');
    expect((await service.rename('r1', 'wrong.xlsx', actor)).name).toBe('wrong.pdf');
    expect(prisma.storedReport.update).toHaveBeenCalledTimes(2);
    expect(audit.record).toHaveBeenCalledWith(expect.objectContaining({ action: 'report.rename' }));
    await expect(service.rename('r1', '   ', actor)).rejects.toThrow('ชื่อไฟล์ต้องไม่ว่าง');
    await expect(service.rename('r1', '.pdf', actor)).rejects.toThrow('ชื่อไฟล์ต้องไม่ว่าง');
  });

  it('rename keeps Thai names intact and strips path separators', async () => {
    const { service } = setup(mkRow());
    expect((await service.rename('r1', 'รายงาน ธ.ค. 2569', actor)).name).toBe('รายงาน ธ.ค. 2569.pdf');
    expect((await service.rename('r1', 'สรุปไฟฟ้า ม.ค.', actor)).name).toBe('สรุปไฟฟ้า ม.ค.pdf');
    expect(cleanDisplayName('../../etc/passwd')).toBe('passwd');
    expect(cleanDisplayName('a\u0000b"c')).toBe('abc');
  });

  it('replace writes the new file, updates the row (not created_at) and removes the old file', async () => {
    const { service, prisma, storage } = setup(mkRow());
    const dto = await service.replace('r1', file('new.xlsx', XLSX), actor);
    expect(dto).toMatchObject({ format: 'xlsx', name: 'new.xlsx', uploadedAt: '2026-12-14T03:00:00.000Z' });
    const data = prisma.storedReport.update.mock.calls[0][0].data;
    expect(data).not.toHaveProperty('createdAt');
    expect(storage.putObject).toHaveBeenCalledOnce();
    expect(storage.deleteObject).toHaveBeenCalledWith({ key: 'reports/ups/old-key.pdf' });
  });

  it('replace keeps the old file and drops the new one when the database update fails', async () => {
    const { service, prisma, storage } = setup(mkRow());
    prisma.storedReport.update.mockRejectedValueOnce(new Error('db down'));
    await expect(service.replace('r1', file('new.pdf', PDF), actor)).rejects.toThrow('db down');
    expect(storage.deleteObject).toHaveBeenCalledOnce();
    expect(storage.deleteObject.mock.calls[0][0].key).not.toBe('reports/ups/old-key.pdf');
  });

  it('replace rejects a bad file before touching storage', async () => {
    const { service, storage } = setup(mkRow());
    await expect(service.replace('r1', file('x.pdf', Buffer.from('nope')), actor)).rejects.toThrow(BadRequestException);
    expect(storage.putObject).not.toHaveBeenCalled();
  });

  it('remove deletes the row and the file on the NAS, with an audit entry', async () => {
    const { service, prisma, storage, audit } = setup(mkRow());
    await service.remove('r1', actor);
    expect(prisma.storedReport.delete).toHaveBeenCalledWith({ where: { id: 'r1' } });
    expect(storage.deleteObject).toHaveBeenCalledWith({ key: 'reports/ups/old-key.pdf' });
    expect(audit.record).toHaveBeenCalledWith(expect.objectContaining({ action: 'report.delete' }));
  });
});
