// components/profile/UserVideos.tsx
'use client';

import { useState } from 'react';
import { 
  FaCirclePlay, 
  FaEye, 
  FaCalendar, 
  FaClock,
  FaThumbsUp,
  FaComment,
  FaYoutube,
} from 'react-icons/fa6';

// ============================================
// ТИПЫ
// ============================================
type VideoType = 
  | 'MOCK_INTERVIEW'
  | 'TASK_SOLVING'
  | 'TUTORIAL'
  | 'PET_PROJECT'
  | 'MENTOR_SESSION'
  | 'TALK'
  | 'OTHER';

type UserVideo = {
  id: string;
  youtubeId: string;
  title: string;
  description: string;
  thumbnail: string;
  duration: number; // в секундах
  videoType: VideoType;
  viewsCount: number;
  likesCount: number;
  commentsCount: number;
  createdAt: string;
  tags: string[];
};

// ============================================
// МОКОВЫЕ ДАННЫЕ
// ============================================
const MOCK_VIDEOS: UserVideo[] = [
  {
    id: '1',
    youtubeId: 'dQw4w9WgXcQ',
    title: 'Mock-интервью на Frontend Middle: React, TypeScript, алгоритмы',
    description: 'Полное тренировочное собеседование на позицию Frontend Middle. Разбираем вопросы по React, TypeScript, CSS и алгоритмам.',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    duration: 2732, // 45:32
    videoType: 'MOCK_INTERVIEW',
    viewsCount: 1245,
    likesCount: 89,
    commentsCount: 34,
    createdAt: '2025-01-15T10:00:00Z',
    tags: ['react', 'typescript', 'interview'],
  },
  {
    id: '2',
    youtubeId: 'dQw4w9WgXcQ',
    title: 'Разбор задачи: LRU-кеш на TypeScript за 15 минут',
    description: 'Пошаговый разбор классической задачи с собеседований — реализация LRU-кеша.',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
    duration: 920, // 15:20
    videoType: 'TASK_SOLVING',
    viewsCount: 567,
    likesCount: 34,
    commentsCount: 12,
    createdAt: '2025-01-10T14:30:00Z',
    tags: ['algorithms', 'typescript'],
  },
  {
    id: '3',
    youtubeId: 'dQw4w9WgXcQ',
    title: 'Делаю JWT-аутентификацию с нуля на NestJS',
    description: 'Полный гайд по настройке JWT-аутентификации в NestJS с refresh-токенами и cookies.',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg',
    duration: 1845, // 30:45
    videoType: 'TUTORIAL',
    viewsCount: 3204,
    likesCount: 245,
    commentsCount: 78,
    createdAt: '2025-01-05T09:00:00Z',
    tags: ['nestjs', 'jwt', 'auth'],
  },
  {
    id: '4',
    youtubeId: 'dQw4w9WgXcQ',
    title: 'Мой бот для школьных библиотек — презентация проекта',
    description: 'Рассказываю о пет-проекте: Telegram-бот, который помогает библиотекарям выдавать книги за 10 секунд.',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
    duration: 720, // 12:00
    videoType: 'PET_PROJECT',
    viewsCount: 892,
    likesCount: 67,
    commentsCount: 23,
    createdAt: '2024-12-28T16:00:00Z',
    tags: ['python', 'telegram', 'bot'],
  },
  {
    id: '5',
    youtubeId: 'dQw4w9WgXcQ',
    title: 'Разбор кода джуна: типичные ошибки в React',
    description: 'Фрагмент менторской сессии — разбираем код джуна и находим типичные ошибки.',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    duration: 1520, // 25:20
    videoType: 'MENTOR_SESSION',
    viewsCount: 1567,
    likesCount: 123,
    commentsCount: 45,
    createdAt: '2024-12-20T11:00:00Z',
    tags: ['react', 'mentoring', 'code-review'],
  },
  {
    id: '6',
    youtubeId: 'dQw4w9WgXcQ',
    title: 'Доклад на DevFest: Redis для высоконагруженных систем',
    description: 'Мой доклад на конференции DevFest 2024 про использование Redis в высоконагруженных проектах.',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
    duration: 2100, // 35:00
    videoType: 'TALK',
    viewsCount: 4521,
    likesCount: 312,
    commentsCount: 89,
    createdAt: '2024-12-15T13:00:00Z',
    tags: ['redis', 'performance', 'devfest'],
  },
];

