import {
  BadRequestException,
  Controller,
  Get,
  Param,
  Post,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileService } from './file.service';
import { AuthGuard } from 'src/guard/auth.guard';
import { FileInterceptor } from '@nestjs/platform-express';

@UseGuards(AuthGuard)
@Controller('files')
export class FileController {
  constructor(private readonly fileService: FileService) { }

  @Get(":fileId")
  async getFile(@Req() req: any, @Param('fileId') fileId: string) {
    return this.fileService.getFile(req.hxbToken, fileId);
  }

  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file'),
  )
  async uploadFile(
    @Req() req: any,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException('Missing file');
    }

    return this.fileService.uploadFile(req.hxbToken, file);
  }
}
