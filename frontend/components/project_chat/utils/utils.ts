// utils/chat.utils.ts
export const getRoleBadge = (role: string) => {
  const badges = {
    developer: "bg-blue-500/20 text-blue-400",
    teamlead: "bg-purple-500/20 text-purple-400",
    mentor: "bg-emerald-500/20 text-emerald-400",
  };
  return badges[role as keyof typeof badges] || badges.developer;
};

export const getRoleLabel = (role: string) => {
  const labels = {
    developer: "Разраб",
    teamlead: "Тимлид",
    mentor: "Ментор",
  };
  return labels[role as keyof typeof labels] || role;
};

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
