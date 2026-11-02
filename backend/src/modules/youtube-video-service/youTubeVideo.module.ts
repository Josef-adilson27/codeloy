import { Module } from '@nestjs/common';

import { YouTubeVideoServiceController } from './youTubeVideo.controller';
import { YoutubeService } from './youTubeVideo-service';

@Module({
  controllers: [YouTubeVideoServiceController],
  providers: [YoutubeService],
})
export class YouTubeVideoServiceModule {}
