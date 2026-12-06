"use client";

import { PhotoResponse } from "@/api/photos/types";
import { formatDate } from "@/helpers/helpers";
import { FiCalendar, FiCheck, FiEdit2, FiLoader, FiX } from "react-icons/fi";

const MAX_DESCRIPTION_LENGTH = 280;

interface PhotoDescriptionProps {
  photo: PhotoResponse;
  isOwnPhoto: boolean;
  isEditing: boolean;
  descriptionDraft: string;
  onEditStart: () => void;
  onEditCancel: () => void;
  onDescriptionChange: (value: string) => void;
  onSave: () => void;
  isSaving: boolean;
  onCloseModal?: () => void;
}

export function SharedPhotoDescription({
  photo,
  isOwnPhoto,
  isEditing,
  descriptionDraft,
  onEditStart,
  onEditCancel,
  onDescriptionChange,
  onSave,
  isSaving,
  onCloseModal,
}: PhotoDescriptionProps) {
  const handleTextareaKeyDown = (
    e: React.KeyboardEvent<HTMLTextAreaElement>,
  ) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      onEditCancel();
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && !isSaving) {
      e.preventDefault();
      onSave();
    }
  };

  if (isEditing) {
    const remainingWarn = descriptionDraft.length >= 250;

    return (
      <div className="shrink-0 p-5 sm:p-6 border-b border-white/[0.07]">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-gray-400">
              Редактирование подписи
            </span>
            <span
              className={`text-xs tabular-nums ${
                remainingWarn ? "text-amber-400" : "text-gray-500"
              }`}
            >
              {descriptionDraft.length} / {MAX_DESCRIPTION_LENGTH}
            </span>
          </div>

          <textarea
            value={descriptionDraft}
            onChange={(e) => onDescriptionChange(e.target.value)}
            onKeyDown={handleTextareaKeyDown}
            disabled={isSaving}
            placeholder="Добавьте подпись к фото..."
            rows={3}
            maxLength={MAX_DESCRIPTION_LENGTH}
            autoFocus
            className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/50 transition disabled:opacity-60"
          />

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <span className="text-xs text-gray-500 hidden sm:inline">
              Ctrl + Enter для сохранения
            </span>
            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                onClick={onEditCancel}
                disabled={isSaving}
                className="min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium text-gray-300 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
              >
                Отмена
              </button>
              <button
                type="button"
                onClick={onSave}
                disabled={isSaving}
                className="min-h-[36px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-white text-gray-950 hover:bg-gray-100 transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
              >
                {isSaving ? (
                  <FiLoader className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <FiCheck className="w-3.5 h-3.5" />
                )}
                <span>{isSaving ? "Сохранение..." : "Сохранить"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="shrink-0 p-5 sm:p-6 border-b border-white/[0.07]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex items-center gap-2 text-xs text-gray-400 tabular-nums">
            <FiCalendar className="w-3.5 h-3.5 text-gray-500 shrink-0" />
            <span>{formatDate(photo.createdAt)}</span>
          </div>

          <p className="text-sm sm:text-[15px] leading-relaxed text-gray-100 whitespace-pre-wrap break-words">
            {photo.discription?.trim() ? (
              photo.discription
            ) : (
              <span className="text-gray-500">Без подписи</span>
            )}
          </p>
        </div>

        <div className="flex items-center gap-1 shrink-0 -mt-1 -mr-1">
          {isOwnPhoto && (
            <button
              type="button"
              onClick={onEditStart}
              aria-label="Редактировать описание"
              title="Редактировать подпись"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
            >
              <FiEdit2 className="w-4 h-4" />
            </button>
          )}
          {onCloseModal && (
            <button
              type="button"
              onClick={onCloseModal}
              aria-label="Закрыть"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
            >
              <FiX className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}