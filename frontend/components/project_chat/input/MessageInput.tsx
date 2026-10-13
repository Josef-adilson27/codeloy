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
  const imageInputRef = useRef<HTMLInputElement>(null);
  const documentInputRef = useRef<HTMLInputElement>(null);

  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [pendingImage, setPendingImage] = useState<{
    file: File;
    previewUrl: string;
  } | null>(null);

  const ALLOWED_EXTENSIONS = [".pdf", ".docx", ".xlsx", ".txt", ".zip"];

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

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="flex flex-col gap-2">
      {replyingTo && (
        <div className="flex items-center justify-between px-3 py-1.5 mx-5 bg-gray-800/60 border-l-2 border-blue-500 rounded-lg">
          <div className="text-xs text-gray-400 truncate">
            Ответ{" "}
            <span className="text-blue-300">{replyingTo.author.name}</span>:{" "}
            {replyingTo.text?.slice(0, 60) ||
              (replyingTo.type === "IMAGE" ? "📷 Изображение" : "📎 Файл")}
          </div>
          <button
            onClick={onCancelReply}
            className="text-gray-500 hover:text-white ml-2 flex-shrink-0"
            aria-label="Отменить ответ"
          >
            <FiX className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* ============================================
          ПРЕВЬЮ ИЗОБРАЖЕНИЯ
          ============================================ */}
      {pendingImage && (
        <div className="flex items-start gap-2 p-2 mx-5 bg-gray-800/50 border border-gray-700 rounded-xl">
          <div className="relative flex-shrink-0">
            <Image
              width={50}
              height={50}
              src={pendingImage.previewUrl}
              alt="Preview"
              className="w-16 h-16 object-cover rounded-lg"
            />
            <button
              type="button"
              onClick={handleRemoveImage}
              className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition"
              title="Удалить"
            >
              <FiX className="w-3 h-3" />
            </button>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <FiImage className="w-3 h-3" />
              <span className="truncate">{pendingImage.file.name}</span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">
              {formatFileSize(pendingImage.file.size)}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Добавьте подпись (необязательно)
            </p>
          </div>
        </div>
      )}

      {/* ============================================
          ПРЕВЬЮ ДОКУМЕНТА — этого блока не было вообще
          ============================================ */}
      {pendingFile && (
        <div className="flex items-start gap-2 p-2 mx-5 bg-gray-800/50 border border-gray-700 rounded-xl">
          <div className="relative flex-shrink-0 w-16 h-16 rounded-lg bg-gray-900/60 flex items-center justify-center">
            <FiFileText className="w-6 h-6 text-gray-400" />
            <button
              type="button"
              onClick={handleRemoveFile}
              className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition"
              title="Удалить"
            >
              <FiX className="w-3 h-3" />
            </button>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <FiPaperclip className="w-3 h-3" />
              <span className="truncate">{pendingFile.name}</span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">
              {formatFileSize(pendingFile.size)}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Добавьте подпись (необязательно)
            </p>
          </div>
        </div>
      )}

      {/* ============================================
          ОСНОВНАЯ СТРОКА ВВОДА
          ============================================ */}
      <div className="flex w-full gap-2 p-5">
        {/* Кнопка "Прикрепить изображение" */}
        <button
          type="button"
          onClick={() => imageInputRef.current?.click()}
          disabled={isDisabled || isSending || !!pendingFile}
          className="
            flex-shrink-0 h-11 w-11 rounded-xl
            bg-gray-800/50 border border-gray-700
            hover:bg-gray-700/50 hover:border-gray-600
            text-gray-400 hover:text-white
            flex items-center justify-center
            transition disabled:opacity-50 disabled:cursor-not-allowed
          "
          title="Прикрепить изображение"
        >
          <FiImage className="w-5 h-5" />
        </button>

        <input
          ref={imageInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Кнопка "Прикрепить документ" — отсутствовала полностью */}
        <button
          type="button"
          onClick={() => documentInputRef.current?.click()}
          disabled={isDisabled || isSending || !!pendingImage}
          className="
            flex-shrink-0 h-11 w-11 rounded-xl
            bg-gray-800/50 border border-gray-700
            hover:bg-gray-700/50 hover:border-gray-600
            text-gray-400 hover:text-white
            flex items-center justify-center
            transition disabled:opacity-50 disabled:cursor-not-allowed
          "
          title="Прикрепить файл (PDF, DOCX, XLSX, TXT, ZIP)"
        >
          <FiPaperclip className="w-5 h-5" />
        </button>

        <input
          ref={documentInputRef}
          type="file"
          accept=".pdf,.docx,.xlsx,.txt,.zip"
          onChange={handleDocumentChange}
          className="hidden"
        />

        {/* Textarea */}
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              pendingImage || pendingFile ? "Добавьте подпись..." : placeholder
            }
            disabled={isDisabled || isSending}
            rows={1}
            className="
              w-full px-4 py-2.5 
              bg-gray-800/50 border border-gray-700 rounded-xl
              text-white placeholder-gray-500
              resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/50
              transition disabled:opacity-50
              min-h-[44px] max-h-[120px]
            "
            style={{ lineHeight: "1.5" }}
          />
        </div>

        {/* Кнопка "Отправить" */}
        <button
          type="button"
          onClick={handleSend}
          disabled={!canSend}
          className="
            flex-shrink-0 h-11 w-11 rounded-xl
            bg-blue-600 hover:bg-blue-700
            text-white flex items-center justify-center
            transition disabled:opacity-50 disabled:cursor-not-allowed
          "
          title="Отправить"
        >
          {isSending ? (
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <FiSend className="w-4 h-4" />
          )}
        </button>
      </div>
    </div>
  );
};
