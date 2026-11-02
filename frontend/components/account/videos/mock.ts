import { YouTubeVideoResponse } from "@/api/youTube_api/types";

 
export const MOCK_VIDEOS: YouTubeVideoResponse[] = [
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