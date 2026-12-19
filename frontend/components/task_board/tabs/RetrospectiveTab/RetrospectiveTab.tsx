"use client";

import { useMemo, useState } from "react";
import {
  FiCalendar,
  FiCheck,
  FiCheckCircle,
  FiChevronLeft,
  FiChevronRight,
  FiEdit2,
  FiPlus,
  FiSun,
  FiThumbsUp,
  FiTrash2,
  FiX,
} from "react-icons/fi";
import {
  useCreateRetroItem,
  useDeleteRetroItem,
  useTaskRetrospective,
  useUpdateRetroItem,
} from "@/api/taskboard/taskboard.hooks";
import type { RetroItem, RetrospectiveCategory } from "@/api/taskboard/types";
import PrimaryComboBox, {
  type Option,
} from "@/components/ui/selects/PrimaryComboBox";

import { RetrospectiveHeader } from "./RetrospectiveHeader";
import { RetrospectiveColumn } from "./RetrospectiveColumn";
import { formatWeekRange } from "./utils";

const getWeekStartIso = (date: Date): string => {
  const day = date.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  const monday = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate() + diff,
  );
  const y = monday.getFullYear();
  const m = String(monday.getMonth() + 1).padStart(2, "0");
  const d = String(monday.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};





interface RetroColumnConfig {
  category: RetrospectiveCategory;
  title: string;
  subtitle: string;
  placeholder: string;
  icon: React.ComponentType<{ className?: string }>;
  borderClass: string;
  headerBgClass: string;
  accentTextClass: string;
  buttonClass: string;
}

export const RETRO_COLUMNS: readonly RetroColumnConfig[] = [
  {
    category: "WENT_WELL",
    title: "Что было хорошо",
    subtitle: "Удачные решения, победы и то, что стоит сохранить",
    placeholder: "Например: быстро закрыли API авторизации...",
    icon: FiThumbsUp,
    borderClass: "border-emerald-500/25",
    headerBgClass: "bg-emerald-500/10",
    accentTextClass: "text-emerald-300",
    buttonClass:
      "bg-emerald-600/80 hover:bg-emerald-500 text-white border-emerald-500/40",
  },
  {
    category: "WILL_BE_GOOD",
    title: "Что будет хорошо",
    subtitle: "Идеи, улучшения и возможности на следующую неделю",
    placeholder: "Например: добавить общие тесты перед релизом...",
    icon: FiSun,
    borderClass: "border-amber-500/25",
    headerBgClass: "bg-amber-500/10",
    accentTextClass: "text-amber-300",
    buttonClass:
      "bg-amber-600/80 hover:bg-amber-500 text-white border-amber-500/40",
  },
  {
    category: "NEXT_STEPS",
    title: "Что делаем дальше",
    subtitle: "Конкретные договорённости и действия команды",
    placeholder: "Например: согласовать макеты с дизайнером до среды...",
    icon: FiCheckCircle,
    borderClass: "border-blue-500/25",
    headerBgClass: "bg-blue-500/10",
    accentTextClass: "text-blue-300",
    buttonClass:
      "bg-blue-600/80 hover:bg-blue-500 text-white border-blue-500/40",
  },
];

interface RetrospectiveTabProps {
  projectId: string;
  currentUserId: string;
  isProjectTeamlead: boolean;
}


