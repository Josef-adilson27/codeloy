import { UserRole } from "@/api/auth/types";

const ROLE_META: Record<UserRole, { label: string; textClass: string }> = {
  DEVELOPER: {
    label: "Разработчик",
    textClass: "text-sky-400",
  },
  TEAMLEAD: {
    label: "Тимлид",
    textClass: "text-purple-400",
  },
  MENTOR: {
    label: "Ментор",
    textClass: "text-emerald-400",
  },
  ADMIN: {
    label: "Администратор",
    textClass: "text-amber-400",
  },
};

export function RoleBadge({ role }: { role: UserRole }) {
  const meta = ROLE_META[role] ?? ROLE_META.DEVELOPER;
  return (
    <span className={`text-xs font-medium whitespace-nowrap ${meta.textClass}`}>
      {meta.label}
    </span>
  );
}

export default RoleBadge;