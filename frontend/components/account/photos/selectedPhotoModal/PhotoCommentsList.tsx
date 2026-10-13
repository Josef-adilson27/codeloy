
import { FiMessageCircle } from "react-icons/fi";
import { PhotoCommentItem } from "./PhotoCommentItem";
import { PhotoComment } from "@/api/photosApi/dto/photo-response.dto";

interface PhotoCommentsProps {
  comments: PhotoComment[];
  onHandleCommentDelete: (commentId: string) => Promise<void>;
  onHandleCommentUpdate: (photoId: string, content: string) => Promise<void>;
}

export function PhotoComments({
  comments,
  onHandleCommentDelete,
  onHandleCommentUpdate,
}: PhotoCommentsProps) {
  if (comments.length === 0) {
    return (
      <div className="flex-1 px-5 md:px-6 py-4 space-y-4 min-h-0">
        <div className="flex flex-col items-center justify-center gap-2 mt-10 text-center">
          <FiMessageCircle className="w-5 h-5 text-white/20" />
          <p className="text-sm text-white/35 italic font-serif">
            Комментариев пока нет
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1    overflow-y-scroll custom-scroll  px-5 md:px-6 py-4 space-y-4 ">
      {comments.map((comment) => (
        <PhotoCommentItem
          onHandleCommentDelete={onHandleCommentDelete}
          onHandleCommentUpdate={onHandleCommentUpdate}
          key={comment.id}
          comment={comment}
        />
      ))}
    </div>
  );
}
