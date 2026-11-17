import { useEffect, useRef, useState } from "react";
import { FiSend } from "react-icons/fi";
import { toast } from "sonner";

interface CommentInputProps {
  onSubmit: (text: string) => Promise<void> | void;
  placeholder?: string;
  disabled?: boolean;
  initialValue?: string;
  autoFocus?: boolean;
  onCancel?: () => void;
  
  // 👇 Новые пропсы для стилей
  size?: 'sm' | 'md';           // размер
  variant?: 'bordered' | 'filled'; // стиль
  showSubmitButton?: boolean;   // показывать ли кнопку отправки
  submitIcon?: React.ReactNode; // кастомная иконка
  className?: string;           // доп. классы для контейнера
  textareaClassName?: string;   // доп. классы для textarea
}

export const CommentInput = ({
  onSubmit,
  placeholder = "Написать комментарий...",
  disabled = false,
  initialValue = "",
  autoFocus = false,
  onCancel,
}: CommentInputProps) => {

  const [text, setText] = useState(initialValue);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
console.log(text);
  // Высота растёт вместе с текстом (до max-h-24)
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 96)}px`;
  }, [text]);

  useEffect(() => {
    if (!autoFocus) return;
    const el = textareaRef.current;
    if (!el) return;
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
  }, [autoFocus]);

  const handleSubmit = async () => {
    const trimmed = text.trim();
    if (!trimmed || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await onSubmit(trimmed);
      setText(""); // очищаем только после успеха, при ошибке текст остаётся
    } catch (error: any) {
      toast.error(error?.message || "Ошибка отправки");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      handleSubmit();
    }
    if (e.key === "Escape" && onCancel) {
      e.preventDefault();
      onCancel();
    }
  };

  const canSubmit = !disabled && !isSubmitting && text.trim().length > 0;

  return (
    <div className="flex items-end gap-2 pt-2">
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
          flex-1 resize-none bg-gray-900/60 border border-gray-700/40 rounded-lg
          px-3 py-2 text-xs text-gray-200 placeholder-gray-500
          focus:outline-none focus:border-gray-600/70 transition
          max-h-24 min-h-[36px]
          disabled:opacity-50
        "
      />

      {onCancel && (
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="px-2 py-2 text-xs text-gray-500 hover:text-gray-300 transition disabled:opacity-40"
        >
          Отмена
        </button>
      )}

      <button
        type="button"
        onClick={handleSubmit}
        disabled={!canSubmit}
        className="
          p-2 rounded-lg bg-gray-700/40 border border-gray-700 text-gray-300
          hover:bg-gray-700/60 transition
          disabled:opacity-40 disabled:cursor-not-allowed
          flex-shrink-0
        "
        title="Отправить (Ctrl+Enter)"
        aria-label="Отправить комментарий"
      >
        {isSubmitting ? (
          <span className="w-4 h-4 border-2 border-gray-300 border-t-transparent rounded-full animate-spin block" />
        ) : (
          <FiSend className="w-4 h-4" />
        )}
      </button>
    </div>
  );
};