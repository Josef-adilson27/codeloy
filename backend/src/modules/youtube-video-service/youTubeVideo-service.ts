import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { extractYoutubeId, normalizeTags, parseIsoDuration } from './util';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserVideoDto } from './dto/create-you-tube-video-service.dto';
import { UpdateUserVideoDto } from './dto/update-you-tube-video-service.dto';
import { VideoResponseDto } from './dto/youtube-video-response.dto';
const MAX_VIDEOS_PER_USER = 20;

// Единая форма ответа: userId и служебные поля наружу не уходят
const VIDEO_SELECT = {
  id: true,
  youtubeId: true,
  title: true,
  description: true,
  thumbnail: true,
  duration: true,
  videoType: true,
  viewsCount: true,
  likesCount: true,
  commentsCount: true,
  tags: true,
  isVisible: true,
  createdAt: true,
};

export interface YoutubeVideoInfo {
  title: string;
  description: string;
  thumbnail: string;
  duration: number;
  viewsCount: number;
  likesCount: number;
  commentsCount: number;
}

export type YoutubeLookup =
  | { status: 'ok'; info: Partial<YoutubeVideoInfo> }
  | { status: 'not_found' }
  | { status: 'unavailable' };

const REQUEST_TIMEOUT_MS = 5000;

// Скрытые счётчики лайков и комментариев YouTube просто не присылает
const toInt = (value?: string): number | undefined =>
  value === undefined ? undefined : Number.parseInt(value, 10) || 0;

@Injectable()
export class YoutubeService {
  constructor(private readonly prisma: PrismaService) {}

  private readonly logger = new Logger(YoutubeService.name);

