import { UserRole } from "@/types/user";

export const MOCK_PROJECT_CHATS: ProjectChat[] = [
  {
    id: 'project_001',
    name: 'Task Manager App',
    description: 'Веб-приложение для управления задачами',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=task-manager',
    lastMessage: 'Анна: Отлично, давайте обсудим архитектуру',
    lastMessageTime: '12:30',
    unreadCount: 3,
    participants: 5,
    maxParticipants: 8,
    status: 'ACTIVE',
    isOnline: true,
  },
  {
    id: 'project_002',
    name: 'E-commerce Platform',
    description: 'Платформа для онлайн-торговли',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=ecommerce',
    lastMessage: 'Иван: Я подготовил PR, проверьте',
    lastMessageTime: '11:45',
    unreadCount: 0,
    participants: 4,
    maxParticipants: 6,
    status: 'ACTIVE',
    isOnline: true,
  },
  {
    id: 'project_003',
    name: 'AI Chatbot',
    description: 'Чат-бот на основе нейросетей',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=ai-chatbot',
    lastMessage: 'Мария: Спасибо за помощь!',
    lastMessageTime: '10:20',
    unreadCount: 1,
    participants: 3,
    maxParticipants: 5,
    status: 'PAUSED',
    isOnline: false,
  },
  {
    id: 'project_004',
    name: 'Analytics Dashboard',
    description: 'Дашборд для бизнес-аналитики',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=analytics',
    lastMessage: 'Дмитрий: Когда созвон?',
    lastMessageTime: '09:15',
    unreadCount: 0,
    participants: 2,
    maxParticipants: 4,
    status: 'ACTIVE',
    isOnline: true,
  },
  {
    id: 'project_005',
    name: 'Mobile App',
    description: 'Мобильное приложение для доставки',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=mobile-app',
    lastMessage: 'Екатерина: Доброе утро!',
    lastMessageTime: '08:00',
    unreadCount: 2,
    participants: 6,
    maxParticipants: 10,
    status: 'ARCHIVED',
    isOnline: false,
  },
];

