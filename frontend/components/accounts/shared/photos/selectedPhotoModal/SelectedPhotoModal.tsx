"use client"

import { useEffect, useState } from "react";
import { FiX } from "react-icons/fi";

import { SharedPhotoCommentInput } from "./SharedPhotoCommentInput";
import { SharedPhotoLikes } from "./SharedPhotoLikes";
import { SharedPhotoDescription } from "./SharedPhotoDescription";
import { SharedPhotoCommentsList } from "./SharedPhotoCommentsList";
import { ShredPhotoImage } from "./SharedPhotoImage";

import { useAppUserData } from "@/contexts/AppUserDataContext";
import { PhotoResponse } from "@/api/photos/types";
import { useCreateComment, useDeleteComment, useDeletePhoto, useLikePhoto, useUpdateComment, useUpdatePhotoDescription } from "@/api/photos/photos.hooks";

export function SelectedPhotoModal({
  selectedPhoto,
  onClose,
}: {
  selectedPhoto: PhotoResponse;
  onClose: () => void;
}) {
  
  const { user } = useAppUserData();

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

  useEffect(() => {
    setLocalPhoto(selectedPhoto);
    setDescriptionDraft(selectedPhoto.discription || "");
  }, [selectedPhoto]);

  const isLiked = localPhoto.likes.some((like) => like.user.id === user.id);
  const likesCount = localPhoto.likes.length;
  const isOwnPhoto = selectedPhoto.userId === user.id;

  const handleLike = async () => {
    const likedPhoto = await likePhoto.mutateAsync(selectedPhoto.id);
    setLocalPhoto(likedPhoto);
  };

  const handleAddComment = async () => {
    const content = commentText.trim();
    if (!content) return;

    const commentAddedPhoto = await addComment.mutateAsync({
      photoId: selectedPhoto.id,
      content,
    });

    setLocalPhoto(commentAddedPhoto);

    setCommentText("");
  };

  const handleSaveDescription = async () => {
    const descriptionUpdatedPhoto = await updateDescription.mutateAsync({
      photoId: selectedPhoto.id,
      description: descriptionDraft.trim(),
    });

    setLocalPhoto(descriptionUpdatedPhoto);
    setIsEditingDescription(false);
  };

  const onHandleCommentDelete = async (commentId: string) => {
    const commentDeletedPhoto = await onDeleteComment.mutateAsync(commentId);
    setLocalPhoto(commentDeletedPhoto);
  };

  const onHandleCommentUpdate = async (photoId: string, content: string) => {
    const commentUpdatePhoto = await onUpdateComment.mutateAsync({
      photoId: photoId.trim(),
      content,
    });
    setLocalPhoto(commentUpdatePhoto);
  };

  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const handlePhotoDelete = () => {
    setConfirmDeleteOpen(true);
  };

  const confirmPhotoDelete = async () => {
    await deletePhoto.mutateAsync(localPhoto.id);
    setConfirmDeleteOpen(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#08080a]/80 backdrop-blur-md p-2 sm:p-4 animate-[fadeIn_0.2s_ease-out]">
      <div className="card-modal overflow-hidden p-0 relative w-full max-w-5xl h-[92vh] sm:h-[88vh] flex flex-col md:flex-row animate-[scaleIn_0.25s_cubic-bezier(0.16,1,0.3,1)]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute top-2.5 right-2.5 z-10 p-2.5 rounded-full bg-black/50 hover:bg-black/75 text-white/85 hover:text-white backdrop-blur-sm border border-white/10 transition-all duration-200"
        >
          <FiX className="w-4 h-4" />
        </button>

        <ShredPhotoImage
          onHandlePhotoDelete={handlePhotoDelete}
          url={localPhoto.url}
          alt="фото"
          canDelete={isOwnPhoto}
        />

        <div className="flex-1 flex flex-col min-h-0 border-t md:border-t-0 md:border-l border-white/[0.06]">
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
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => !deletePhoto.isPending && setConfirmDeleteOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-gray-800 bg-gray-900 p-5 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="text-base font-semibold text-white">
                Удалить фотографию?
              </h3>
              <p className="text-sm text-gray-400 mt-1">
                Фотография и все комментарии к ней будут удалены без возможности
                восстановления.
              </p>
            </div>
            <div className="flex flex-col-reverse sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmDeleteOpen(false)}
                disabled={deletePhoto.isPending}
                className="flex-1 py-2.5 px-4 rounded-lg bg-gray-800 hover:bg-gray-700 text-sm font-medium text-gray-200 transition disabled:opacity-50"
              >
                Отмена
              </button>
              <button
                type="button"
                onClick={confirmPhotoDelete}
                disabled={deletePhoto.isPending}
                className="flex-1 py-2.5 px-4 rounded-lg bg-red-600 hover:bg-red-700 text-sm font-medium text-white transition disabled:opacity-50"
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