export type CreatePhotoDto = {
  url: string;
  thumbnailUrl?: string;
  caption?: string;
};

export interface PhotoResponse {
  id: string;
  url: string;
  discription: string | null;
  userId: string;
  createdAt: string;
  updatedAt: string;
  likes: PhotoLike[];
  comments: PhotoComment[]
}

export interface PhotoComment {
  id: string;
  content: string;
  createdAt?: string;
  updatedAt?:string
  user: {
    id: string;
    name: string;
    avatar: string;
  };
}

export type PhotoLike = {
  id: string;
  photoId: string;
  createdAt: string;
  user: {
    id: string;
    name: string;
    avatar: string;
  };
};
