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

// Раньше назывался VIDEO_TYPES и не содержал OTHER
export const VIDEO_TYPE_LABELS: Record<VideoType, string> = {
  MOCK_INTERVIEW: "🎤 Mock-интервью",
  TASK_SOLVING: "🧩 Разборы",
  TUTORIAL: "📚 Туториалы",
  PET_PROJECT: "💡 Проекты",
  MENTOR_SESSION: "🎓 Менторство",
  TALK: "🗣️ Выступления",
  OTHER: "📁 Другое",
};

export const VIDEO_TYPE_COLORS: Record<VideoType, string> = {
  MOCK_INTERVIEW: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  TASK_SOLVING: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  TUTORIAL: "bg-green-500/20 text-green-400 border-green-500/30",
  PET_PROJECT: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  MENTOR_SESSION: "bg-pink-500/20 text-pink-400 border-pink-500/30",
  TALK: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  OTHER: "bg-gray-500/20 text-gray-400 border-gray-500/30",
};