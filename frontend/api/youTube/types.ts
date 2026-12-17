
export type VideoType =
  | 'MOCK_INTERVIEW'
  | 'TASK_SOLVING'
  | 'TUTORIAL'
  | 'PET_PROJECT'
  | 'MENTOR_SESSION'
  | 'TALK'
  | 'OTHER';

export interface YouTubeVideoResponse {
  id: string;
  userId:string;
  youtubeId: string;
  title: string;
  description: string;
  thumbnail: string;
  duration: number; // в секундах, 0 — неизвестна
  videoType: VideoType;
  viewsCount: number;
  likesCount: number;
  commentsCount: number;
  createdAt: string;
  tags: string[];
  isVisible:boolean
}

export type CreateUserVideo= {
  url: string;
  title?: string;
  description?: string;
  videoType: VideoType;
  tags?: string[];
};

export type UpdateUserVideo = {
  title?: string;
  description?: string;
  videoType?: VideoType;
  tags?: string[];
  isVisible?: boolean;
};