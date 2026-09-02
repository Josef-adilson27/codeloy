import {
  useCreateComment,
  useDeleteComment,
  useDeletePhoto,
  useLikePhoto,
  useUpdateComment,
  useUpdatePhotoDescription,
} from "@/api/photosApi/photos.hooks";
import { useCurrentProfileUser } from "@/contexts/CurrentUserContext";
import { useEffect, useState } from "react";
import { FiX } from "react-icons/fi";

import { PhotoCommentInput } from "./PhotoCommentInput";
import { PhotoLikes } from "./PhotoLikes";
import { PhotoDescription } from "./PhotoDescription";
import { PhotoComments } from "./PhotoCommentsList";
import { PhotoImage } from "./PhotoImage";
import { PhotoResponse } from "@/api/photosApi/dto/photo-response.dto";

export function SelectedPhotoModal({
  selectedPhoto,
  onClose,
}: {
  selectedPhoto: PhotoResponse;
  onClose: () => void;
}) {
  const { user } = useCurrentProfileUser();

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

  const handlePhotoDelete = async () => {
    const isConfirmed = confirm("Удалить фото без возможности восстановления?");
    if (!isConfirmed) return;

    await deletePhoto.mutateAsync(localPhoto.id);

    onClose();
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#08080a]/80 backdrop-blur-md p-4 animate-[fadeIn_0.2s_ease-out]">
      <div className="card-modal overflow-hidden  p-0 p relative w-full max-w-5xl h-[88vh]   flex flex-col md:flex-row animate-[scaleIn_0.25s_cubic-bezier(0.16,1,0.3,1)]">
        <button
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute top-[2] right-[2] z-10 p-2.5 rounded-full bg-black/40 hover:bg-black/65 text-white/80 hover:text-white backdrop-blur-sm border border-white/10 transition-all duration-200"
        >
          <FiX className="w-4 h-4" />
        </button>

        <PhotoImage
          onHandlePhotoDelete={handlePhotoDelete}
          url={localPhoto.url}
          alt="фото"
        />

        <div className="flex-1 flex flex-col min-h-0 border-t md:border-t-0 md:border-l border-white/[0.06]">
          <PhotoDescription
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

          <PhotoLikes
            isLiked={isLiked}
            likesCount={likesCount}
            onLike={handleLike}
            isPending={likePhoto.isPending}
          />

          <PhotoComments
            onHandleCommentDelete={onHandleCommentDelete}
            onHandleCommentUpdate={onHandleCommentUpdate}
            comments={localPhoto.comments || []}
          />

          <PhotoCommentInput
            value={commentText}
            onChange={setCommentText}
            onSubmit={handleAddComment}
            isPending={addComment.isPending}
          />
        </div>
      </div>
    </div>
  );
}
