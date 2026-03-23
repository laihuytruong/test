import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(ctx: ExecutionContext): boolean {
    const req = ctx.switchToHttp().getRequest();

    const rawHeader: string | undefined =
      req.headers['authorization'] || req.headers['Authorization'];

    if (!rawHeader) {
      throw new UnauthorizedException('Missing Authorization header');
    }
    
    const token = rawHeader.startsWith('Bearer ')
      ? rawHeader.slice('Bearer '.length).trim()
      : rawHeader.trim();

    if (!token) {
      throw new UnauthorizedException('Invalid Authorization header format');
    }

    req.hxbToken = token; 
    return true;
  }
}