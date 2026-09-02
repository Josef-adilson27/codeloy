import { Module } from '@nestjs/common';
import { PhotosService } from './photos.service';
import { PhotosController } from './photos.controller';
import { CloudinaryService } from '../cloudinary/cloudinary.service';

@Module({
  controllers: [PhotosController],
  providers: [PhotosService,CloudinaryService],
})
export class PhotosModule {}
