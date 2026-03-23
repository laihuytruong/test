import { Module } from '@nestjs/common';
import { TaskController } from './task.controller';
import { TaskService } from './task.service';
import { HexabaseModule } from '../hexabase/hexabase.module';

@Module({
  imports: [HexabaseModule],
  controllers: [TaskController],
  providers: [TaskService],
})
export class TaskModule {}