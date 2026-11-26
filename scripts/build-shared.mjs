import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';

if (!existsSync(new URL('../packages/shared/tsconfig.json', import.meta.url))) {
  console.log('@bms/shared: ไม่มีซอร์ส — ข้ามการ build');
} else {
  execSync('npm run build -w @bms/shared', { stdio: 'inherit' });
}