export const RetrospectiveTab = ({
  projectId,
  currentUserId,
  isProjectTeamlead,
}: RetrospectiveTabProps) => {
  const currentWeekIso = useMemo(() => getWeekStartIso(new Date()), []);

  const [selectedWeek, setSelectedWeek] = useState<string>(currentWeekIso);

  const [drafts, setDrafts] = useState<Record<RetrospectiveCategory, string>>({
    WENT_WELL: "",
    WILL_BE_GOOD: "",
    NEXT_STEPS: "",
  });

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState("");

  const { data, isLoading, isError, refetch } = useTaskRetrospective(
    projectId,
    selectedWeek,
  );

  const createMutation = useCreateRetroItem(projectId, selectedWeek);
  const updateMutation = useUpdateRetroItem(projectId, selectedWeek);
  const deleteMutation = useDeleteRetroItem(projectId, selectedWeek);

  const itemsByCategory = useMemo(() => {
    const grouped: Record<RetrospectiveCategory, RetroItem[]> = {
      WENT_WELL: [],
      WILL_BE_GOOD: [],
      NEXT_STEPS: [],
    };

    for (const item of data?.items ?? []) {
      grouped[item.category].push(item);
    }

    return grouped;
  }, [data?.items]);

  const weekOptions = useMemo<Option[]>(() => {
    const map = new Map<string, number>();

    map.set(currentWeekIso, 0);
    map.set(selectedWeek, 0);

    for (const week of data?.availableWeeks ?? []) {
      map.set(week.weekStart, week.count);
    }

    return Array.from(map.entries())
      .sort((a, b) => b[0].localeCompare(a[0]))
      .map(([week, count]) => ({
        value: week,
        label:
          week === currentWeekIso
            ? `Текущая · ${formatWeekRange(week)}${count > 0 ? ` (${count})` : ""}`
            : `${formatWeekRange(week)}${count > 0 ? ` (${count})` : ""}`,
      }));
  }, [currentWeekIso, selectedWeek, data?.availableWeeks]);

  const handleAdd = (category: RetrospectiveCategory) => {
    const content = drafts[category].trim();
    if (content.length < 2) return;

    createMutation.mutate(
      { weekStart: selectedWeek, category, content },
      {
        onSuccess: () => {
          setDrafts((prev) => ({ ...prev, [category]: "" }));
        },
      },
    );
  };

  const startEdit = (item: RetroItem) => {
    setEditingId(item.id);
    setEditingText(item.content);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText("");
  };

  const saveEdit = (itemId: string) => {
    const trimmed = editingText.trim();
    if (trimmed.length < 2) return;

    updateMutation.mutate(
      { itemId, payload: { content: trimmed } },
      { onSuccess: cancelEdit },
    );
  };

  const toggleResolved = (item: RetroItem) => {
    updateMutation.mutate({
      itemId: item.id,
      payload: { isResolved: !item.isResolved },
    });
  };

  return (
    <div className="p-5 max-sm:p-3 space-y-5">
      <RetrospectiveHeader
        selectedWeek={selectedWeek}
        currentWeekIso={currentWeekIso}
        weekOptions={weekOptions}
        onWeekChange={setSelectedWeek}
      />

      {isError && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 flex items-center justify-between gap-3 text-sm text-rose-200">
          <span>
            Не удалось загрузить ретроспективу за выбранную неделю.
          </span>

          <button
            type="button"
            onClick={() => refetch()}
            className="px-3 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-xs font-medium cursor-pointer transition"
          >
            Повторить
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {RETRO_COLUMNS.map((column) => (
          <RetrospectiveColumn
            key={column.category}
            column={column}
            items={itemsByCategory[column.category]}
            isLoading={isLoading}
            currentUserId={currentUserId}
            isProjectTeamlead={isProjectTeamlead}
            editingId={editingId}
            editingText={editingText}
            drafts={drafts}
            isUpdating={updateMutation.isPending}
            isDeleting={deleteMutation.isPending}
            isCreating={createMutation.isPending}
            onStartEdit={startEdit}
            onCancelEdit={cancelEdit}
            onEditingTextChange={setEditingText}
            onSaveEdit={saveEdit}
            onToggleResolved={toggleResolved}
            onDelete={(id) => deleteMutation.mutate(id)}
            onDraftChange={(category, value) =>
              setDrafts((prev) => ({ ...prev, [category]: value }))
            }
            onAdd={handleAdd}
          />
        ))}
      </div>
    </div>
  );
};
