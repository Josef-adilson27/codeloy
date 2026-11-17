import { TaskStatus } from "@/api/taskboard/types";

export const TASK_STATUS_ORDER: Record<TaskStatus, number> = {
  BACKLOG: 1,
  TODO: 2,
  IN_PROGRESS: 3,
  REVIEW: 4,
  COMPLETED: 5,
  OVERDUE: 6,
  DEFERRED: 7,
};

export const statusBorder: Record<TaskStatus, string> = {


  // ⚪ Бэклог — нейтральный, «спящий»
  BACKLOG: 'border-gray-800/60 hover:border-gray-500/80',

  // 🔵 Todo — готово к работе, но ещё не начато
  TODO: 'border-sky-500/40 hover:border-sky-400/80',

  // 🟡 В работе — активное действие, внимание
  IN_PROGRESS: 'border-amber-900/50 hover:border-amber-400',

  // 🟣 На ревью — ожидание проверки, «фиолетовый»
  REVIEW: 'border-violet-500/50 hover:border-violet-400',

  // 🟢 Завершено — успех, спокойствие
  COMPLETED: 'border-emerald-500/50 hover:border-emerald-400',

  // 🔴 Просрочено — тревога, срочность
  OVERDUE: 'border-rose-500/60 hover:border-rose-400',

  // 🟠 Отложено — «заморожено», тёплый акцент
  DEFERRED: 'border-orange-500/40 hover:border-orange-400/80',
};
export const dueToneClass = {
  red: "text-red-400 bg-red-500/10 border-red-500/30",
  amber: "text-amber-400 bg-amber-500/10 border-amber-500/30",
  gray: "text-gray-400 bg-gray-800/50 border-gray-700/40",
};


