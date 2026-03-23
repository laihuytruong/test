import { Controller, Post, Body, Req, UseGuards } from '@nestjs/common';
import { ProjectService } from './project.service';
import { ListParamsDto } from 'src/dto/list-params.dto';
import { AuthGuard } from 'src/guard/auth.guard';

@UseGuards(AuthGuard)
@Controller('projects')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) { }

  @Post()
  async getListProjects(@Req() req: any, @Body() body: ListParamsDto) {
    return this.projectService.getListProjects(req.hxbToken, body);
  }
}
