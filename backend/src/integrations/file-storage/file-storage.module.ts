import { Global, Module } from '@nestjs/common';
import { NfsStorageService } from './nfs-storage.service.ts';
import { S3StorageService } from './s3-storage.service.ts';

/** TODO: provide FILE_STORAGE ตาม storageConfig.provider */
@Global()
@Module({
  providers: [NfsStorageService, S3StorageService],
  exports: [NfsStorageService, S3StorageService],
})
export class FileStorageModule {}
