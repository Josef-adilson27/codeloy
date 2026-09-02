// strategies/jwt.strategy.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Request } from 'express';
import { UsersService } from '../../users/user.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private userService: UsersService) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        (request: Request) => {
          console.log('🍪 JwtStrategy: Getting token from cookies');
          console.log('  Cookies:', request?.cookies);

          const token = request?.cookies?.accessToken;
    

          return token;
        },
        // Если нет в cookies, пробуем из заголовка
        (request: Request) => {
          const authHeader = request?.headers?.authorization;
          if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.substring(7);
            console.log(
              '  Token from Bearer:',
              token ? '✅ Found' : '❌ Not found',
            );
            return token;
          }
          return null;
        },
      ]),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'your-secret-key',
    });
  }

  async validate(payload: any) {
    console.log('  Full payload:', payload);

    const userId = payload.sub;

    if (!userId) {
      console.error('❌ No user ID found in payload!');
      throw new UnauthorizedException('ID пользователя не найден в токене');
    }

    console.log('✅ User ID found:', userId);

    // Ищем пользователя в БД
    const  user  = await this.userService.findById(userId);

    if (!user) {
      console.error('❌ User not found in database:', userId);
      throw new UnauthorizedException('Пользователь не найден');
    }

    console.log('User found:', user.email);

    // Возвращаем пользователя
    return {
      id: payload.sub,
      email: user.email,
      role: user.role,
      name: user.name,
      avatar:user.avatar,
      level:user.level
    };
  }
}
