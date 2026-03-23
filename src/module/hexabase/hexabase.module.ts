import { Module } from '@nestjs/common';
import { HexabaseService } from './hexabase.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [
    ConfigModule,
    HttpModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        baseURL: configService.get<string>('HXB_BASE_URL'),
        timeout: 10000
      }),
      inject: [ConfigService]
    })
  ],
  providers: [HexabaseService],
  exports: [HexabaseService]
})
export class HexabaseModule {}