// ============================================
// КОНСТАНТЫ
// ============================================
const VIDEO_TYPES: Record<string, string> = {
  ALL: 'Все',
  MOCK_INTERVIEW: '🎤 Mock-интервью',
  TASK_SOLVING: '🧩 Разборы',
  TUTORIAL: '📚 Туториалы',
  PET_PROJECT: '💡 Проекты',
  MENTOR_SESSION: '🎓 Менторство',
  TALK: '🗣️ Выступления',
};

const VIDEO_TYPE_COLORS: Record<string, string> = {
  MOCK_INTERVIEW: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  TASK_SOLVING: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  TUTORIAL: 'bg-green-500/20 text-green-400 border-green-500/30',
  PET_PROJECT: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  MENTOR_SESSION: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
  TALK: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  OTHER: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
};

// ============================================
// УТИЛИТЫ
// ============================================
function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) {
    return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function formatViews(count: number): string {
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`;
  if (count >= 1_000) return `${(count / 1_000).toFixed(1)}K`;
  return count.toString();
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

// ============================================
// КОМПОНЕНТ
// ============================================
export const UserVideos = () => {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [activeVideo, setActiveVideo] = useState<UserVideo | null>(null);

  // 👇 Используем моковые данные вместо хука
  const videos = MOCK_VIDEOS;
  const isLoading = false;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-500 border-t-transparent" />
      </div>
    );
  }

  if (!videos || videos.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>Пользователь пока не добавил видео</p>
      </div>
    );
  }

  const filteredVideos =
    activeFilter === 'ALL'
      ? videos
      : videos.filter((v) => v.videoType === activeFilter);

  // Общая статистика
  const totalViews = videos.reduce((sum, v) => sum + v.viewsCount, 0);
  const totalLikes = videos.reduce((sum, v) => sum + v.likesCount, 0);

  return (
    <div className="space-y-4">
      {/* Заголовок */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          🎥 Видео и выступления
          <span className="text-sm text-gray-500">({videos.length})</span>
        </h3>

        <div className="flex items-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <FaEye className="w-3 h-3" />
            {formatViews(totalViews)} просмотров
          </span>
          <span className="flex items-center gap-1">
            <FaThumbsUp className="w-3 h-3" />
            {formatViews(totalLikes)} лайков
          </span>
        </div>
      </div>

      {/* Фильтры */}
      <div className="flex flex-wrap gap-2">
        {Object.entries(VIDEO_TYPES).map(([key, label]) => {
          const count =
            key === 'ALL'
              ? videos.length
              : videos.filter((v) => v.videoType === key).length;

          if (key !== 'ALL' && count === 0) return null;

          return (
            <button
              key={key}
              onClick={() => setActiveFilter(key)}
              className={`px-3 py-1.5 rounded-lg text-sm transition flex items-center gap-1.5 ${
                activeFilter === key
                  ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                  : 'bg-gray-800/50 text-gray-400 border border-gray-700 hover:text-white hover:border-gray-600'
              }`}
            >
              {label}
              <span className="text-xs opacity-70">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Сетка видео */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredVideos.map((video) => (
          <div
            key={video.id}
            onClick={() => setActiveVideo(video)}
            className="group bg-gray-800/30 border border-gray-700/30 rounded-xl overflow-hidden hover:border-blue-500/50 transition cursor-pointer hover:-translate-y-0.5"
          >
            {/* Превью */}
            <div className="relative aspect-video bg-gray-900">
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback, если превью не загрузилось
                  (e.target as HTMLImageElement).src =
                    'https://via.placeholder.com/480x270/1a1a2e/6366f1?text=Video';
                }}
              />

              {/* Оверлей при наведении */}
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center shadow-lg shadow-red-600/50">
                  <FaCirclePlay className="w-6 h-6 text-white ml-1" />
                </div>
              </div>

              {/* Длительность */}
              {video.duration && (
                <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-black/80 rounded text-xs text-white font-medium flex items-center gap-1">
                  <FaClock className="w-2.5 h-2.5" />
                  {formatDuration(video.duration)}
                </div>
              )}

              {/* Тип видео */}
              <div
                className={`absolute top-2 left-2 px-2 py-0.5 rounded text-xs font-medium border ${
                  VIDEO_TYPE_COLORS[video.videoType] || VIDEO_TYPE_COLORS.OTHER
                }`}
              >
                {VIDEO_TYPES[video.videoType]}
              </div>

              {/* Источник */}
              <div className="absolute top-2 right-2 p-1.5 bg-black/60 rounded">
                <FaYoutube className="w-3.5 h-3.5 text-red-500" />
              </div>
            </div>

            {/* Инфо */}
            <div className="p-3 space-y-2">
              <h4 className="text-sm font-medium text-white line-clamp-2 leading-snug">
                {video.title}
              </h4>

              {video.description && (
                <p className="text-xs text-gray-500 line-clamp-1">
                  {video.description}
                </p>
              )}

              {/* Теги */}
              {video.tags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {video.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-1.5 py-0.5 bg-gray-700/30 rounded text-xs text-gray-500"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Метрики */}
              <div className="flex items-center gap-3 text-xs text-gray-500 pt-1 border-t border-gray-700/30">
                <span className="flex items-center gap-1">
                  <FaEye className="w-3 h-3" />
                  {formatViews(video.viewsCount)}
                </span>
                <span className="flex items-center gap-1">
                  <FaThumbsUp className="w-3 h-3" />
                  {formatViews(video.likesCount)}
                </span>
                <span className="flex items-center gap-1">
                  <FaComment className="w-3 h-3" />
                  {video.commentsCount}
                </span>
                <span className="flex items-center gap-1 ml-auto">
                  <FaCalendar className="w-3 h-3" />
                  {formatDate(video.createdAt)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Модалка с видео */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="max-w-4xl w-full bg-gray-900 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Плеер */}
            <div className="aspect-video bg-black">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Инфо */}
            <div className="p-5 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-semibold text-white flex-1">
                  {activeVideo.title}
                </h3>
                <button
                  onClick={() => setActiveVideo(null)}
                  className="text-gray-500 hover:text-white transition text-xl leading-none"
                >
                  ✕
                </button>
              </div>

              {activeVideo.description && (
                <p className="text-sm text-gray-400">
                  {activeVideo.description}
                </p>
              )}

              {/* Метрики */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 pt-2 border-t border-gray-700/30">
                <span className="flex items-center gap-1.5">
                  <FaEye className="w-4 h-4" />
                  {activeVideo.viewsCount.toLocaleString('ru-RU')} просмотров
                </span>
                <span className="flex items-center gap-1.5">
                  <FaThumbsUp className="w-4 h-4" />
                  {activeVideo.likesCount} лайков
                </span>
                <span className="flex items-center gap-1.5">
                  <FaComment className="w-4 h-4" />
                  {activeVideo.commentsCount} комментариев
                </span>
                <span className="flex items-center gap-1.5">
                  <FaCalendar className="w-4 h-4" />
                  {formatDate(activeVideo.createdAt)}
                </span>
              </div>

              {/* Теги */}
              {activeVideo.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {activeVideo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-blue-500/10 border border-blue-500/20 rounded text-xs text-blue-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};