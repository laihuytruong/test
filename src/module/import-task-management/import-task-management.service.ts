import { Injectable } from '@nestjs/common';
import { HexabaseService } from '../hexabase/hexabase.service';
import { ListParamsDto } from 'src/dto/list-params.dto';
import { buildPayload } from 'src/helpers/build-payload';
import { CreateItemDto } from './dto/create-item.dto';
import { FileService } from '../file/file.service';

@Injectable()
export class ImportTaskManagementService {
  constructor(
    private readonly hexabaseService: HexabaseService,
    private readonly fileService: FileService
  ) { }

  getListImportTaskManagement(token: string, dto: ListParamsDto) {
    const payload = buildPayload(dto)

    return this.hexabaseService.getListImportTaskManagement(token, payload);
  }

  async createItem(token: string, body: CreateItemDto) {
    const total = await this.fileService.countRecordsInUploadedFile(token, body.item.DataFile[0])

    const filename = this.fileService.getStoredFilename(body.item.DataFile[0])
    
    const payload = {
      ...body,
      TotalTaskImport: total,
      DataFileName: filename
    }

    return this.hexabaseService.createItem(token, payload)
  }
}
