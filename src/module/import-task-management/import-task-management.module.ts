import { Module } from '@nestjs/common';
import { ImportTaskManagementService } from './import-task-management.service';
import { ImportTaskManagementController } from './import-task-management.controller';
import { HexabaseModule } from '../hexabase/hexabase.module';
import { FileModule } from '../file/file.module';

@Module({
  imports: [HexabaseModule, FileModule],
  controllers: [ImportTaskManagementController],
  providers: [ImportTaskManagementService],
})
export class ImportTaskManagementModule {}
