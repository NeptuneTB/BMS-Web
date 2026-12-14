import { ApiTags } from '@nestjs/swagger';
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  StreamableFile,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { IsString, MaxLength } from 'class-validator';
import { ApiFileUpload } from '../../common/decorators/api-file.decorator.ts';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import { CurrentUser } from '../../common/decorators/current-user.decorator.ts';
import { RequirePermissions } from '../../common/decorators/permissions.decorator.ts';
import { appConfig } from '../../config/app.config.ts';
import type { UploadedFileLike } from '../attachments/attachments.service.ts';
import { parseCat, StoredReportsService } from './stored-reports.service.ts';

class RenameBody {
  @IsString() @MaxLength(300) name: string;
}

const uploadInterceptor = () =>
  UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: appConfig.maxUploadMb * 1024 * 1024, files: 1 },
    }),
  );

/** Report files kept on the NAS: upload, history, download, rename, replace, delete */
@ApiTags('รายงานที่เก็บไว้')
@Controller('reports/stored')
@RequirePermissions('reports.export')
export class StoredReportsController {
  constructor(private readonly service: StoredReportsService) {}

  /** Upload history of a category, newest first ?cat=&limit=&before= (before = previous page's nextBefore) */
  @Get('history')
  history(
    @Query('cat') cat: string,
    @Query('limit', new ParseIntPipe({ optional: true })) limit?: number,
    @Query('before') before?: string,
  ) {
    return this.service.history(parseCat(cat), limit, before);
  }

  /** Download a stored file */
  @Get('files/:id')
  async download(@Param('id', ParseUUIDPipe) id: string) {
    const { meta, stream } = await this.service.open(id);
    return new StreamableFile(stream, {
      type: meta.mimeType,
      length: meta.sizeBytes,
      disposition: `attachment; filename="report"; filename*=UTF-8''${encodeURIComponent(meta.originalName)}`,
    });
  }

  /** Rename a stored file (the extension is kept) */
  @Patch('files/:id')
  @RequirePermissions('reports.store')
  rename(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: RenameBody,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.rename(id, body.name, user);
  }

  /** Replace the file of a stored report (multipart field "file", .pdf or .xlsx) */
  @Post('files/:id/replace')
  @RequirePermissions('reports.store')
  @uploadInterceptor()
  @ApiFileUpload('pdf / xlsx — extension and content are both checked')
  replace(
    @Param('id', ParseUUIDPipe) id: string,
    @UploadedFile() file: UploadedFileLike | undefined,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.replace(id, file, user);
  }

  /** Delete a stored report permanently (row + file) */
  @Delete('files/:id')
  @RequirePermissions('reports.store')
  @HttpCode(204)
  remove(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: AuthUser) {
    return this.service.remove(id, user);
  }

  /** Upload a report to a category (multipart field "file", .pdf or .xlsx); date/time = now */
  @Post(':cat')
  @RequirePermissions('reports.store')
  @uploadInterceptor()
  @ApiFileUpload('pdf / xlsx — extension and content are both checked')
  upload(
    @Param('cat') cat: string,
    @UploadedFile() file: UploadedFileLike | undefined,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.upload(parseCat(cat), file, user);
  }
}
