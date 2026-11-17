// components/chat/MessageInput.tsx
"use client";

import { MessageResponseDto, SendMessageDto } from "@/api/project_chat/types";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import {
  FiSend,
  FiPlus,
  FiX,
  FiImage,
  FiPaperclip,
  FiFileText,
} from "react-icons/fi";
import { toast } from "sonner";
import { ReplyPreview } from "./ReplyPreview";
import { PendingImagePreview } from "./PendingImagePreview";
import { PendingFilePreview } from "./PendingFilePreview";
import { MessageField } from "./MessageField";
import { ALLOWED_EXTENSIONS } from "./constants";
import { PendingImage } from "./types";
import { SendButton } from "./SendButton";

interface MessageInputProps {
  projectId: string;
  onSendMessage: (data: SendMessageDto) => void;
  isDisabled?: boolean;
  isSending?: boolean;
  placeholder?: string;
  replyingTo?: MessageResponseDto | null;
  onCancelReply?: () => void;
}

export const MessageInput = ({
  projectId,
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

  // ============================================
  // 1. ВЫБОР ИЗОБРАЖЕНИЯ
  // ============================================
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

    // Изображение и документ одновременно не поддерживаются бэкендом
    // (там явная проверка "нельзя image и file одновременно") — убираем
    // ранее выбранный документ при выборе картинки
    if (pendingFile) setPendingFile(null);

    if (pendingImage) {
      URL.revokeObjectURL(pendingImage.previewUrl);
    }
    setPendingImage({ file, previewUrl: URL.createObjectURL(file) });
  };

  // ============================================
  // 1b. ВЫБОР ДОКУМЕНТА
  // ============================================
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

    // Симметрично — картинка и документ взаимоисключающие
    if (pendingImage) {
      URL.revokeObjectURL(pendingImage.previewUrl);
      setPendingImage(null);
    }
    setPendingFile(file);
  };

  // ============================================
  // 2. УДАЛЕНИЕ ПРЕВЬЮ
  // ============================================
  const handleRemoveImage = () => {
    if (pendingImage) {
      URL.revokeObjectURL(pendingImage.previewUrl);
    }
    setPendingImage(null);
  };

  const handleRemoveFile = () => {
    setPendingFile(null);
  };

  // ============================================
  // 3. ОТПРАВКА
  // ============================================
  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed && !pendingImage && !pendingFile) return;
    if (isDisabled || isSending) return;

    onSendMessage({
      projectId,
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

  // ============================================
  // 4. ОТПРАВКА ПО ENTER
  // ============================================
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
    if (e.key === "Escape" && replyingTo) {
      onCancelReply?.();
    }
  };

  // ============================================
  // 5. АВТО-ВЫСОТА TEXTAREA
  // ============================================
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

  // ============================================
  // 6. МОЖНО ЛИ ОТПРАВЛЯТЬ — теперь учитывает и файл
  // ============================================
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
        <PendingImagePreview image={pendingImage} onRemove={handleRemoveImage} />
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
          canSend={!!canSend}
          onSend={handleSend}
          onImageChange={handleFileChange}
          onDocumentChange={handleDocumentChange}
        />
         <SendButton canSend={canSend} isSending={isSending} onSend={handleSend} />
      </div>
    </div>
  );
};