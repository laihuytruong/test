import { Body, Controller, HttpCode, Post, Req, Res, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { AuthToken } from 'src/decorator/auth-token.decorator';
import { AuthGuard } from 'src/guard/auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(200)
  async login(@Body() dto: LoginDto) {
    const token = await this.authService.login(dto.userCode, dto.password);

    return { message: 'Login successfully', success: true, token };
  }

  @UseGuards(AuthGuard)
  @Post('logout')
  @HttpCode(200)
  async logout(@AuthToken() token: string) {
    await this.authService.logout(token);

    return { message: 'Logout successfully', success: true };
  }
}