import { useRef } from "react";
import { FiImage, FiPaperclip } from "react-icons/fi";
import { AttachButton } from "./AttachButton";
import { SendButton } from "./SendButton";

interface MessageFieldProps {
  textareaRef: React.Ref<HTMLTextAreaElement>;
  value: string;
  onChange: (value: string) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  placeholder: string;
  isDisabled: boolean;
  isSending: boolean;
  hasPendingImage: boolean;
  hasPendingFile: boolean;
  canSend: boolean;
  onSend: () => void;
  onImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onDocumentChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const MessageField = ({
  textareaRef,
  value,
  onChange,
  onKeyDown,
  placeholder,
  isDisabled,
  isSending,
  hasPendingImage,
  hasPendingFile,
  canSend,
  onSend,
  onImageChange,
  onDocumentChange,
}: MessageFieldProps) => {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const documentInputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      className="
        flex w-full items-end gap-1 p-1
        rounded-xl border border-gray-700 bg-gray-800/50
        transition focus-within:ring-2 focus-within:ring-blue-500/50
      "
    >
      {/* Кнопка "Прикрепить изображение" */}
      <AttachButton
        title="Прикрепить изображение"
        disabled={isDisabled || isSending || hasPendingFile}
        onClick={() => imageInputRef.current?.click()}
      >
        <FiImage className="w-5 h-5" />
      </AttachButton>

      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        onChange={onImageChange}
        className="hidden"
      />

      {/* Кнопка "Прикрепить документ" */}
      <AttachButton
        title="Прикрепить файл (PDF, DOCX, XLSX, TXT, ZIP)"
        disabled={isDisabled || isSending || hasPendingImage}
        onClick={() => documentInputRef.current?.click()}
      >
        <FiPaperclip className="w-5 h-5" />
      </AttachButton>

      <input
        ref={documentInputRef}
        type="file"
        accept=".pdf,.docx,.xlsx,.txt,.zip"
        onChange={onDocumentChange}
        className="hidden"
      />

      {/* Textarea */}
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        disabled={isDisabled || isSending}
        rows={1}
        className="
          block flex-1 min-w-0 min-h-[36px] max-h-[120px] resize-none
          bg-transparent px-2 py-1.5
          text-white placeholder-gray-500
          focus:outline-none transition disabled:opacity-50
        "
        style={{ lineHeight: "1.5" }}
      />

      {/* Кнопка "Отправить" */}
     
    </div>
  );
};