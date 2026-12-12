import React from "react";
import ModalWrapper from "./ModalWrapper";
import { PrimaryButton } from "../ui/PrimaryButton";
import { useDeleteUserVideo } from "@/api/youTube_api/youTube.hooks";
import { ModalPropsMap } from "@/contexts/ModalContext";

type Props = ModalPropsMap["youTubeVideoDeleteModal"] & { onClose: () => void };

const YouTubeVideoDeleteModal = ({ videoId, onClose }: Props) => {
  const deleteVideo = useDeleteUserVideo();

  const handleDelete = () => {
    deleteVideo.mutateAsync(videoId);
    onClose();
  };

  return (
    <ModalWrapper
      title="Удалить видео?"
      desc={`Видео исчезнет из вашего профиля. Само видео на YouTube останется на месте.`}
      onClose={onClose}
      className="w-2xl"
    >
      <div className="flex max-sm:flex-col gap-2.5 pt-2 ">
        <PrimaryButton
          type="button"
          variant="gray_800"
          fullWidth
          onClick={onClose}
          disabled={deleteVideo.isPending}
        >
          Отмена
        </PrimaryButton>
        <PrimaryButton
          type="button"
          variant="danger"
          fullWidth
          onClick={handleDelete}
          disabled={deleteVideo.isPending}
          loading={deleteVideo.isPending}
        >
          Удалить
        </PrimaryButton>
      </div>
    </ModalWrapper>
  );
};

export default YouTubeVideoDeleteModal;
