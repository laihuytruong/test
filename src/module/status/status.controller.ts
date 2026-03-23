import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { StatusService } from './status.service';
import { ListParamsDto } from 'src/dto/list-params.dto';
import { AuthGuard } from 'src/guard/auth.guard';

@UseGuards(AuthGuard)
@Controller('status')
export class StatusController {
  constructor(private readonly statusService: StatusService) {}

  @Post()
  async getListStatus(@Req() req: any, @Body() body: ListParamsDto) {
    return this.statusService.getListStatus(req.hxbToken, body);
  }
}
