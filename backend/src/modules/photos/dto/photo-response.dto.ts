export class PhotoUserDto {
  id: string;
  name: string;
  avatar: string;
}

export class PhotoLikeDto {
  id: string;
  photoId: string;
  createdAt: Date;
  user: PhotoUserDto;
}

export class PhotoCommentDto {
  id: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  user: PhotoUserDto;
}

// ============================================
// ОСНОВНОЙ RESPONSE DTO
// ============================================

export class PhotoResponseDto {
  id: string;
  url: string;
  discription: string | null;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
  likes: PhotoLikeDto[];
  comments: PhotoCommentDto[];
}