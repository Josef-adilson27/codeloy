import {
  Controller,
  Post,
  Get,
  Body,
  Req,
  Res,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Throttle } from '@nestjs/throttler';
import { type Request, type Response, CookieOptions } from 'express';
import { AuthService } from './auth.service';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { CurrentUser } from './decorators/current-user.decorator';
import { RegisterDto } from './dto/register-auth.dto';
import { JwtAuthGuard } from './guards/jwtAuthGuard';
import { type UserJwtType } from './user.types.ts/user.types';
import { LoginDto } from './dto/login-auth.dto';
import { getDetailedDeviceInfo } from './utils/device.utils';
import { User } from '@prisma/client';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService,
  ) {}

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  async register(
    @Body() registerDto: RegisterDto,
    @Req() req: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    const user = await this.authService.createUser(registerDto);

    await this.issueTokens(response, user, req);

    return {
      message: 'Регистрация успешна!',
      user,
    };
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  async getCurrentUser(@CurrentUser() user: UserJwtType) {
    return await this.authService.getCurrentUser(user.id);
  }

  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(
    @Req() req: Request,
    @Body() loginDto: LoginDto,
    @Res({ passthrough: true }) response: Response,
  ):Promise<Omit<User,"passwordHash">>{
    const user = await this.authService.validateUser(
      loginDto.email,
      loginDto.password,
    );

    if (!user) {
      throw new UnauthorizedException('Неверный email или пароль');
    }

    await this.issueTokens(response, user, req);


     return  user
  }

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  async logout(
    @Req() req: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    const refreshToken = req.cookies['refreshToken'];

    if (refreshToken) {
      await this.authService.logout(refreshToken);
    }

    this.clearAuthCookies(response);

    return {
      success: true,
      message: 'Успешный выход',
    };
  }

  @Post('logout-all')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  async logoutAll(
    @CurrentUser() user: UserJwtType,
    @Res({ passthrough: true }) response: Response,
  ) {
    await this.authService.logoutAll(user.id);

    this.clearAuthCookies(response);

    return {
      success: true,
      message: 'Выход со всех устройств',
    };
  }

  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  async refresh(
    @Req() req: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    const refreshToken = req.cookies['refreshToken'];
    if (!refreshToken) {
      throw new UnauthorizedException(
        'Не авторизован. Пожалуйста, войдите в систему.',
      );
    }
    const { accessToken } =
      await this.authService.refreshAccessToken(refreshToken);

    this.setAuthCookies(response, accessToken, refreshToken);

    return { success: true };
  }

  @Throttle({ default: { limit: 3, ttl: 60000 } })
  @Post('forgot_password')
  @HttpCode(HttpStatus.OK)
  async forgotPassword(@Body() dto: ForgotPasswordDto) {
    return this.authService.forgotPassword(dto);
  }

  @Throttle({ default: { limit: 3, ttl: 60000 } })
  @Post('reset_password')
  @HttpCode(HttpStatus.OK)
  async resetPassword(@Body() dto: ResetPasswordDto) {
    return this.authService.resetPassword(dto);
  }

  @Get('validate_reset_token')
  @HttpCode(HttpStatus.OK)
  async validateResetToken(@Query('token') token: string) {
    return this.authService.validateResetToken(token);
  }

  // --- private helpers ---

  /**
   * Создаёт access/refresh токены и ставит обе cookie.
   * Раньше этот блок из 4-5 строк был продублирован в register/login/refresh.
   */

  private async issueTokens(
    response: Response,
    user: UserJwtType,
    req: Request,
  ) {
    const deviceInfo = getDetailedDeviceInfo(req);

    const [accessToken, refreshToken] = await Promise.all([
      this.authService.createAccessToken(user),
      this.authService.createRefreshToken(user.id, deviceInfo),
    ]);

    this.setAuthCookies(response, accessToken, refreshToken);
  }

  private setAuthCookies(
    response: Response,
    accessToken: string,
    refreshToken: string,
  ) {
    const maxAge = Number(this.configService.get('jwt.cookieMaxAge'));

    const cookieOptions: CookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge,
    };

    response.cookie('accessToken', accessToken, cookieOptions);
    response.cookie('refreshToken', refreshToken, cookieOptions);
  }

  private clearAuthCookies(response: Response) {
    response.clearCookie('accessToken', { path: '/' });
    response.clearCookie('refreshToken', { path: '/' });
  }
}
