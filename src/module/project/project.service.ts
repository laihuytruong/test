import { Injectable } from '@nestjs/common';
import { HexabaseService } from '../hexabase/hexabase.service';
import { ListParamsDto } from 'src/dto/list-params.dto';
import { buildPayload } from 'src/helpers/build-payload';

@Injectable()
export class ProjectService {
  constructor(private readonly hexabaseService: HexabaseService) { }

  getListProjects(token: string, dto: ListParamsDto) {
    const payload = buildPayload(dto)

    return this.hexabaseService.getListProjects(token, payload);
  }
}
