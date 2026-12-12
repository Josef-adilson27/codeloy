export const VIDEO_TYPES = [
  "MOCK_INTERVIEW",
  "TASK_SOLVING",
  "TUTORIAL",
  "PET_PROJECT",
  "MENTOR_SESSION",
  "TALK",
  "OTHER",
] as const;

export type VideoType = (typeof VIDEO_TYPES)[number];
export type VideoFilterValue = "ALL" | VideoType;

export const VIDEO_TYPE_LABELS: Record<VideoType, string> = {
  MOCK_INTERVIEW: "Mock-интервью",
  TASK_SOLVING: "Разборы",
  TUTORIAL: "Туториалы",
  PET_PROJECT: "Проекты",
  MENTOR_SESSION: "Менторство",
  TALK: "Выступления",
  OTHER: "Другое",
};


export const VIDEO_TYPE_OPTIONS: {
  value: string;
  label: string;
}[] = Object.entries(VIDEO_TYPE_LABELS).map(
  ([value, label]) => ({
    value,
    label,
  }),
);

export const VIDEO_TYPE_COLORS: Record<VideoType, string> = {
  MOCK_INTERVIEW: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  TASK_SOLVING: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  TUTORIAL: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  PET_PROJECT: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  MENTOR_SESSION: "bg-pink-500/20 text-pink-300 border-pink-500/30",
  TALK: "bg-orange-500/20 text-orange-300 border-orange-500/30",
  OTHER: "bg-gray-700/60 text-gray-300 border-gray-600/50",
};