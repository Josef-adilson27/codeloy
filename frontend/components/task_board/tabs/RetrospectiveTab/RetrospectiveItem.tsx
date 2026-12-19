import { RetroItem } from "@/api/taskboard/types";
import { UserAvatar } from "@/components/ui/UserAvatar";
import { FiCheck, FiEdit2, FiTrash2, FiX } from "react-icons/fi";

interface RetrospectiveItemProps {
  item: RetroItem;
  canModify: boolean;
  isNextSteps: boolean;
  isEditing: boolean;
  editingText: string;
  isUpdating: boolean;
  isDeleting: boolean;
  onStartEdit: (item: RetroItem) => void;
  onCancelEdit: () => void;
  onEditingTextChange: (value: string) => void;
  onSaveEdit: (id: string) => void;
  onToggleResolved: (item: RetroItem) => void;
  onDelete: (id: string) => void;
}

export const RetrospectiveItem = ({
  item,
  canModify,
  isNextSteps,
  isEditing,
  editingText,
  isUpdating,
  isDeleting,
  onStartEdit,
  onCancelEdit,
  onEditingTextChange,
  onSaveEdit,
  onToggleResolved,
  onDelete,
}: RetrospectiveItemProps) => {
  return (
    <div
      className={`rounded-lg border border-gray-800/80 bg-black/25 p-3 space-y-2 transition ${
        item.isResolved ? "opacity-65" : ""
      }`}
    >
      {isEditing ? (
        <div className="space-y-2">
          <textarea
            value={editingText}
            onChange={(e) => onEditingTextChange(e.target.value)}
            rows={3}
            maxLength={600}
            className="w-full rounded-lg border border-blue-500/50 bg-gray-900 px-2.5 py-1.5 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-blue-400 resize-none"
          />

          <div className="flex items-center justify-end gap-1.5">
            <button
              type="button"
              onClick={onCancelEdit}
              className="px-2 py-1 text-xs rounded-md border border-gray-700 text-gray-300 hover:text-white transition cursor-pointer inline-flex items-center gap-1"
            >
              <FiX className="w-3 h-3" />
              Отмена
            </button>

            <button
              type="button"
              onClick={() => onSaveEdit(item.id)}
              disabled={editingText.trim().length < 2 || isUpdating}
              className="px-2.5 py-1 text-xs rounded-md bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-50 transition cursor-pointer inline-flex items-center gap-1"
            >
              <FiCheck className="w-3 h-3" />
              Сохранить
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-start gap-2">
            {isNextSteps && (
              <button
                type="button"
                onClick={() => onToggleResolved(item)}
                aria-label={
                  item.isResolved
                    ? "Снять отметку выполнения"
                    : "Отметить выполненным"
                }
                className={`mt-0.5 w-4 h-4 rounded border shrink-0 flex items-center justify-center transition cursor-pointer ${
                  item.isResolved
                    ? "bg-emerald-500/20 border-emerald-400 text-emerald-300"
                    : "border-gray-600 hover:border-blue-400"
                }`}
              >
                {item.isResolved && <FiCheck className="w-3 h-3" />}
              </button>
            )}

            <p
              className={`text-xs text-gray-200 leading-relaxed whitespace-pre-wrap break-words w-full ${
                item.isResolved ? "line-through text-gray-500" : ""
              }`}
            >
              {item.content}
            </p>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/[0.04]">
            <div className="flex items-center gap-1.5 min-w-0">
              <UserAvatar
                src={item.author.avatar ?? undefined}
                name={item.author.name}
                size={18}
                className="w-[18px] h-[18px] shrink-0"
              />

              <span className="text-[11px] text-gray-400 truncate">
                {item.author.name}
              </span>

              <span className="text-[10px] text-gray-600 shrink-0">
                {new Date(item.createdAt).toLocaleDateString("ru-RU", {
                  day: "2-digit",
                  month: "2-digit",
                })}
              </span>
            </div>

            {canModify && (
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => onStartEdit(item)}
                  aria-label="Редактировать запись"
                  className="p-1 rounded text-gray-500 hover:text-white hover:bg-white/10 transition cursor-pointer"
                >
                  <FiEdit2 className="w-3 h-3" />
                </button>

                <button
                  type="button"
                  onClick={() => onDelete(item.id)}
                  disabled={isDeleting}
                  aria-label="Удалить запись"
                  className="p-1 rounded text-gray-500 hover:text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
                >
                  <FiTrash2 className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};
