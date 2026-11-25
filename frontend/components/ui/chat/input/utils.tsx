export const getRoleBadge = (role: string) => {
  const badges = {
    developer: "bg-blue-500/20 text-blue-400",
    teamlead: "bg-purple-500/20 text-purple-400",
    mentor: "bg-emerald-500/20 text-emerald-400",
  };
  return badges[role.toLowerCase() as keyof typeof badges] || badges.developer;
};

export const getRoleLabel = (role?: string): string | null => {
  switch (role) {
    case "TEAMLEAD":
      return "Тимлид";
    case "DEVELOPER":
      return "Разработчик";
    case "MENTOR":
      return "Ментор";
    case "ADMIN":
      return "Админ";
    default:
      return role ?? null;
  }
};

export const ROLE_BADGE_CLASS: Record<string, string> = {
  TEAMLEAD: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  MENTOR: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  ADMIN: "bg-red-500/15 text-red-300 border-red-500/30",
  DEVELOPER: "bg-blue-500/15 text-blue-300 border-blue-500/30",
};

export const getRoleBadgeClass = (role?: string) =>
  ROLE_BADGE_CLASS[role ?? ""] ?? ROLE_BADGE_CLASS.DEVELOPER;

/** Возвращает ключ дня (YYYY-MM-DD) в локальной зоне */
export const getDayKey = (date: Date | string): string => {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export const formatFileSize = (bytes?: number | null): string => {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export const formatChatItemTime = (date: string | Date): string => {
  const d = new Date(date);
  const now = new Date();
  const isToday = d.toDateString() === now.toDateString();
  if (isToday) {
    return d.toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  return d.toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit" });
};

export const truncateText = (text: string, max = 40): string =>
  text.length > max ? text.slice(0, max) + "…" : text;
