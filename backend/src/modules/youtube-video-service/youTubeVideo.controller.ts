import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';

import { CreateUserVideoDto } from './dto/create-you-tube-video-service.dto';
import { YoutubeService } from './youTubeVideo-service';
import { UpdateUserVideoDto } from './dto/update-you-tube-video-service.dto';
import { JwtAuthGuard } from '../auth/guards/jwtAuthGuard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { type UserJwtType } from '../auth/user.types.ts/user.types';
import { VideoResponseDto } from './dto/youtube-video-response.dto';

@UseGuards(JwtAuthGuard)
@Controller('youTubeVideo')
export class YouTubeVideoServiceController {
  constructor(private readonly youTubeService: YoutubeService) {}
  @Get(':userId')
  async getUserVideos(
    @Param('userId') userId: string,
    @CurrentUser() currentUser: UserJwtType,
  ): Promise<VideoResponseDto[]> {
     const targetUserId = userId ?? currentUser.id;
    return  await this.youTubeService.getUserVideos(targetUserId);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async addUserVideo(
    @CurrentUser() user: UserJwtType,
    @Body() dto: CreateUserVideoDto,
  ) {
    return await this.youTubeService.addVideo(user.id, dto);
  }
  
  @Patch(':videoId')
  updateUserVideo(
    @Param('videoId') videoId: string,
    @CurrentUser() user: UserJwtType,
    @Body() dto: UpdateUserVideoDto,
  ) {
    return this.youTubeService.updateVideo(user.id, videoId, dto);
  }

  @Delete(':videoId')
  @HttpCode(HttpStatus.OK)
  deleteUserVideo(
    @Param('videoId') videoId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.youTubeService.deleteVideo(user.id, user.role, videoId);
  }
}
