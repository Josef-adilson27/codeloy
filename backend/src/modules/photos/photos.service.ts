import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { PhotoResponseDto } from './dto/photo-response.dto';
import { CreatePhotoDto } from './dto/create-photo.dto';
import { Photo, PhotoComment } from '@prisma/client';

@Injectable()
export class PhotosService {
  constructor(private prisma: PrismaService) {}

  async uploadAvatar(userId: string, avatarUrl: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    return this.prisma.user.update({
      where: { id: userId },
      data: { avatar: avatarUrl },
    });
  }


  async addPhoto(userId: string, photoUrl: string, description?: string): Promise<any> {
    await this.prisma.photo.create({
      data: {
        url: photoUrl,
        userId,
        discription: description?.trim() || null,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
        _count: {
          select: {
            likes: true,
            comments: true,
          },
        },
      },
    });
  }
  async getUserPhotos(userId: string): Promise<PhotoResponseDto[]> {
    return await this.prisma.photo.findMany({
      where: { userId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },
        likes: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                avatar: true,
              },
            },
          },
        },
        comments: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                avatar: true,
              },
            },
          },
          orderBy: { createdAt: 'asc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

async likePhoto(
  photoId: string,
  userId: string,
): Promise<PhotoResponseDto> {
  // 1. Проверяем, что фото существует
  const photo = await this.prisma.photo.findUnique({
    where: { id: photoId },
  });

  if (!photo) {
    throw new NotFoundException('Фото не найдено');
  }

  // 2. Проверяем, есть ли уже лайк
  const existingLike = await this.prisma.photoLike.findUnique({
    where: {
      photoId_userId: {
        photoId,
        userId,
      },
    },
  });

  // 3. Toggle: если есть — удаляем, если нет — создаем
  if (existingLike) {
    await this.prisma.photoLike.delete({
      where: {
        photoId_userId: {
          photoId,
          userId,
        },
      },
    });
  } else {
    await this.prisma.photoLike.create({
      data: {
        photoId,
        userId,
      },
    });
  }


  const updatedPhoto = await this.prisma.photo.findUnique({
    where: { id: photoId },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          avatar: true,
        },
      },
      likes: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
              avatar: true,
            },
          },
        },
      },
      comments: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
              avatar: true,
            },
          },
        },
        orderBy: { createdAt: 'asc' },
      },
    },
  });

  return updatedPhoto as PhotoResponseDto;
}

  async deletePhoto(photoId: string): Promise<any> {

    await this.prisma.photo.delete({
      where: { id: photoId },
    });

    return { success: true };
  }

  async addComment(
    photoId: string,
    userId: string,
    content: string,
  ): Promise<PhotoResponseDto> {
    return this.prisma.$transaction(async (tx) => {
      // 1. Проверяем фото
      const photo = await tx.photo.findUnique({
        where: { id: photoId },
      });

      if (!photo) {
        throw new NotFoundException('Фото не найдено');
      }

      // 2. Создаем комментарий
      await tx.photoComment.create({
        data: {
          photoId,
          userId,
          content: content.trim(),
        },
      });

      // 3. ✅ Возвращаем полное обновленное фото
      const updatedPhoto = await tx.photo.findUnique({
        where: { id: photoId },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              avatar: true,
            },
          },
          likes: {
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  avatar: true,
                },
              },
            },
          },
          comments: {
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  avatar: true,
                },
              },
            },
            orderBy: { createdAt: 'asc' },
          },
        },
      });
      return updatedPhoto as PhotoResponseDto;
    });
  }

 async updateComment(
  commentId: string,
  content: string,
): Promise<PhotoResponseDto> {
  // 1. Находим комментарий
  const comment = await this.prisma.photoComment.findUnique({
    where: { id: commentId },
  });

  if (!comment) {
    throw new NotFoundException('Комментарий не найден');
  }


  // 3. Обновляем комментарий
 await this.prisma.photoComment.update({
    where: { id: commentId },
    data: {
      content: content.trim(),
      updatedAt: new Date(),
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          avatar: true,
        },
      },
    },
  });

  // 4. Возвращаем обновленное фото с актуальными комментариями
  const updatedPhoto = await this.prisma.photo.findUnique({
    where: { id: comment.photoId },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          avatar: true,
        },
      },
      likes: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
              avatar: true,
            },
          },
        },
      },
      comments: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
              avatar: true,
            },
          },
        },
        orderBy: { createdAt: 'asc' },
      },
    },
  });

  return updatedPhoto as PhotoResponseDto;
}

  async deleteComment(commentId: string): Promise<PhotoResponseDto> {
    const comment = await this.prisma.photoComment.findUnique({
      where: { id: commentId },
    });

    if (!comment) {
      throw new NotFoundException('Комментарий не найден');
    }

    await this.prisma.photoComment.delete({
      where: { id: commentId },
    });

    const updatedPhoto = await this.prisma.photo.findUnique({
      where: { id: comment.photoId },
      include: {
        comments: { include: { user: true } },
        likes: { include: { user: true } },
      },
    });

    if (!updatedPhoto) {
      throw new NotFoundException('Фото не найдено');
    }

    return updatedPhoto;
  }

  async updateDescription(
    photoId: string,
    userId: string,
    dto: { description: string },
  ): Promise<PhotoResponseDto> {
    // 1. Находим фото
    const photo = await this.prisma.photo.findUnique({
      where: { id: photoId },
      select: {
        id: true,
        userId: true,
        discription: true,
        url: true,
      },
    });

    if (!photo) {
      throw new NotFoundException('Фото не найдено');
    }

    // 2. Проверяем права (только владелец может менять описание)
    if (photo.userId !== userId) {
      throw new ForbiddenException('Вы не можете редактировать это фото');
    }

    // 3. Обновляем описание
    return await this.prisma.photo.update({
      where: { id: photoId },
      data: {
        discription: dto.description.trim(),
      },
      select: {
        id: true,
        url: true,
        discription: true,
        createdAt: true,
        updatedAt: true,
        userId: true,
        likes: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                avatar: true,
              },
            },
          },
        },
        comments: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                avatar: true,
              },
            },
          },
          orderBy: { createdAt: 'asc' },
        },
      },
    });
  }
  
}
