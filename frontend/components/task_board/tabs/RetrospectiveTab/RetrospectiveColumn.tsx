import { RetroItem, RetrospectiveCategory } from "@/api/taskboard/types";
import { RetrospectiveItem } from "./RetrospectiveItem";
import { RetrospectiveAddForm } from "./RetrospectiveAddForm";
import { RETRO_COLUMNS } from "./RetrospectiveTab";

interface RetrospectiveColumnProps {
  column: (typeof RETRO_COLUMNS)[number];
  items: RetroItem[];
  isLoading: boolean;
  currentUserId: string;
  isProjectTeamlead: boolean;
  editingId: string | null;
  editingText: string;
  drafts: Record<RetrospectiveCategory, string>;
  isUpdating: boolean;
  isDeleting: boolean;
  isCreating: boolean;
  onStartEdit: (item: RetroItem) => void;
  onCancelEdit: () => void;
  onEditingTextChange: (value: string) => void;
  onSaveEdit: (id: string) => void;
  onToggleResolved: (item: RetroItem) => void;
  onDelete: (id: string) => void;
  onDraftChange: (category: RetrospectiveCategory, value: string) => void;
  onAdd: (category: RetrospectiveCategory) => void;
}

export const RetrospectiveColumn = ({
  column,
  items,
  isLoading,
  currentUserId,
  isProjectTeamlead,
  editingId,
  editingText,
  drafts,
  isUpdating,
  isDeleting,
  isCreating,
  onStartEdit,
  onCancelEdit,
  onEditingTextChange,
  onSaveEdit,
  onToggleResolved,
  onDelete,
  onDraftChange,
  onAdd,
}: RetrospectiveColumnProps) => {
  const Icon = column.icon;
  const isNextSteps = column.category === "NEXT_STEPS";

  return (
    <section
      className={`rounded-xl border ${column.borderClass} bg-gray-900/40 overflow-hidden flex flex-col`}
    >
      <div
        className={`px-4 py-3 border-b border-gray-800/70 ${column.headerBgClass}`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Icon className={`w-4 h-4 shrink-0 ${column.accentTextClass}`} />

            <h4
              className={`text-sm font-semibold truncate ${column.accentTextClass}`}
            >
              {column.title}
            </h4>
          </div>

          <span className="text-xs text-gray-400 tabular-nums shrink-0">
            {items.length}
          </span>
        </div>

        <p className="text-[11px] text-gray-400 mt-1">
          {column.subtitle}
        </p>
      </div>

      <div className="p-3 flex-1 space-y-2.5 min-h-[160px] max-h-100 overflow-scroll">
        {isLoading ? (
          <div className="space-y-2">
            <div className="h-16 rounded-lg bg-gray-800/40 animate-pulse" />
            <div className="h-16 rounded-lg bg-gray-800/40 animate-pulse" />
          </div>
        ) : items.length === 0 ? (
          <div className="py-8 text-center text-xs text-gray-500">
            Записей пока нет
          </div>
        ) : (
          items.map((item) => (
            <RetrospectiveItem
              key={item.id}
              item={item}
              canModify={
                item.authorId === currentUserId || isProjectTeamlead
              }
              isNextSteps={isNextSteps}
              isEditing={editingId === item.id}
              editingText={editingText}
              isUpdating={isUpdating}
              isDeleting={isDeleting}
              onStartEdit={onStartEdit}
              onCancelEdit={onCancelEdit}
              onEditingTextChange={onEditingTextChange}
              onSaveEdit={onSaveEdit}
              onToggleResolved={onToggleResolved}
              onDelete={onDelete}
            />
          ))
        )}
      </div>

      <RetrospectiveAddForm
        value={drafts[column.category]}
        placeholder={column.placeholder}
        isLoading={isCreating}
        onChange={(value) => onDraftChange(column.category, value)}
        onSubmit={() => onAdd(column.category)}
      />
    </section>
  );
};
