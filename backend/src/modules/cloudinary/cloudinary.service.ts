// services/cloudinary.service.ts
import { Injectable } from '@nestjs/common';
import { Readable } from 'stream';
import { cloudinary } from '../../../configs/cloudinary.config';

@Injectable()
export class CloudinaryService {
  constructor() {}

  async uploadAvatar(
    file: Express.Multer.File,
    userId: string,
  ): Promise<{ url: string; publicId: string }> {
    try {
      // Загружаем файл в Cloudinary
      const result = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            folder: `avatars/${userId}`,
            transformation: [
              { width: 300, height: 300, crop: 'fill' },
              { quality: 'auto' },
              { fetch_format: 'auto' },
            ],
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          },
        );

        // Конвертируем буфер в поток
        const readableStream = new Readable();
        readableStream.push(file.buffer);
        readableStream.push(null);
        readableStream.pipe(uploadStream);
      });

      return {
        url: (result as any).secure_url,
        publicId: (result as any).public_id,
      };
    } catch (error) {
      console.error('Cloudinary upload error:', error);
      throw new Error('Failed to upload avatar to Cloudinary');
    }
  }

  async uploadPhoto(
    file: Express.Multer.File,
    userId: string,
  ): Promise<{ url: string; publicId: string }> {
    try {
      const result = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            folder: `photos/${userId}`,
            // ✅ НЕ ОБРЕЗАЕМ, СОХРАНЯЕМ ПРОПОРЦИИ
            transformation: [
              { 
                width: 1600,           // 👈 БОЛЬШОЙ РАЗМЕР
                height: 1600,
                crop: 'limit',         // 👈 НЕ ОБРЕЗАЕТ
              },
              { 
                quality: 'auto:best',  // 👈 ЛУЧШЕЕ КАЧЕСТВО
              },
            ],
        
            responsive_breakpoints: {
              create_derived: true,
              breakpoints: [400, 800, 1200, 1600],
            },
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          },
        );

        const readableStream = new Readable();
        readableStream.push(file.buffer);
        readableStream.push(null);
        readableStream.pipe(uploadStream);
      });

      return {
        url: (result as any).secure_url,
        publicId: (result as any).public_id,
      };
    } catch (error) {
      console.error('Cloudinary upload error:', error);
      throw new Error('Failed to upload photo to Cloudinary');
    }
  }
  // async deleteImage(publicId: string): Promise<void> {
  //   try {
  //     await cloudinary.uploader.destroy(publicId);
  //   } catch (error) {
  //     console.error('Cloudinary delete error:', error);
  //     throw new Error('Failed to delete image from Cloudinary');
  //   }
  // }
}
