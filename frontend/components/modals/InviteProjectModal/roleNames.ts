const ROLE_NAMES: Record<string, string> = {
  frontend: "Frontend разработчик",
  backend: "Backend разработчик",
  fullstack: "Fullstack разработчик",
  designer: "Дизайнер",
  qa: "QA инженер",
  devops: "DevOps",
  analyst: "Аналитик",
  teamlead: "Тимлид",
  mentor: "Ментор",
  developer: "Разработчик",
};

export const getRoleDisplayName = (position: string): string =>
  ROLE_NAMES[position] || position.charAt(0).toUpperCase() + position.slice(1);