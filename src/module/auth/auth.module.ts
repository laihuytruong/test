import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { HexabaseModule } from '../hexabase/hexabase.module';

@Module({
  imports: [HexabaseModule],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
