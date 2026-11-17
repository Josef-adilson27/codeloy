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