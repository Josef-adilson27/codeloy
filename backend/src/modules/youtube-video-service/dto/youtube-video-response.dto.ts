// videos/dto/video-response.dto.ts

import { UserVideoType } from '@prisma/client';

export class VideoResponseDto {
  id: string;
  youtubeId: string;
  userId:string;
  title: string;
  description: string | null;
  thumbnail: string | null;
  duration: number;
  videoType: UserVideoType;
  viewsCount: number;
  likesCount: number;
  commentsCount: number;
  tags: string[];
  isVisible: boolean;

  createdAt: Date;
  updatedAt?: Date;
  constructor(partial: Partial<VideoResponseDto>) {
    Object.assign(this, partial);
  }
}