  async getUserVideos(
    userId: string,
    viewerId?: string,
  ): Promise<VideoResponseDto[]> {
    const owner = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true },
    });
    if (!owner) throw new NotFoundException('Пользователь не найден');

    // Скрытые видео видит только сам владелец
    const isOwner = viewerId === userId;

    return this.prisma.userYoutubeVideo.findMany({
      where: { userId, ...(isOwner ? {} : { isVisible: true }) },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        userId:true,
        youtubeId: true,
        title: true,
        description: true,
        thumbnail: true,
        duration: true,
        videoType: true,
        viewsCount: true,
        likesCount: true,
        commentsCount: true,
        tags: true,
        isVisible: true,
        createdAt: true,
      },
    });
  }

  async lookup(youtubeId: string): Promise<YoutubeLookup> {
    const apiKey = process.env.YOUTUBE_API_KEY;

    if (apiKey) {
      const result = await this.lookupViaApi(youtubeId, apiKey);
      if (result.status !== 'unavailable') return result;
      // Квота, неверный ключ или сбой — пробуем oEmbed
    }

    return this.lookupViaOEmbed(youtubeId);
  }

  private async findVideoOrThrow(videoId: string) {
    const video = await this.prisma.userYoutubeVideo.findUnique({
      where: { id: videoId },
      select: { id: true, userId: true },
    });
    if (!video) throw new NotFoundException('Видео не найдено');
    return video;
  }
  private async lookupViaApi(
    id: string,
    apiKey: string,
  ): Promise<YoutubeLookup> {
    try {
      const params = new URLSearchParams({
        part: 'snippet,contentDetails,statistics',
        id,
        key: apiKey,
      });
      const res = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?${params}`,
        { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) },
      );

      if (!res.ok) {
        this.logger.warn(`YouTube Data API ответил ${res.status}`);
        return { status: 'unavailable' };
      }

      const data = await res.json();
      const item = data.items?.[0];
      if (!item) return { status: 'not_found' }; // нет такого видео или оно приватное

      const thumbs = item.snippet?.thumbnails ?? {};

      return {
        status: 'ok',
        info: {
          title: item.snippet?.title,
          description: item.snippet?.description,
          thumbnail: (thumbs.high ?? thumbs.medium ?? thumbs.default)?.url,
          duration: item.contentDetails?.duration
            ? parseIsoDuration(item.contentDetails.duration)
            : undefined,
          viewsCount: toInt(item.statistics?.viewCount),
          likesCount: toInt(item.statistics?.likeCount),
          commentsCount: toInt(item.statistics?.commentCount),
        },
      };
    } catch (error) {
      this.logger.warn(
        `YouTube Data API недоступен: ${(error as Error).message}`,
      );
      return { status: 'unavailable' };
    }
  }
  private async lookupViaOEmbed(id: string): Promise<YoutubeLookup> {
    try {
      const videoUrl = `https://www.youtube.com/watch?v=${id}`;
      const res = await fetch(
        `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(videoUrl)}`,
        { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) },
      );

      if (res.status === 404) return { status: 'not_found' };
      if (!res.ok) return { status: 'unavailable' };

      const data = await res.json();
      return {
        status: 'ok',
        info: { title: data.title, thumbnail: data.thumbnail_url },
      };
    } catch (error) {
      this.logger.warn(
        `YouTube oEmbed недоступен: ${(error as Error).message}`,
      );
      return { status: 'unavailable' };
    }
  }

  async addVideo(userId: string, dto: CreateUserVideoDto) {
    const youtubeId = extractYoutubeId(dto.url);
    if (!youtubeId) {
      throw new BadRequestException('Не удалось распознать ссылку YouTube');
    }

    const count = await this.prisma.userExperience.count({ where: { userId } });
    if (count >= MAX_VIDEOS_PER_USER) {
      throw new BadRequestException(
        `Можно добавить не более ${MAX_VIDEOS_PER_USER} видео`,
      );
    }

    const duplicate = await this.prisma.userYoutubeVideo.findUnique({
      where: { userId_youtubeId: { userId, youtubeId } },
      select: { id: true },
    });

    if (duplicate) throw new ConflictException('Это видео уже добавлено');

    const lookup = await this.lookup(youtubeId);
    if (lookup.status === 'not_found') {
      throw new BadRequestException('Видео не найдено или недоступно');
    }
    // Если YouTube недоступен, не блокируем добавление: название введёт пользователь
    const info = lookup.status === 'ok' ? lookup.info : {};

    // Введённое пользователем название приоритетнее названия с YouTube
    const title = dto.title?.trim() || info.title;
    if (!title) {
      throw new BadRequestException(
        'Не удалось определить название видео, укажите его вручную',
      );
    }

    try {
      return await this.prisma.userYoutubeVideo.create({
        data: {
          userId,
          youtubeId,
          title: title.slice(0, 120),
          description:
            dto.description?.trim() || info.description?.slice(0, 500) || '',
          thumbnail:
            info.thumbnail ??
            `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`,
          duration: info.duration ?? 0,
          videoType: dto.videoType,
          // Метрики берём только у YouTube, с клиента они не принимаются
          viewsCount: info.viewsCount ?? 0,
          likesCount: info.likesCount ?? 0,
          commentsCount: info.commentsCount ?? 0,
          tags: normalizeTags(dto.tags),
        },
        select: VIDEO_SELECT,
      });
    } catch (error) {
      // Два одновременных запроса могли пройти проверку на дубликат оба
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Это видео уже добавлено');
      }
      throw error;
    }
  }

  async updateVideo(userId: string, videoId: string, dto: UpdateUserVideoDto) {
    const video = await this.findVideoOrThrow(videoId);
    if (video.userId !== userId) {
      throw new ForbiddenException('Это не ваше видео');
    }

    const data: Prisma.UserYoutubeVideoUpdateInput = {};

    if (dto.title !== undefined) {
      const title = dto.title.trim();
      if (!title)
        throw new BadRequestException('Название не может быть пустым');
      data.title = title;
    }
    if (dto.description !== undefined)
      data.description = dto.description.trim();
    if (dto.videoType !== undefined) data.videoType = dto.videoType;
    if (dto.tags !== undefined) data.tags = normalizeTags(dto.tags);
    if (dto.isVisible !== undefined) data.isVisible = dto.isVisible;

    return this.prisma.userYoutubeVideo.update({
      where: { id: videoId },
      data,
      select: VIDEO_SELECT,
    });
  }

  async deleteVideo(userId: string, userRole: string, videoId: string) {
    const video = await this.findVideoOrThrow(videoId);

    const isOwner = video.userId === userId;
    const isAdmin = userRole === 'ADMIN';
    if (!isOwner && !isAdmin) {
      throw new ForbiddenException('Нет прав на удаление');
    }

    await this.prisma.userYoutubeVideo.delete({ where: { id: videoId } });
    return { success: true, id: videoId };
  }
}
