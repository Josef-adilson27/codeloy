// utils/chat.utils.ts
export const getRoleBadge = (role: string) => {
  const badges = {
    developer: 'bg-blue-500/20 text-blue-400',
    teamlead: 'bg-purple-500/20 text-purple-400',
    mentor: 'bg-emerald-500/20 text-emerald-400',
  };
  return badges[role as keyof typeof badges] || badges.developer;
};

export const getRoleLabel = (role: string) => {
  const labels = {
    developer: 'Разраб',
    teamlead: 'Тимлид',
    mentor: 'Ментор',
  };
  return labels[role as keyof typeof labels] || role;
};