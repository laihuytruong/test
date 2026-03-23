import { Module } from '@nestjs/common';
import { AuthModule } from './module/auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { HexabaseModule } from './module/hexabase/hexabase.module';
import { TaskModule } from './module/task/task.module';
import { ProjectModule } from './module/project/project.module';
import { StatusModule } from './module/status/status.module';
import { FileModule } from './module/file/file.module';
import { ImportTaskManagementModule } from './module/import-task-management/import-task-management.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    HexabaseModule,
    AuthModule,
    TaskModule,
    ProjectModule,
    StatusModule,
    FileModule,
    ImportTaskManagementModule
  ],
})
export class AppModule { }
