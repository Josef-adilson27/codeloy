import type { Task, TaskAssigneeRef } from "@/api/taskboard/types";

// Утилита: человекочитаемый дедлайн
export const formatDueDate = (due: string | null, isOverdue: boolean) => {
  if (!due) return null;
  const d = new Date(due);
  const today = new Date();
  const diffDays = Math.ceil(
    (d.getTime() - today.setHours(0, 0, 0, 0)) / (1000 * 60 * 60 * 24),
  );

  const dateStr = d.toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "short",
  });

  if (isOverdue)
    return { text: `Просрочено · ${dateStr}`, tone: "red" as const };
  if (diffDays === 0) return { text: "Сегодня", tone: "amber" as const };
  if (diffDays === 1) return { text: "Завтра", tone: "amber" as const };
  if (diffDays < 0) return { text: dateStr, tone: "red" as const };
  return { text: dateStr, tone: "gray" as const };
};

// Возвращает уникальный список исполнителей задачи с фолбэком на старое поле assignee
export const getTaskAssignees = (task: Task): TaskAssigneeRef[] => {
  const source =
    task.assignees && task.assignees.length > 0
      ? task.assignees
      : task.assignee
        ? [task.assignee]
        : [];

  const seen = new Set<string>();
  const unique: TaskAssigneeRef[] = [];
  for (const item of source) {
    const uid = item?.user?.id;
    if (!uid || seen.has(uid)) continue;
    seen.add(uid);
    unique.push(item);
  }
  return unique;
};