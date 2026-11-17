"use client";
import { useEffect, useRef, useState } from "react";
import { FiCheck, FiCornerUpLeft, FiEdit2, FiSend, FiX } from "react-icons/fi";
import type { ComposerMode } from "./types";
import { toast } from "sonner";

interface FieldProps {
  initialText: string;
  isEditing: boolean;
  focusToken: string;
  onSubmit: (text: string) => Promise<void>;
  onCancel?: () => void;
  placeholder: string;
  disabled: boolean;
  maxLength: number;
}

const ComposerField = ({
  initialText,
  isEditing,
  focusToken,
  onSubmit,
  onCancel,
  placeholder,
  disabled,
  maxLength,
}: FieldProps) => {
  const [text, setText] = useState(initialText);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Фокус при входе в режим ответа/правки, курсор в конец текста
  useEffect(() => {
    const el = textareaRef.current;
    if (!el || focusToken === "idle") return;
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
  }, [focusToken]);

  // Высота растёт вместе с текстом
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, [text]);

  const trimmed = text.trim();
  const tooLong = text.length > maxLength;
  const canSubmit = !disabled && !isSubmitting && trimmed.length > 0 && !tooLong;

  const submit = async () => {
    if (!canSubmit) return;
    setIsSubmitting(true);
    try {
      await onSubmit(trimmed);
      setText(""); // очищаем только после успеха: при ошибке текст остаётся
    } catch (error: any) {
      toast.error(error?.message || "Не удалось отправить");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // isComposing: Enter при вводе через IME подтверждает слово, а не отправляет
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit();
    }
    if (e.key === "Escape" && onCancel) {
      e.preventDefault();
      e.stopPropagation(); // чтобы Esc не закрыл ещё и боковую панель
      onCancel();
    }
  };

  return (
    <div>
      <div className="flex items-end gap-2">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          rows={1}
          disabled={disabled}
          // readOnly, а не disabled: поле не теряет фокус во время отправки
          readOnly={isSubmitting}
          className="
            block w-full min-h-[40px] max-h-[120px] resize-none
            rounded-lg border border-gray-700/50 bg-gray-800/80
            px-3 py-2 text-sm text-gray-100 placeholder-gray-500
            outline-none transition
            focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/40
            disabled:opacity-50
          "
        />
        <button
          type="button"
          onClick={submit}
          disabled={!canSubmit}
          aria-label={isEditing ? "Сохранить изменения" : "Отправить"}
          title={isEditing ? "Сохранить (Enter)" : "Отправить (Enter)"}
          className="
            flex h-10 w-10 shrink-0 items-center justify-center
            rounded-lg bg-blue-600 text-white transition
            hover:bg-blue-500
            disabled:bg-gray-800 disabled:text-gray-600 disabled:cursor-not-allowed
          "
        >
          {isSubmitting ? (
            <span className="block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
          ) : isEditing ? (
            <FiCheck className="h-4 w-4" />
          ) : (
            <FiSend className="h-4 w-4" />
          )}
        </button>
      </div>

      {text.length > maxLength * 0.8 && (
        <p
          className={`mt-1 pr-12 text-right text-[10px] tabular-nums ${
            tooLong ? "text-red-400" : "text-gray-500"
          }`}
        >
          {text.length}/{maxLength}
        </p>
      )}
    </div>
  );
};

// ============================================
// Композер
// ============================================
interface CommentComposerProps {
  mode: ComposerMode;
  onCancelMode: () => void;
  onSubmit: (text: string) => Promise<void>;
  onJumpToComment?: (id: string) => void;
  placeholder?: string;
  disabled?: boolean;
  maxLength?: number;
  className?: string;
}

export const CommentComposer = ({
  mode,
  onCancelMode,
  onSubmit,
  onJumpToComment,
  placeholder = "Написать комментарий...",
  disabled = false,
  maxLength = 2000,
  className = "",
}: CommentComposerProps) => {
  const isEditing = mode?.type === "edit";
  const fieldKey = isEditing ? `edit:${mode.comment.id}` : "compose";
  const focusToken = mode ? `${mode.type}:${mode.comment.id}` : "idle";

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {mode && (
        <div className="flex items-center gap-2 rounded-lg border-l-2 border-blue-500 bg-gray-800/70 py-1.5 pl-3 pr-1.5">
          {isEditing ? (
            <FiEdit2 className="h-3.5 w-3.5 shrink-0 text-blue-400" />
          ) : (
            <FiCornerUpLeft className="h-3.5 w-3.5 shrink-0 text-blue-400" />
          )}
          <button
            type="button"
            onClick={() => onJumpToComment?.(mode.comment.id)}
            className="min-w-0 flex-1 text-left"
          >
            <span className="block text-[11px] font-medium text-blue-300">
              {isEditing
                ? "Редактирование"
                : `Ответ для ${mode.comment.user?.name ?? "комментария"}`}
            </span>
            <span className="block truncate text-[11px] text-gray-400">
              {mode.comment.text}
            </span>
          </button>
          <button
            type="button"
            onClick={onCancelMode}
            aria-label="Отменить"
            className="rounded p-1 text-gray-400 transition hover:bg-gray-700/60 hover:text-white"
          >
            <FiX className="h-4 w-4" />
          </button>
        </div>
      )}

      <ComposerField
        key={fieldKey}
        initialText={isEditing ? mode.comment.text : ""}
        isEditing={isEditing}
        focusToken={focusToken}
        onSubmit={onSubmit}
        onCancel={mode ? onCancelMode : undefined}
        placeholder={isEditing ? "Изменить комментарий..." : placeholder}
        disabled={disabled}
        maxLength={maxLength}
      />
    </div>
  );
};