import type { Readable } from 'node:stream';

export interface PutObjectInput {
  key: string;
  body: Buffer | Readable;
  contentType: string;
}
export interface GetObjectInput {
  key: string;
}
export interface DeleteObjectInput {
  key: string;
}
export interface StoredObject {
  key: string;
  size: number;
  checksumSha256?: string;
}

/** ไม่ผูก Business Logic กับ NAS / NFS / S3 โดยตรง */
export interface FileStorageService {
  putObject(input: PutObjectInput): Promise<StoredObject>;
  getObject(input: GetObjectInput): Promise<Readable>;
  deleteObject(input: DeleteObjectInput): Promise<void>;
  exists(input: GetObjectInput): Promise<boolean>;
}

export const FILE_STORAGE = Symbol('FILE_STORAGE');
