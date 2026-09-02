
import { PhotoComment } from "@/api/photosApi/dto/photo-response.dto";
import { useCurrentProfileUser } from "@/contexts/CurrentUserContext";
import { formatDate } from "@/helpers/helpers";

import Image from "next/image";
import { useState } from "react";
import {
  FiCheck,
  FiEdit2,
  FiMoreVertical,
  FiTrash2,
  FiX,
} from "react-icons/fi";

interface PhotoCommentItemProps {
  comment: PhotoComment;
  isEditing?: boolean;
  isDeleting?: boolean;
  onHandleCommentDelete: (commentId: string) => Promise<void>;
  onHandleCommentUpdate: (photoId: string, content: string) => Promise<void>;
}

export function PhotoCommentItem({
  comment,
  isEditing = false,
  isDeleting = false,
  onHandleCommentDelete,
  onHandleCommentUpdate,
}: PhotoCommentItemProps) {
  const { user } = useCurrentProfileUser();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editContent, setEditContent] = useState(comment.content);


  const isOwnComment = comment.user.id === user.id;

  const handleCommentDelete = () => {
    onHandleCommentDelete(comment.id);
    setIsMenuOpen(false);
  };

  const handleCommentUpdate = () => {
    onHandleCommentUpdate(comment.id, editContent.trim());
    setIsEditMode(false);
  };

  const handleEdit = () => {
    setIsEditMode(true);
    setEditContent(comment.content);
    setIsMenuOpen(false);
  };

  const handleCancelEdit = () => {
    setIsEditMode(false);
    setEditContent(comment.content);
  };

  if (isEditMode) {
    return (
      <div className="flex gap-3">
        <div className="w-8 h-8 rounded-full bg-white/10 shrink-0 overflow-hidden ring-1 ring-white/10">
          {comment.user.avatar && (
            <Image
              src={comment.user.avatar}
              alt={comment.user.name}
              width={32}
              height={32}
              className="object-cover w-full h-full"
            />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-white">
              {comment.user.name}
            </span>
            <span className="text-[11px] text-white/35">редактирует...</span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <input
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              className="flex-1 bg-white/[0.06] border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white/90 focus:outline-none focus:ring-2 focus:ring-amber-400/25 focus:border-amber-400/40 transition"
              autoFocus
            />
            <button
              onClick={handleCommentUpdate}
              disabled={!editContent.trim() || isEditing}
              className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition disabled:opacity-50"
              title="Сохранить"
            >
              <FiCheck className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleCancelEdit}
              className="p-1.5 rounded-lg bg-white/5 text-white/40 hover:bg-white/10 hover:text-white/70 transition"
              title="Отменить"
            >
              <FiX className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Обычный режим
  return (
    <div className="flex gap-3 group relative ">
      {/* Аватар */}
      <div className="w-8 h-8 rounded-full bg-white/10 shrink-0 overflow-hidden ring-1 ring-white/10">
        {comment.user.avatar && (
          <Image
            src={comment.user.avatar}
            alt={comment.user.name}
            width={32}
            height={32}
            className="object-cover w-full h-full"
            unoptimized
          />
        )}
      </div>

      {/* Контент */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-white">
            {comment.user.name}
          </span>
          <span className="text-[11px] text-white/35 font-mono">
            {formatDate(comment.createdAt)}
          </span>
        </div>
        <p className="text-sm text-white/80 leading-relaxed">
          {comment.content}
        </p>
      </div>

      {/* Меню действий (только для своих комментариев) */}
      {isOwnComment && (
        <div className="relative shrink-0">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-1 rounded-md text-white  hover:bg-white/[0.1] transition opacity-0 group-hover:opacity-100 focus:opacity-100"
            aria-label="Действия"
          >
            <FiMoreVertical className="w-4 h-4" />
          </button>

          {isMenuOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setIsMenuOpen(false)}
              />
              <div className="absolute right-0 top-0 z-20 min-w-[140px] bg-[#1a1a1e] border border-white/10 rounded-lg shadow-xl overflow-hidden py-1">
                <button
                  onClick={handleEdit}
                  className="flex items-center gap-2 w-full px-3 py-2 text-sm text-white/80 hover:bg-white/[0.06] transition"
                >
                  <FiEdit2 className="w-3.5 h-3.5" />
                  Редактировать
                </button>
                <button
                  onClick={handleCommentDelete}
                  disabled={isDeleting}
                  className="flex items-center gap-2 w-full px-3 py-2 text-sm text-rose-400 hover:bg-white/[0.06] transition disabled:opacity-50"
                >
                  <FiTrash2 className="w-3.5 h-3.5" />
                  {isDeleting ? "Удаление..." : "Удалить"}
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
