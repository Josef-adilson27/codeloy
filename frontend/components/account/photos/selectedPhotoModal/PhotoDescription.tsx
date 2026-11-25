// components/photo-modal/PhotoDescription.tsx
import { PhotoResponse } from '@/api/photosApi/photo-response.dto';
import { formatDate } from '@/helpers/helpers';

import { FiEdit2, FiCheck, FiCalendar } from 'react-icons/fi';


interface PhotoDescriptionProps {
  photo: PhotoResponse ;
  isOwnPhoto: boolean;
  isEditing: boolean;
  descriptionDraft: string;
  onEditStart: () => void;
  onEditCancel: () => void;
  onDescriptionChange: (value: string) => void;
  onSave: () => void;
  isSaving: boolean;
}

export function PhotoDescription({
  photo,
  isOwnPhoto,
  isEditing,
  descriptionDraft,
  onEditStart,
  onEditCancel,
  onDescriptionChange,
  onSave,
  isSaving,
}: PhotoDescriptionProps) {
  if (isEditing) {
    return (
      <div className="p-5 md:p-6 border-b border-white/[0.06]">
        <div className="space-y-2.5">
          <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-white/40">
            Описание
          </span>
          <textarea
            value={descriptionDraft}
            onChange={(e) => onDescriptionChange(e.target.value)}
            rows={2}
            maxLength={280}
            autoFocus
            className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white/90 resize-none focus:outline-none focus:ring-2 focus:ring-amber-400/25 focus:border-amber-400/40 transition"
          />
          <div className="flex gap-2 justify-end">
            <button
              onClick={onEditCancel}
              className="text-xs text-white/40 hover:text-white/80 transition px-2 py-1.5"
            >
              Отмена
            </button>
            <button
              onClick={onSave}
              disabled={isSaving}
              className="flex items-center gap-1.5 text-xs font-medium bg-[#F2EFEA] text-[#131316] rounded-md px-3 py-1.5 hover:bg-white transition disabled:opacity-50"
            >
              <FiCheck className="w-3.5 h-3.5" />
              Сохранить
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-5 md:p-6 border-b border-white/[0.06]">
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-white/40">
              Описание
            </span>
            <p className="font-serif text-[15px] leading-relaxed text-white/90 mt-1.5">
              {photo.discription || (
                <span className="text-white/35 italic">Без подписи</span>
              )}
            </p>
          </div>
          {isOwnPhoto && (
            <button
              onClick={onEditStart}
              aria-label="Редактировать описание"
              className="shrink-0 p-1.5 rounded-md text-white/35 hover:text-white hover:bg-white/[0.06] transition"
            >
              <FiEdit2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        <span className="flex items-center gap-1.5 text-xs text-white/35 mt-3 font-mono tracking-tight">
          <FiCalendar className="w-3 h-3" />
          {formatDate(photo.createdAt)}
        </span>
      </div>
    </div>
  );
}