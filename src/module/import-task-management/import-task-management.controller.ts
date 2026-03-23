import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { ImportTaskManagementService } from './import-task-management.service';
import { ListParamsDto } from 'src/dto/list-params.dto';
import { AuthGuard } from 'src/guard/auth.guard';
import { CreateItemDto } from './dto/create-item.dto';

@UseGuards(AuthGuard)
@Controller('import-task-management')
export class ImportTaskManagementController {
  constructor(private readonly importTaskManagementService: ImportTaskManagementService) { }

  @Post()
  async getListImportTaskManagement(@Req() req: any, @Body() body: ListParamsDto) {
    return this.importTaskManagementService.getListImportTaskManagement(req.hxbToken, body);
  }

  @Post('create-item')
  async createItem(@Req() req: any, @Body() body: CreateItemDto) {
    return this.importTaskManagementService.createItem(req.hxbToken, body);
  }
}
