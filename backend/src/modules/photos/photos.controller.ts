import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  BadRequestException,
  UploadedFile,
  HttpCode,
  HttpStatus,
  ForbiddenException,
  UseGuards,
} from '@nestjs/common';
import { PhotosService } from './photos.service';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { type UserJwtType } from '../auth/user.types.ts/user.types';
import { CreatePhotoDto } from './dto/create-photo.dto';
import { UpdatePhotoDescriptionDto } from './dto/update-photo-description.dto';
import { JwtAuthGuard } from '../auth/guards/jwtAuthGuard';

@UseGuards(JwtAuthGuard)
@Controller('photos')
export class PhotosController {
  constructor(
    private readonly photosService: PhotosService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  @Get('user/:userId')
  getPhotosByUserId(
    @Param('userId') userId: string,
    @CurrentUser() currentUser: UserJwtType,
  ) {
    const targetUserId = userId ?? currentUser.id;
    return this.photosService.getUserPhotos(targetUserId);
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
    await this.photosService.uploadAvatar(user.id, avatarUrl.url);

    return { avatar: avatarUrl.url };
  }

  @Patch('add_photo')
  @UseInterceptors(
    FileInterceptor('photo', {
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
  async addPhoto(
    @CurrentUser() user: UserJwtType,
    @UploadedFile() file: Express.Multer.File,
    @Body('description') description?: string,
  ) {
    if (!file) {
      console.error('No file received!');
      throw new BadRequestException('No file uploaded');
    }

    if (!user.id) {
      throw new BadRequestException('User not found');
    }

    if (description && description.trim().length > 500) {
      throw new BadRequestException('Описание не должно превышать 500 символов');
    }

    const avatarUrl = await this.cloudinaryService.uploadProfilePhoto(
      file,
      user.id,
    );

    await this.photosService.addPhoto(user.id, avatarUrl.url, description);

    return { avatar: avatarUrl.url };
  }

  @Patch('description/:photoId')
  @HttpCode(HttpStatus.OK)
  async updateDescription(
    @Param('photoId') photoId: string,
    @CurrentUser() user: UserJwtType,
    @Body() dto: UpdatePhotoDescriptionDto,
  ) {
    return this.photosService.updateDescription(photoId, user.id, dto);
  }

  @Delete('photo/:photoId')
  async delete(@Param('photoId') photoId: string) {
    console.log(photoId);
    return await this.photosService.deletePhoto(photoId);
  }

  @Post('like/:photoId')
  @HttpCode(HttpStatus.OK)
  async likePhoto(
    @Param('photoId') photoId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.photosService.likePhoto(photoId, user.id);
  }

  @Post('comment/:photoId')
  @HttpCode(HttpStatus.CREATED)
  async createComment(
    @CurrentUser() user: UserJwtType,
    @Param('photoId') photoId: string,
    @Body('content') content: string,
  ) {
    if (!content || content.trim().length === 0) {
      throw new ForbiddenException('Текст комментария не может быть пустым');
    }
    return this.photosService.addComment(photoId, user.id, content);
  }

  @Patch('comment/:commentId')
  @HttpCode(HttpStatus.CREATED)
  async updateComment(
    @Param('commentId') commentId: string,
    @Body('content') content: string,
  ) {
    if (!content || content.trim().length === 0) {
      throw new ForbiddenException('Текст комментария не может быть пустым');
    }
    return this.photosService.updateComment(commentId, content);
  }

  @Delete('comment/:commentId')
  @HttpCode(HttpStatus.CREATED)
  async deleteComment(@Param('commentId') commentId: string) {
    return this.photosService.deleteComment(commentId);
  }
}
