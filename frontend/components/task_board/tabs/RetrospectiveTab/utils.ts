 export const getWeekStartIso = (date: Date): string => {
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

export const shiftWeekIso = (
  weekStartIso: string,
  deltaWeeks: number,
): string => {
  const [y, m, d] = weekStartIso.split("-").map(Number);
  const base = new Date(y, m - 1, d);
  base.setDate(base.getDate() + deltaWeeks * 7);
  return getWeekStartIso(base);
};

export const formatWeekRange = (weekStartIso: string): string => {
  const [y, m, d] = weekStartIso.split("-").map(Number);
  const start = new Date(y, m - 1, d);
  const end = new Date(y, m - 1, d + 6);
  const startStr = start.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "short",
  });
  const endStr = end.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  return `${startStr} — ${endStr}`;
};


