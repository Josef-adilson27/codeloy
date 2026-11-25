// strategies/jwt.strategy.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Request } from 'express';
import { UsersService } from '../../user/user.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private userService: UsersService,
    private configService: ConfigService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        (request: Request) => {
          return request?.cookies?.accessToken || null;
        },
        (request: Request) => {
          const authHeader = request?.headers?.authorization;
          if (authHeader && authHeader.startsWith('Bearer ')) {
            return authHeader.substring(7);
          }
          return null;
        },
        (request: Request) => {
          const queryToken = request?.query?.token;
          if (typeof queryToken === 'string' && queryToken.length > 0) {
            return queryToken;
          }
          return null;
        },
      ]),
      ignoreExpiration: false,
      secretOrKey:
        configService.get<string>('jwt.secret') ||
        process.env.JWT_SECRET ||
        'dev-secret-not-for-production-32-chars',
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

    if (user.deletedAt) {
      throw new UnauthorizedException('Ваш аккаунт заблокирован администратором');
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
