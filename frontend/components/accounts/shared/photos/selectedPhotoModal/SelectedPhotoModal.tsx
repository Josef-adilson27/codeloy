"use client";

import { useCallback, useEffect, useId, useState } from "react";
import { PhotoResponse } from "@/api/photos/types";
import {
  useCreateComment,
  useDeleteComment,
  useDeletePhoto,
  useLikePhoto,
  useUpdateComment,
  useUpdatePhotoDescription,
} from "@/api/photos/photos.hooks";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { SharedPhotoCommentInput } from "./SharedPhotoCommentInput";
import { SharedPhotoCommentsList } from "./SharedPhotoCommentsList";
import { SharedPhotoDescription } from "./SharedPhotoDescription";
import { SharedPhotoImage } from "./SharedPhotoImage";
import { SharedPhotoLikes } from "./SharedPhotoLikes";

export function SelectedPhotoModal({
  selectedPhoto,
  photos,
  onSelectPhoto,
  onClose,
}: {
  selectedPhoto: PhotoResponse;
  photos?: PhotoResponse[];
  onSelectPhoto?: (photo: PhotoResponse) => void;
  onClose: () => void;
}) {
  const { user } = useAppUserData();
  const titleId = useId();

  const onUpdateComment = useUpdateComment();
  const onDeleteComment = useDeleteComment();
  const deletePhoto = useDeletePhoto();
  const likePhoto = useLikePhoto();
  const addComment = useCreateComment();
  const updateDescription = useUpdatePhotoDescription();

  const [localPhoto, setLocalPhoto] = useState<PhotoResponse>(selectedPhoto);
  const [commentText, setCommentText] = useState("");
  const [isEditingDescription, setIsEditingDescription] = useState(false);
  const [descriptionDraft, setDescriptionDraft] = useState(
    selectedPhoto.discription || "",
  );
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  useEffect(() => {
    setLocalPhoto(selectedPhoto);
    if (!isEditingDescription) {
      setDescriptionDraft(selectedPhoto.discription || "");
    }
  }, [selectedPhoto, isEditingDescription]);

  useEffect(() => {
    setDescriptionDraft(selectedPhoto.discription || "");
    setIsEditingDescription(false);
    setCommentText("");
    setConfirmDeleteOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPhoto.id]);

  const currentIndex = photos
    ? photos.findIndex((p) => p.id === localPhoto.id)
    : -1;
  const hasPrev = Boolean(photos && onSelectPhoto && currentIndex > 0);
  const hasNext = Boolean(
    photos &&
    onSelectPhoto &&
    currentIndex >= 0 &&
    currentIndex < photos.length - 1,
  );

  const goPrev = useCallback(() => {
    if (hasPrev && photos && onSelectPhoto) {
      onSelectPhoto(photos[currentIndex - 1]);
    }
  }, [hasPrev, photos, onSelectPhoto, currentIndex]);

  const goNext = useCallback(() => {
    if (hasNext && photos && onSelectPhoto) {
      onSelectPhoto(photos[currentIndex + 1]);
    }
  }, [hasNext, photos, onSelectPhoto, currentIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (confirmDeleteOpen) {
          if (!deletePhoto.isPending) setConfirmDeleteOpen(false);
          return;
        }
        onClose();
        return;
      }

      const tag = (e.target as HTMLElement | null)?.tagName;
      const isTyping = tag === "INPUT" || tag === "TEXTAREA";
      if (isTyping || confirmDeleteOpen) return;

      if (e.key === "ArrowLeft") {
        goPrev();
      } else if (e.key === "ArrowRight") {
        goNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [confirmDeleteOpen, deletePhoto.isPending, goNext, goPrev, onClose]);

  const isLiked = localPhoto.likes.some((like) => like.user.id === user.id);
  const likesCount = localPhoto.likes.length;
  const commentsCount = localPhoto.comments?.length ?? 0;
  const isOwnPhoto = localPhoto.userId === user.id;

  const handleLike = async () => {
    const likedPhoto = await likePhoto.mutateAsync(localPhoto.id);
    setLocalPhoto(likedPhoto);
  };

  const handleAddComment = async () => {
    const content = commentText.trim();
    if (!content) return;

    const commentAddedPhoto = await addComment.mutateAsync({
      photoId: localPhoto.id,
      content,
    });

    setLocalPhoto(commentAddedPhoto);
    setCommentText("");
  };

  const handleSaveDescription = async () => {
    const descriptionUpdatedPhoto = await updateDescription.mutateAsync({
      photoId: localPhoto.id,
      description: descriptionDraft.trim(),
    });

    setLocalPhoto(descriptionUpdatedPhoto);
    setIsEditingDescription(false);
  };

  const onHandleCommentDelete = async (commentId: string) => {
    const commentDeletedPhoto = await onDeleteComment.mutateAsync(commentId);
    setLocalPhoto(commentDeletedPhoto);
  };

  const onHandleCommentUpdate = async (commentId: string, content: string) => {
    const commentUpdatePhoto = await onUpdateComment.mutateAsync({
      photoId: commentId.trim(),
      content,
    });
    setLocalPhoto(commentUpdatePhoto);
  };

  const confirmPhotoDelete = async () => {
    await deletePhoto.mutateAsync(localPhoto.id);
    setConfirmDeleteOpen(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#08080a]/85 backdrop-blur-md p-2 sm:p-5"
    >
      <span id={titleId} className="sr-only">
        Просмотр фотографии
      </span>

      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-7xl h-[92vh] sm:h-[86vh] rounded-2xl border border-white/10 bg-[#121318] shadow-2xl overflow-hidden flex flex-col md:flex-row animate-fade-zoom"
      >
        <SharedPhotoImage
          onHandlePhotoDelete={() => setConfirmDeleteOpen(true)}
          url={localPhoto.url}
          alt={localPhoto.discription || "Фотография"}
          canDelete={isOwnPhoto}
          currentIndex={currentIndex >= 0 ? currentIndex : undefined}
          totalCount={photos?.length}
          onPrev={hasPrev ? goPrev : undefined}
          onNext={hasNext ? goNext : undefined}
        />

        <div className=" w-full flex flex-col overflow-hidden border-t md:border-t-0 md:border-l border-white/[0.07]">
          <SharedPhotoDescription
            photo={localPhoto}
            isOwnPhoto={isOwnPhoto}
            isEditing={isEditingDescription}
            descriptionDraft={descriptionDraft}
            onEditStart={() => setIsEditingDescription(true)}
            onEditCancel={() => {
              setDescriptionDraft(localPhoto.discription || "");
              setIsEditingDescription(false);
            }}
            onDescriptionChange={setDescriptionDraft}
            onSave={handleSaveDescription}
            isSaving={updateDescription.isPending}
          />

          <SharedPhotoLikes
            isLiked={isLiked}
            likesCount={likesCount}
            commentsCount={commentsCount}
            onLike={handleLike}
            isPending={likePhoto.isPending}
          />

          <SharedPhotoCommentsList
            onHandleCommentDelete={onHandleCommentDelete}
            onHandleCommentUpdate={onHandleCommentUpdate}
            comments={localPhoto.comments || []}
          />

          <SharedPhotoCommentInput
            value={commentText}
            onChange={setCommentText}
            onSubmit={handleAddComment}
            isPending={addComment.isPending}
          />
        </div>
      </div>

      {confirmDeleteOpen && (
        <div
          role="alertdialog"
          aria-modal="true"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={(e) => {
            e.stopPropagation();
            if (!deletePhoto.isPending) setConfirmDeleteOpen(false);
          }}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#121318] p-5 sm:p-6 space-y-4 shadow-2xl animate-fade-zoom"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-1.5">
              <h3 className="text-base font-semibold text-white">
                Удалить фотографию?
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Фотография и все комментарии к ней будут удалены без возможности
                восстановления.
              </p>
            </div>
            <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setConfirmDeleteOpen(false)}
                disabled={deletePhoto.isPending}
                className="min-h-[42px] sm:min-h-[40px] sm:flex-1 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-sm font-medium text-gray-200 transition cursor-pointer disabled:opacity-50"
              >
                Отмена
              </button>
              <button
                type="button"
                onClick={confirmPhotoDelete}
                disabled={deletePhoto.isPending}
                className="min-h-[42px] sm:min-h-[40px] sm:flex-1 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-sm font-medium text-white transition cursor-pointer disabled:opacity-50"
              >
                {deletePhoto.isPending ? "Удаление..." : "Удалить"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
