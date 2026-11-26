import { Global, Module } from '@nestjs/common';
import { storageConfig } from '../../config/storage.config.ts';
import { FILE_STORAGE } from './file-storage.interface.ts';
import { NfsStorageService } from './nfs-storage.service.ts';

/** ที่เก็บไฟล์: ใช้ NAS ผ่าน NFS (ADR-0004) — inject ด้วย @Inject(FILE_STORAGE) */
@Global()
@Module({
  providers: [
    NfsStorageService,
    {
      provide: FILE_STORAGE,
      useFactory: (nfs: NfsStorageService) => {
        if (storageConfig.provider !== 'nfs')
          throw new Error(
            `FILE_STORAGE_PROVIDER=${storageConfig.provider} ยังไม่รองรับ — ใช้ nfs (ADR-0004)`,
          );
        return nfs;
      },
      inject: [NfsStorageService],
    },
  ],
  exports: [FILE_STORAGE, NfsStorageService],
})
export class FileStorageModule {}