// ============================================
// 2. СООБЩЕНИЯ ДЛЯ КАЖДОГО ПРОЕКТА
// ============================================
export const MOCK_PROJECT_MESSAGES: ProjectMessage[] = [
  {
    id: 'msg_001',
    content: 'Привет, команда! Начинаем работу над проектом 🚀',
    projectId: 'project_001',
    authorId: 'user_001',
    author: {
      id: 'user_001',
      name: 'Анна Иванова',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anna',
      role: 'TEAMLEAD',
    },
    createdAt: new Date('2025-01-15T09:00:00.000Z'),
    updatedAt: new Date('2025-01-15T09:00:00.000Z'),
  },
  {
    id: 'msg_002',
    content: 'Отлично! Я уже создал репозиторий и настроил CI/CD',
    projectId: 'project_001',
    authorId: 'user_002',
    author: {
      id: 'user_002',
      name: 'Иван Петров',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ivan',
      role: 'DEVELOPER',
    },
    createdAt: new Date('2025-01-15T09:05:00.000Z'),
    updatedAt: new Date('2025-01-15T09:05:00.000Z'),
  },
  {
    id: 'msg_003',
    content: 'Я подготовил макеты в Figma, ссылку прикреплю в задаче',
    projectId: 'project_001',
    authorId: 'user_003',
    author: {
      id: 'user_003',
      name: 'Мария Смирнова',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=maria',
      role: 'MENTOR',
    },
    createdAt: new Date('2025-01-15T09:10:00.000Z'),
    updatedAt: new Date('2025-01-15T09:10:00.000Z'),
  },
  {
    id: 'msg_004',
    content: 'Когда планируем первый созвон?',
    projectId: 'project_001',
    authorId: 'user_002',
    author: {
      id: 'user_002',
      name: 'Иван Петров',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ivan',
      role: 'DEVELOPER',
    },
    createdAt: new Date('2025-01-15T09:15:00.000Z'),
    updatedAt: new Date('2025-01-15T09:15:00.000Z'),
  },
  {
    id: 'msg_005',
    content: 'Давайте завтра в 12:00, обсудим архитектуру',
    projectId: 'project_001',
    authorId: 'user_001',
    author: {
      id: 'user_001',
      name: 'Анна Иванова',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anna',
      role: 'TEAMLEAD',
    },
    createdAt: new Date('2025-01-15T09:20:00.000Z'),
    updatedAt: new Date('2025-01-15T09:20:00.000Z'),
  },
  {
    id: 'msg_006',
    content: 'Я подключил базу данных и настроил Prisma ✅',
    projectId: 'project_001',
    authorId: 'user_004',
    author: {
      id: 'user_004',
      name: 'Дмитрий Козлов',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=dmitry',
      role: 'DEVELOPER',
    },
    createdAt: new Date('2025-01-15T09:25:00.000Z'),
    updatedAt: new Date('2025-01-15T09:25:00.000Z'),
  },
  {
    id: 'msg_007',
    content: 'Отличная работа! Проверю и заапрувлю PR',
    projectId: 'project_001',
    authorId: 'user_001',
    author: {
      id: 'user_001',
      name: 'Анна Иванова',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anna',
      role: 'TEAMLEAD',
    },
    createdAt: new Date('2025-01-15T09:30:00.000Z'),
    updatedAt: new Date('2025-01-15T09:30:00.000Z'),
  },
  {
    id: 'msg_008',
    content: 'Ребята, кто может помочь с настройкой WebSocket?',
    projectId: 'project_001',
    authorId: 'user_003',
    author: {
      id: 'user_003',
      name: 'Мария Смирнова',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=maria',
      role: 'MENTOR',
    },
    createdAt: new Date('2025-01-15T09:35:00.000Z'),
    updatedAt: new Date('2025-01-15T09:35:00.000Z'),
  },
  {
    id: 'msg_009',
    content: 'У меня есть опыт, после созвона помогу разобраться',
    projectId: 'project_001',
    authorId: 'user_005',
    author: {
      id: 'user_005',
      name: 'Екатерина Новикова',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ekaterina',
      role: 'MENTOR',
    },
    createdAt: new Date('2025-01-15T09:40:00.000Z'),
    updatedAt: new Date('2025-01-15T09:40:00.000Z'),
  },
  {
    id: 'msg_010',
    content: 'Документацию по API я уже начал писать, будет готова завтра',
    projectId: 'project_001',
    authorId: 'user_004',
    author: {
      id: 'user_004',
      name: 'Дмитрий Козлов',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=dmitry',
      role: 'DEVELOPER',
    },
    createdAt: new Date('2025-01-15T09:45:00.000Z'),
    updatedAt: new Date('2025-01-15T09:45:00.000Z'),
  },
  {
    id: 'msg_011',
    content: 'Всем привет! Завтра не смогу быть, у меня визит к врачу',
    projectId: 'project_001',
    authorId: 'user_006',
    author: {
      id: 'user_006',
      name: 'Павел Морозов',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=pavel',
      role: 'DEVELOPER',
    },
    createdAt: new Date('2025-01-15T09:50:00.000Z'),
    updatedAt: new Date('2025-01-15T09:50:00.000Z'),
  },
  {
    id: 'msg_012',
    content: 'Хорошо, я запишу встречу и пришлю запись тому, кто пропустит',
    projectId: 'project_001',
    authorId: 'user_002',
    author: {
      id: 'user_002',
      name: 'Иван Петров',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ivan',
      role: 'DEVELOPER',
    },
    createdAt: new Date('2025-01-15T09:55:00.000Z'),
    updatedAt: new Date('2025-01-15T09:55:00.000Z'),
  },
];

// ============================================
// 3. ПРОЕКТЫ С НЕПРОЧИТАННЫМИ (для бейджей)
// ============================================
export const getUnreadCount = (projectId: string): number => {
  const project = MOCK_PROJECT_CHATS.find((p) => p.id === projectId);
  return project?.unreadCount || 0;
};

// ============================================
// 4. ПОЛУЧИТЬ ВСЕ ПРОЕКТЫ-ЧАТЫ
// ============================================
export const getProjectChats = (): ProjectChat[] => {
  return MOCK_PROJECT_CHATS;
};

// ============================================
// 5. ПОЛУЧИТЬ СООБЩЕНИЯ ПРОЕКТА
// ============================================
export const getProjectMessages = (projectId: string): ProjectMessage[] => {
  return MOCK_PROJECT_MESSAGES.filter((message) => message.projectId === projectId);
};

// ============================================
// 6. ПОЛУЧИТЬ АКТИВНЫЕ ПРОЕКТЫ
// ============================================
export const getActiveProjectChats = (): ProjectChat[] => {
  return MOCK_PROJECT_CHATS.filter((p) => p.status === 'ACTIVE');
};

