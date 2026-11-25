import { describe, expect, it } from 'vitest';
import {
  extOf,
  matchesFileSignature,
  mimeForName,
} from './file-type.validator.ts';

describe('file-type.validator', () => {
  it('allowlist ตามนามสกุล', () => {
    expect(mimeForName('รายงาน.PDF')).toBe('application/pdf');
    expect(mimeForName('a.xlsx')).toContain('spreadsheetml');
    expect(mimeForName('virus.exe')).toBeNull();
    expect(mimeForName('งาน.ZIP')).toBe('application/zip');
    expect(extOf('README')).toBe('');
    expect(mimeForName('page.html')).toBeNull();
    expect(mimeForName('a.svg')).toBeNull();
  });

  it('ตรวจ magic bytes', () => {
    expect(
      matchesFileSignature(Buffer.from('%PDF-1.7'), 'application/pdf'),
    ).toBe(true);
    expect(matchesFileSignature(Buffer.from('<html>'), 'application/pdf')).toBe(
      false,
    );
    expect(
      matchesFileSignature(Buffer.from([0xff, 0xd8, 0xff, 0xe0]), 'image/jpeg'),
    ).toBe(true);
    expect(
      matchesFileSignature(Buffer.from([0x89, 0x50, 0x4e, 0x47]), 'image/jpeg'),
    ).toBe(false);
    expect(matchesFileSignature(Buffer.from('a,b\n1,2'), 'text/csv')).toBe(
      true,
    );
    expect(
      matchesFileSignature(Buffer.from([0x41, 0x00, 0x42]), 'text/plain'),
    ).toBe(false);
    expect(
      matchesFileSignature(Buffer.from('PK\x03\x04'), 'application/zip'),
    ).toBe(true);
    expect(matchesFileSignature(Buffer.from('MZ'), 'application/zip')).toBe(
      false,
    );
  });
});
