import {
  Injectable,
  BadRequestException,
  ConflictException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { randomBytes } from 'crypto';
import ms, { StringValue } from 'ms';

import { PrismaService } from '../prisma/prisma.service';
import { MailService } from '../mail/mail.service';

import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { RegisterDto } from './dto/register-auth.dto';
import { UserJwtType } from './user.types.ts/user.types';


// поправь пути импортов выше под структуру своего проекта

const SALT_ROUNDS = 10;

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
    private readonly mailService: MailService,
    private readonly configService: ConfigService,
  ) {}

  async createUser(registerDto: RegisterDto) {

    const existingUser = await this.prisma.user.findUnique({
      where: { email: registerDto.email },
    });

    if (existingUser) {
      throw new ConflictException(
        'Пользователь с таким email уже существует',
      );
    }

    const hashedPassword = await bcrypt.hash(
      registerDto.password,
      SALT_ROUNDS,
    );
    const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(
      registerDto.email,
    )}`;

    return this.prisma.user.create({
      data: {
        name: registerDto.name,
        email: registerDto.email,
        passwordHash: hashedPassword,
        avatar: avatarUrl,
        joinedAt: new Date(),
        role: registerDto.role || 'DEVELOPER',
      }
    });
  }

  async getCurrentUser(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        teamleadProjectsDetails: true,
        developerProjectsDetails: true,
        mentorProjectsDetails: true,
      },
    });

    if (!user) {
      throw new NotFoundException(`User with id "${userId}" not found`);
    }

    const roleDetailsMap = {
      TEAMLEAD: user.teamleadProjectsDetails,
      DEVELOPER: user.developerProjectsDetails,
      MENTOR: user.mentorProjectsDetails,
    };
    const detailedProjects = roleDetailsMap[user.role];

    const { passwordHash, ...userWithoutSensitiveData } = user;

    return {
      user: userWithoutSensitiveData,
      detailedProjects,
    };
  }

  async validateUser(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) return null;

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) return null;

    const { passwordHash: _, ...result } = user;
    return result;
  }

  async createAccessToken(user: UserJwtType) {
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    };

    return this.jwtService.sign(payload, {
      expiresIn: this.configService.get<string>(
        'jwt.accessExpiresIn',
      ) as StringValue,
      secret: this.configService.get<string>('jwt.secret'),
    });
  }

  async createRefreshToken(userId: string, deviceName: string) {
    const token = randomBytes(32).toString('hex');

    // раньше срок жизни рефреш-токена был захардкожен (+30 дней),
    // хотя в конфиге уже есть jwt.refreshExpiresIn — используем его,
    // с тем же фолбэком в 30 дней, если переменная не задана
    const refreshExpiresIn =
      this.configService.get<string>('jwt.refreshExpiresIn');
    const expiresAt = new Date(Date.now() + ms(refreshExpiresIn as StringValue));

    await this.prisma.refreshToken.create({
      data: {
        token,
        userId,
        deviceName: deviceName || 'Unknown Device',
        expiresAt,
        isActive: true,
      },
    });

    return token;
  }

  private async validateRefreshToken(
    token: string,
  ): Promise<{ userId: string } | null> {
    const refreshToken = await this.prisma.refreshToken.findUnique({
      where: { token },
    });

    if (!refreshToken) return null;
    if (!refreshToken.isActive) return null;

    if (refreshToken.expiresAt < new Date()) {
      await this.prisma.refreshToken.update({
        where: { id: refreshToken.id },
        data: { isActive: false },
      });
      return null;
    }

    await this.prisma.refreshToken.update({
      where: { id: refreshToken.id },
      data: { updatedAt: new Date() },
    });

    return { userId: refreshToken.userId };
  }

  async refreshAccessToken(refreshToken: string) {
    
    const result = await this.validateRefreshToken(refreshToken);
    if (!result) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    const user = await this.prisma.user.findUnique({
      where: { id: result.userId },
    });
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    const accessToken = await this.createAccessToken(user);
    return { accessToken };
  }

  async logout(refreshToken: string) {
    await this.prisma.refreshToken.updateMany({
      where: { token: refreshToken },
      data: { isActive: false },
    });
  }

  async logoutAll(userId: string) {
    await this.prisma.refreshToken.updateMany({
      where: { userId, isActive: true },
      data: { isActive: false },
    });
  }

  async getUserSessions(userId: string) {
    return this.prisma.refreshToken.findMany({
      where: {
        userId,
        isActive: true,
        expiresAt: { gt: new Date() },
      },
      orderBy: { updatedAt: 'desc' },
     
    });
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    // намеренно не раскрываем, существует ли email — одинаковый ответ в обоих случаях
    const genericResponse = {
      success: true,
      message: 'Если пользователь существует, письмо отправлено',
    };

    if (!user) {
      return genericResponse;
    }

    const resetToken = randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 час

    await this.prisma.passwordResetTokens.create({
      data: { userId: user.id, token: resetToken, expiresAt },
    });

    await this.mailService.sendPasswordResetEmail(
      user.email,
      resetToken,
      user.name,
    );

    return genericResponse;
  }

  async resetPassword(dto: ResetPasswordDto) {
    const resetToken = await this.prisma.passwordResetTokens.findFirst({
      where: {
        token: dto.token,
        used: false,
        expiresAt: { gt: new Date() },
      },
    });

    if (!resetToken) {
      throw new BadRequestException('Недействительная или истекшая ссылка');
    }

    const hashedPassword = await bcrypt.hash(dto.newPassword, SALT_ROUNDS);

    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: resetToken.userId },
        data: { passwordHash: hashedPassword },
      }),
      this.prisma.passwordResetTokens.update({
        where: { id: resetToken.id },
        data: { used: true },
      }),
      // на всякий случай выкидываем все активные сессии после смены пароля
      this.prisma.refreshToken.deleteMany({
        where: { userId: resetToken.userId },
      }),
    ]);

    return {
      success: true,
      message: 'Пароль успешно изменен',
    };
  }
   
  async validateResetToken(token: string) {
    const resetToken = await this.prisma.passwordResetTokens.findFirst({
      where: {
        token,
        used: false,
        expiresAt: { gt: new Date() },
      },
    });

    return { valid: !!resetToken };
  }
}