"use client";

import { PhotoComment } from "@/api/photos/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { formatDate } from "@/helpers/helpers";
import Image from "next/image";
import { useState } from "react";
import {
  FiCheck,
  FiEdit2,
  FiLoader,
  FiMoreVertical,
  FiTrash2,
  FiX,
} from "react-icons/fi";

interface PhotoCommentItemProps {
  comment: PhotoComment;
  onHandleCommentDelete: (commentId: string) => Promise<void>;
  onHandleCommentUpdate: (commentId: string, content: string) => Promise<void>;
}

const CommentAvatar = ({ src, name }: { src?: string | null; name: string }) => {
  const initial = (name.trim()[0] || "U").toUpperCase();

  return (
    <div className="w-8 h-8 rounded-full bg-white/10 shrink-0 overflow-hidden ring-1 ring-white/10 flex items-center justify-center">
      {src ? (
        <Image
          src={src}
          alt={name}
          width={32}
          height={32}
          unoptimized
          className="object-cover w-full h-full"
        />
      ) : (
        <span className="text-xs font-semibold text-gray-300">{initial}</span>
      )}
    </div>
  );
};

export function SharedPhotoCommentItem({
  comment,
  onHandleCommentDelete,
  onHandleCommentUpdate,
}: PhotoCommentItemProps) {
  const { user } = useAppUserData();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editContent, setEditContent] = useState(comment.content);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const isOwnComment = comment.user.id === user.id;

  const handleCommentDelete = async () => {
    setIsDeleting(true);
    try {
      await onHandleCommentDelete(comment.id);
      setIsMenuOpen(false);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCommentUpdate = async () => {
    const trimmed = editContent.trim();
    if (!trimmed || isUpdating) return;
    setIsUpdating(true);
    try {
      await onHandleCommentUpdate(comment.id, trimmed);
      setIsEditMode(false);
    } finally {
      setIsUpdating(false);
    }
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

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      handleCancelEdit();
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      handleCommentUpdate();
    }
  };

  if (isEditMode) {
    return (
      <div className="flex gap-3">
        <CommentAvatar src={comment.user.avatar} name={comment.user.name} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-white truncate">
              {comment.user.name}
            </span>
            <span className="text-xs text-gray-500">редактирование</span>
          </div>
          <div className="flex items-center gap-1.5 mt-1.5">
            <input
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              onKeyDown={handleInputKeyDown}
              disabled={isUpdating}
              className="flex-1 min-w-0 bg-white/[0.05] border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/50 transition disabled:opacity-60"
              autoFocus
            />
            <button
              type="button"
              onClick={handleCommentUpdate}
              disabled={!editContent.trim() || isUpdating}
              className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-50"
              aria-label="Сохранить комментарий"
              title="Сохранить"
            >
              {isUpdating ? (
                <FiLoader className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <FiCheck className="w-3.5 h-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={handleCancelEdit}
              disabled={isUpdating}
              className="w-8 h-8 rounded-lg bg-white/[0.06] text-gray-400 hover:bg-white/[0.1] hover:text-white transition flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-50"
              aria-label="Отменить редактирование"
              title="Отменить"
            >
              <FiX className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3 group relative">
      <CommentAvatar src={comment.user.avatar} name={comment.user.name} />

      <div className="flex-1 min-w-0 space-y-0.5">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="text-sm font-medium text-white truncate max-w-[180px]">
            {comment.user.name}
          </span>
          <span className="text-xs text-gray-500 tabular-nums">
            {formatDate(comment.createdAt)}
          </span>
        </div>
        <p className="text-sm text-gray-200 leading-relaxed whitespace-pre-wrap break-words">
          {comment.content}
        </p>
      </div>

      {isOwnComment && (
        <div className="relative shrink-0">
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/[0.08] transition opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 cursor-pointer"
            aria-label="Действия с комментарием"
          >
            <FiMoreVertical className="w-4 h-4" />
          </button>

          {isMenuOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setIsMenuOpen(false)}
              />
              <div className="absolute right-0 top-9 z-20 min-w-[152px] bg-[#181920] border border-white/10 rounded-xl shadow-xl overflow-hidden py-1">
                <button
                  type="button"
                  onClick={handleEdit}
                  className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-200 hover:bg-white/[0.06] transition cursor-pointer"
                >
                  <FiEdit2 className="w-3.5 h-3.5 text-gray-400" />
                  <span>Редактировать</span>
                </button>
                <button
                  type="button"
                  onClick={handleCommentDelete}
                  disabled={isDeleting}
                  className="flex items-center gap-2 w-full px-3 py-2 text-sm text-rose-400 hover:bg-rose-500/10 transition cursor-pointer disabled:opacity-50"
                >
                  <FiTrash2 className="w-3.5 h-3.5" />
                  <span>{isDeleting ? "Удаление..." : "Удалить"}</span>
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}