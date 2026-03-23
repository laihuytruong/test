import { Injectable } from '@nestjs/common';
import { HexabaseService } from '../hexabase/hexabase.service';
import 'multer';
import { isCsvFile, isXlsxFile, parseCsvToData, parseExcelToData, toBuffer } from 'src/helpers/handle-file';

const filenameStore = new Map<string, string>()

@Injectable()
export class FileService {
  constructor(private readonly hexabaseService: HexabaseService) { }

  getFile(token: string, fileId: string) {
    return this.getFileMapped(token, fileId);
  }

  async uploadFile(token: string, file: Express.Multer.File) {
    const res = await this.hexabaseService.uploadFile(token, file.originalname, file.buffer);

    const fileId = (res as any)?.file_id;
    if (fileId) {
      filenameStore.set(fileId, file.originalname);
    }

    return res;
  }

  private async getFileMapped(token: string, fileId: string) {
    const raw = await this.hexabaseService.getFile(token, fileId);
    const buffer = toBuffer(raw);

    if (isXlsxFile(buffer)) {
      return parseExcelToData(buffer);
    }

    const text = buffer.toString('utf8');
    if (isCsvFile(text)) {
      return parseCsvToData(text);
    }

    if (!isCsvFile(text) && !isXlsxFile(buffer)) {
      throw new Error(`Unsupported file type for fileId=${fileId}. Only CSV/XLSX supported.`);
    }

    return raw;
  }

  async countRecordsInUploadedFile(token: string, fileId: string): Promise<number> {
    const raw = await this.hexabaseService.getFile(token, fileId);
    const buffer = toBuffer(raw);

    if (isXlsxFile(buffer)) {
      const { data } = parseExcelToData(buffer);
      return data.length;
    }

    const text = buffer.toString('utf8');
    if (isCsvFile(text)) {
      const { data } = parseCsvToData(text);
      return data.length;
    }

    throw new Error(`Unsupported file type for fileId=${fileId}. Only CSV/XLSX supported.`);
  }

  getStoredFilename(fileId: string) {
    return filenameStore.get(fileId);
  }

}
