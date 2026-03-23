import { Injectable } from '@nestjs/common';
import { HexabaseService } from '../hexabase/hexabase.service';
import { ListParamsDto } from 'src/dto/list-params.dto';
import { buildPayload } from 'src/helpers/build-payload';

@Injectable()
export class TaskService {
  constructor(private readonly hexabaseService: HexabaseService) {}

  getListTasks(token: string, dto: ListParamsDto) {
    const payload = buildPayload(dto)

    return this.hexabaseService.getListTasks(token, payload);
  }
}