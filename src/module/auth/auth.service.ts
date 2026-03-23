import { Injectable } from '@nestjs/common';
import { HexabaseService } from '../hexabase/hexabase.service';

@Injectable()
export class AuthService {
  constructor(private readonly hexabaseService: HexabaseService) {}

  login(userCode: string, password: string) {
    return this.hexabaseService.login(userCode, password);
  }

  logout(token: string) {
    return this.hexabaseService.logout(token);
  }
}
