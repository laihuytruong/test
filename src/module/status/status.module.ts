import { Module } from '@nestjs/common';
import { StatusService } from './status.service';
import { StatusController } from './status.controller';
import { HexabaseModule } from '../hexabase/hexabase.module';

@Module({
  imports: [HexabaseModule],
  controllers: [StatusController],
  providers: [StatusService],
})
export class StatusModule {}
