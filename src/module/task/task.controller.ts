import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { TaskService } from './task.service';
import { AuthGuard } from 'src/guard/auth.guard';
import { ListParamsDto } from 'src/dto/list-params.dto';

@UseGuards(AuthGuard)
@Controller('tasks')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Post()
  async getTasks(@Req() req: any, @Body() body: ListParamsDto) {
    return this.taskService.getListTasks(req.hxbToken, body);
  }
}