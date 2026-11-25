"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { ChatMessage, SendChatMessagePayload } from "../types";
import { ALLOWED_EXTENSIONS } from "./constants";
import { MessageField } from "./MessageField";

import { ReplyPreview } from "./ReplyPreview";
import { PendingImage } from "./types";
import { SendButton } from "./SendButton";
import { PendingFilePreview } from "./PendingFilePreview";
import { PendingImagePreview } from "../PendingImagePreview";


interface MessageInputProps {
  onSendMessage: (data: SendChatMessagePayload) => void;
  isDisabled?: boolean;
  isSending?: boolean;
  placeholder?: string;
  replyingTo?: ChatMessage | null;
  onCancelReply?: () => void;
}

export const MessageInput = ({
  onSendMessage,
  isDisabled = false,
  isSending = false,
  placeholder = "Напишите сообщение...",
  replyingTo,
  onCancelReply,
}: MessageInputProps) => {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [pendingImage, setPendingImage] = useState<PendingImage | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Можно прикрепить только изображение");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Файл не должен превышать 5MB");
      return;
    }

    if (pendingFile) setPendingFile(null);

    if (pendingImage) {
      URL.revokeObjectURL(pendingImage.previewUrl);
    }
    setPendingImage({ file, previewUrl: URL.createObjectURL(file) });
  };

  const handleDocumentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    const ext = "." + file.name.split(".").pop()?.toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      toast.error("Разрешены только PDF, DOCX, XLSX, TXT и ZIP");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Файл не должен превышать 5MB");
      return;
    }

    if (pendingImage) {
      URL.revokeObjectURL(pendingImage.previewUrl);
      setPendingImage(null);
    }
    setPendingFile(file);
  };

  const handleRemoveImage = () => {
    if (pendingImage) {
      URL.revokeObjectURL(pendingImage.previewUrl);
    }
    setPendingImage(null);
  };

  const handleRemoveFile = () => {
    setPendingFile(null);
  };

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed && !pendingImage && !pendingFile) return;
    if (isDisabled || isSending) return;

    onSendMessage({
      text: trimmed || null,
      image: pendingImage?.file || null,
      file: pendingFile,
      replyToId: replyingTo?.id,
    });

    setInput("");
    handleRemoveImage();
    handleRemoveFile();
    onCancelReply?.();
    textareaRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
    if (e.key === "Escape" && replyingTo) {
      onCancelReply?.();
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        120,
      )}px`;
    }
  }, [input]);

  useEffect(() => {
    return () => {
      if (pendingImage) {
        URL.revokeObjectURL(pendingImage.previewUrl);
      }
    };
  }, [pendingImage]);

  const canSend =
    (input.trim().length > 0 || pendingImage || pendingFile) &&
    !isDisabled &&
    !isSending;

  return (
    <div className="flex flex-col gap-2">
      {replyingTo && (
        <ReplyPreview replyingTo={replyingTo} onCancel={onCancelReply} />
      )}

      {pendingImage && (
        <PendingImagePreview
          image={pendingImage}
          onRemove={handleRemoveImage}
        />
      )}

      {pendingFile && (
        <PendingFilePreview file={pendingFile} onRemove={handleRemoveFile} />
      )}

      <div className="w-full flex gap-1 p-5">
        <MessageField
          textareaRef={textareaRef}
          value={input}
          onChange={setInput}
          onKeyDown={handleKeyDown}
          placeholder={
            pendingImage || pendingFile ? "Добавьте подпись..." : placeholder
          }
          isDisabled={isDisabled}
          isSending={isSending}
          hasPendingImage={!!pendingImage}
          hasPendingFile={!!pendingFile}
          onImageChange={handleFileChange}
          onDocumentChange={handleDocumentChange}
        />
        <SendButton
          canSend={canSend}
          isSending={isSending}
          onSend={handleSend}
        />
      </div>
    </div>
  );
};
