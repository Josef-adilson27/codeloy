// auth/guards/jwt-auth.guard.ts
import { Injectable, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  canActivate(context: ExecutionContext) {
    // Добавляем логирование для отладки
    const request = context.switchToHttp().getRequest();
    console.log('🔐 JwtAuthGuard: Checking request to', request.url);
    console.log('🍪 Cookies:', request.cookies);
    
    return super.canActivate(context);
  }

  handleRequest(err: any, user: any, info: any) {
    // Если есть ошибка или пользователь не найден
    if (err || !user) {
      throw err || new UnauthorizedException('Не авторизован. Пожалуйста, войдите в систему.');
    }

    return user;
  }
}