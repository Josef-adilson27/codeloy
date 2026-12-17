import { UsersService } from './user.service';
import {
  Controller,
  Get,
  Put,
  Patch,
  Body,
  Param,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
  Req,
  ForbiddenException,
  Post,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
  NotFoundException,
  Delete,
  Res,
} from '@nestjs/common';
import { UserExperience, type User, type UserRole } from '@prisma/client';
import { UserFiltersDto } from './dto/user-filters.dto';

import { CreateRatingDto } from './dto/developer-rating-dto';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { UserUpdateDto } from './dto/update-profile.dto';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { JwtAuthGuard } from '../auth/guards/jwtAuthGuard';
import { type UserJwtType } from '../auth/user.types.ts/user.types';
import { type Response } from 'express';
import { UpdateExperienceDto } from './dto/update-experience.dto';
import { CreateExperienceDto } from './dto/create-experience.dto';

@UseGuards(JwtAuthGuard)
@Controller('users')
export class UserController {
  constructor(
    private readonly userService: UsersService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  @Patch('update_user')
  @HttpCode(HttpStatus.OK)
  async updateProfile(
    @CurrentUser() user: UserJwtType,
    @Body() data: UserUpdateDto,
  ) {
    return this.userService.updateProfile(user.id, data);
  }

  @Post('get_users_by_filters')
  @HttpCode(HttpStatus.OK)
  async getFilteredUsers(
    @Body()
    filters: UserFiltersDto,
    @CurrentUser() currentUser?: UserJwtType,
  ) {
    return this.userService.getFilteredUsers(filters, currentUser?.id);
  }

  @Get('get_user_by_id/:user')
  @HttpCode(HttpStatus.OK)
  async getUserById(
    @Param('user') user: string,
    @CurrentUser() currentUser: UserJwtType,
  ) {
    return this.userService.findById(user, currentUser?.id === user);
  }

  @Patch('upload_avatar')
  @UseInterceptors(
    FileInterceptor('avatar', {
      storage: memoryStorage(),
      limits: { fileSize: 5 * 1024 * 1024 },
      fileFilter: (req, file, cb) => {
        if (!file.mimetype.startsWith('image/')) {
          return cb(new BadRequestException('Only images are allowed'), false);
        }
        cb(null, true);
      },
    }),
  )
  async uploadAvatar(
    @CurrentUser() user: UserJwtType,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) {
      console.error('No file received!');
      throw new BadRequestException('No file uploaded');
    }

    if (!user.id) {
      throw new BadRequestException('User not found');
    }

    const avatarUrl = await this.cloudinaryService.uploadAvatar(file, user.id);

    // Обновление в БД
    await this.userService.uploadAvatar(user.id, avatarUrl.url);

    return { avatar: avatarUrl.url };
  }

  @Get('get_user_notifications')
  async getNotifications(@CurrentUser() user: UserJwtType) {
    return await this.userService.getNotifications(user.id);
  }

  @Delete('delete_user')
  async deleteAccount(
    @CurrentUser() user: UserJwtType,
    @Body() data: { username: string },
    @Res({ passthrough: true }) response: Response,
  ) {
    // Проверяем, что введенное имя совпадает с именем пользователя
    if (data.username !== user.name) {
      throw new ForbiddenException('Имя пользователя не совпадает');
    }

    // Удаляем аккаунт
    await this.userService.deleteAccount(user.id);

    // Очищаем cookies
    response.clearCookie('accessToken');
    response.clearCookie('refreshToken');

    return {
      success: true,
      message: 'Аккаунт успешно удален',
    };
  }
  @Get('get_by_name')
  async findUserByName(
    @Query('username') username: string,
    @Query('role') role?: UserRole,
  ) {
    return this.userService.findByName(username, role);
  }

  @Post('experience')
  @HttpCode(HttpStatus.CREATED)
  async createExperience(
    @CurrentUser() user: UserJwtType,
    @Body() dto: CreateExperienceDto,
  ) {
    return this.userService.createExperience(user.id, dto);
  }

  @Patch('experience/:id')
  @HttpCode(HttpStatus.OK)
  async updateExperience(
    @CurrentUser() user: UserJwtType,
    @Param('id') id: string,
    @Body() dto: UpdateExperienceDto,
  ) {
    return await this.userService.updateExperience(id, user.id, dto);
  }

  @Delete('experience/:id')
  @HttpCode(HttpStatus.OK)
  async deleteExperience(
    @CurrentUser() user: UserJwtType,
    @Param('id') id: string,
  ) {
    return this.userService.deleteExperience(id, user.id);
  }
  @Get('experience')
  async getExperience(
    @CurrentUser() user: UserJwtType,
  ): Promise<UserExperience[]> {
    return await this.userService.getExperience(user.id);
  }

  @Get('experience/detail/:id')
  async getExperienceById(@Param('id') id: string) {
    return await this.userService.getExperienceById(id);
  }

  @Get('experience/:userId')
  async getExperienceByUserId(
    @Param('userId') userId: string,
  ): Promise<UserExperience[]> {
    return await this.userService.getExperience(userId);
  }
}
