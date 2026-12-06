"use client";

import { PhotoComment } from "@/api/photos/types";
import { FiMessageCircle } from "react-icons/fi";
import { SharedPhotoCommentItem } from "./SharedPhotoCommentItem";

interface PhotoCommentsProps {
  comments: PhotoComment[];
  onHandleCommentDelete: (commentId: string) => Promise<void>;
  onHandleCommentUpdate: (commentId: string, content: string) => Promise<void>;
}

export function SharedPhotoCommentsList({
  comments,
  onHandleCommentDelete,
  onHandleCommentUpdate,
}: PhotoCommentsProps) {
  if (comments.length === 0) {
    return (
      <div className="flex-1 px-5 sm:px-6 py-8 flex flex-col items-center justify-center text-center gap-2 min-h-[140px]">
        <FiMessageCircle className="w-5 h-5 text-gray-600" />
        <p className="text-sm text-gray-400">Комментариев пока нет</p>
        <p className="text-xs text-gray-500">
          Оставьте первый комментарий ниже
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto custom-scroll px-5 sm:px-6 py-4 space-y-4 min-h-0">
      {comments.map((comment) => (
        <SharedPhotoCommentItem
          key={comment.id}
          comment={comment}
          onHandleCommentDelete={onHandleCommentDelete}
          onHandleCommentUpdate={onHandleCommentUpdate}
        />
      ))}
    </div>
  );
}