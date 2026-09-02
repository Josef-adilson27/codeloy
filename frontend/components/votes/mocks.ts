export type BountyStatus = "OPEN" | "PICKED" | "CLOSED";

interface BountyAuthor {
  id: string;
  name: string;
  avatar: string;
  role: "DEVELOPER" | "TEAMLEAD" | "MENTOR";
}

export interface Bounty {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  votes: number;
  status: BountyStatus;
  author: BountyAuthor;
  participants: BountyAuthor[];
  createdAt: string;
  isVotedByCurrentUser: boolean;
  votersCount: number;
}

export const MOCK_BOUNTIES: Bounty[] = [
  {
    id: "1",
    title: "Telegram Bot для управления задачами",
    description:
      "Бот для автоматизации уведомлений о дедлайнах и статусах задач. Интеграция с проектами платформы.",
    techStack: ["Python", "aiogram", "PostgreSQL", "Redis"],
    votes: 14,
    status: "OPEN",
    author: {
      id: "user_001",
      name: "Анна Иванова",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=anna",
      role: "DEVELOPER",
    },
    participants: [
      {
        id: "user_002",
        name: "Иван Петров",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ivan",
        role: "DEVELOPER",
      },
      {
        id: "user_003",
        name: "Мария Смирнова",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=maria",
        role: "MENTOR",
      },
      {
        id: "user_004",
        name: "Дмитрий Козлов",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=dmitry",
        role: "DEVELOPER",
      },
      {
        id: "user_005",
        name: "Екатерина Новикова",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ekaterina",
        role: "TEAMLEAD",
      },
      {
        id: "user_006",
        name: "Павел Морозов",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=pavel",
        role: "DEVELOPER",
      },
      {
        id: "user_007",
        name: "Ольга Соколова",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=olga",
        role: "DEVELOPER",
      },
    ],
    createdAt: "2025-01-15T10:00:00Z",
    isVotedByCurrentUser: false,
    votersCount: 8,
  },
  {
    id: "2",
    title: "E-commerce платформа на Next.js",
    description:
      "Полноценный интернет-магазин с корзиной, оплатой через T-Bank и админ-панелью.",
    techStack: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL", "Prisma"],
    votes: 9,
    status: "OPEN",
    author: {
      id: "user_002",
      name: "Иван Петров",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ivan",
      role: "DEVELOPER",
    },
    participants: [
      {
        id: "user_001",
        name: "Анна Иванова",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=anna",
        role: "DEVELOPER",
      },
      {
        id: "user_003",
        name: "Мария Смирнова",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=maria",
        role: "MENTOR",
      },
      {
        id: "user_008",
        name: "Алексей Соколов",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alexey",
        role: "DEVELOPER",
      },
    ],
    createdAt: "2025-01-14T14:30:00Z",
    isVotedByCurrentUser: false,
    votersCount: 5,
  },
  {
    id: "3",
    title: "AI-ассистент для кода",
    description:
      "Расширение для VS Code с автодополнением на основе локальной LLM. Помощь джунам с написанием кода.",
    techStack: ["Python", "PyTorch", "TypeScript", "VS Code API"],
    votes: 7,
    status: "OPEN",
    author: {
      id: "user_003",
      name: "Мария Смирнова",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=maria",
      role: "MENTOR",
    },
    participants: [
      {
        id: "user_001",
        name: "Анна Иванова",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=anna",
        role: "DEVELOPER",
      },
      {
        id: "user_009",
        name: "Сергей Волков",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sergey",
        role: "DEVELOPER",
      },
    ],
    createdAt: "2025-01-16T09:15:00Z",
    isVotedByCurrentUser: false,
    votersCount: 4,
  },
];