export const areas: {
  id: string;
  label: string;
}[] = [
  {
    id: "frontend",
    label: "Frontend",
  },
  {
    id: "backend",
    label: "Backend",
  },
  {
    id: "testing",
    label: "Testing",
  },
  {
    id: "devOps",
    label: "DevOps",
  },
  {
    id: "analytics",
    label: "Analytics",
  },
  {
    id: "documentation",
    label: "Documentation",
  },
  {
    id: "security",
    label: "Security",
  },
];



export const tasksStatuses: {
  id: string;
  label: string;
}[] = [
  { id: "backlog", label: "Бэклог" },
  { id: "todo", label: "К выполнению" },
  { id: "in_progress", label: "В работе" },
  { id: "review", label: "На ревью" },
  { id: "completed", label: "Завершённые" },
  { id: "overdue", label: "Просроченные" },
  { id: "deferred", label: "Отложенные" },
];
