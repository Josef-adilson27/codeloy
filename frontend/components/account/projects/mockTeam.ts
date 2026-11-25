import { DeveloperProjectsDetails, MentorProjectsDetails, TeamleadProjectsDetails } from "@/api/auth/types";


export const MOCK_TEAMLEAD_PROJECT_DETAILS_COMPLETED: TeamleadProjectsDetails = {
  // Данные проекта
  teamlead_ProjectId: 2,
  teamlead_ProjectName: 'E-Commerce Platform',
  teamlead_ProjectDescription:
    'Платформа для онлайн-торговли с микросервисной архитектурой и интеграцией платежных систем.',
  teamlead_ProjectLevel: 'SENIOR',
  teamlead_ProjectStatus: 'COMPLETED',
  teamlead_ProjectGitHubUrl: 'https://github.com/teamup/ecommerce',
  teamlead_ProjectLiveUrl: 'https://ecommerce.teamup.dev',
  teamlead_ProjectTeamSize: 8,
  teamlead_ProjectTasksCount: 56,
  teamlead_ProjectTasksCompleted: 56,

  // Оценка от ментора
  teamlead_ProjectMentorMark: 4.9,
  teamlead_ProjectMentorReview: {
    mark: 4.9,
    content: 'Отличная работа! Проект сдан в срок, команда показала высокий уровень. Тимлид отлично справился с распределением задач.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mentor2',
    name: 'Елена Петрова',
    role: 'MENTOR',
    rating: 5.0,
  },

  // Отзывы от команды
  teamlead_ProjectTeamReviews: [
    {
      mark: 5.0,
      content: 'Работать с этим тимлидом — одно удовольствие. Всегда четкие задачи и поддержка.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=dev4',
      name: 'Сергей Николаев',
      role: 'DEVELOPER',
      rating: 4.9,
    },
    {
      mark: 4.7,
      content: 'Хорошо организовал работу, но иногда затягивал с ревью. В целом отлично!',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=dev5',
      name: 'Ольга Соколова',
      role: 'DEVELOPER',
      rating: 4.6,
    },
  ],
  teamlead_ProjectTeamMark: 4.8,

  // Метрики управления
  teamlead_ProjectTotalCheckedPR: 78,
  teamlead_ProjectCodeReviewsDone: 95,
  teamlead_ProjectCompletionRate: 100,
  teamlead_ProjectTotalPRsChecked: 78,

  // Метрики управления
  teamlead_ProjectOnTimeDeliveryRate: 95,
  teamlead_ProjectTeamRetentionRate: 100,
  teamlead_ProjectMeetingsConducted: 24,

  // Даты
  teamlead_ProjectStartedAt: new Date('2024-06-01T10:00:00Z'),
  teamlead_ProjectCompletedAt: new Date('2024-12-01T18:00:00Z'),
  teamlead_ProjectPausedAt: new Date('2024-08-15T14:00:00Z'),
  teamlead_ProjectResumedAt: new Date('2024-09-01T09:00:00Z'),
  teamlead_ProjectPausedReason: 'Обновление стека и переход на новую версию',
};


export const MOCK_DEVELOPER_PROJECT_DETAILS: DeveloperProjectsDetails = {
  // Данные проекта
  developer_ProjectId: 101,
  developer_UserId: 1001,
  developer_ProjectName: "AI-Powered Code Assistant",
  developer_ProjectDescpription: "Разработка интеллектуального ассистента для программистов с использованием машинного обучения и NLP",
  developer_ProjectLevel: "MIDDLE",
  developer_ProjectStatus: "active",
  
  // Команда и рейтинг
  developer_ProjectRaiting: 4.7,
  developer_TeamSize: 6,
  developer_GithubRepo: "https://github.com/company/ai-code-assistant",

  // Даты
  developer_CreatedAt: "2024-01-15T10:30:00Z",
    developer_CompletedAt: "2024-05-30T18:00:00Z",

  // Отзывы и оценки
  developer_MentorReview: {
    id: "review-001",
    authorId: 2001,
    authorName: "Алексей Смирнов",
    rating: 5,
    text: "Отличная работа! Показал глубокое понимание архитектуры микросервисов. Особенно впечатлила реализация системы кеширования.",
    createdAt: "2024-06-01T14:20:00Z",
    updatedAt: "2024-06-01T14:20:00Z",
  },
  developer_MentorMark: 4.8,
  developer_TeamleadReview: {
    id: "review-002",
    authorId: 2002,
    authorName: "Екатерина Волкова",
    rating: 5,
    text: "Проявил себя как отличный командный игрок. Всегда готов помочь коллегам и делится знаниями. Код высокого качества.",
    createdAt: "2024-06-02T09:15:00Z",
    updatedAt: "2024-06-02T09:15:00Z",
  },

  // Вклад в проект
  developer_MyContribution: "Разработал систему авторизации и управления пользователями, интегрировал OpenAI API, создал интерфейс для взаимодействия с AI",
  developer_TechStack: ["React", "TypeScript", "Node.js", "Python", "FastAPI", "PostgreSQL", "Redis", "Docker"],

  // Метрики
  developer_TotalPR: 45,
  developer_TasksCompleted: 28,
  developer_TaskCompletionPercentage: 93.3,
  developer_TasksTotal: 30,
  developer_CommitsCount: 127,
  developer_CommentsCount: 89,

  // Качественные метрики
  developer_CodeQualityScore: 4.9,
  developer_ProblemSolving: 4.7,
  developer_Communication: 4.5,

  // Достижения
  developer_Accomplishments: [
    "Разработал систему аутентификации и авторизации с JWT токенами",
    "Интегрировал OpenAI API для генерации кода",
    "Настроил CI/CD пайплайн с GitHub Actions",
    "Создал систему кеширования с Redis для улучшения производительности",
    "Разработал интерфейс для взаимодействия с AI ассистентом",
    "Провел код-ревью 35+ PR от коллег",
    "Оптимизировал запросы к базе данных, улучшив производительность на 40%",
  ],
  developer_TechStackUsed: ["React", "TypeScript", "Node.js", "Python", "FastAPI", "PostgreSQL", "Redis", "Docker", "GitHub Actions"],

  // Метрики взаимодействия
  developer_ParticipatedInMeetings: 95,
  developer_HelpedOthersCount: 12,
  developer_AskedForHelpCount: 5,
};

export const MOCK_MENTOR_PROJECT_DETAILS: MentorProjectsDetails = {
  // ID и связи
  id: "mentor-project-001",
  mentor_ProjectId: "project-101",
  mentor_UserId: "user-1001",
  mentor_TeamleadId: "user-2002",

  // Данные проекта
  mentor_ProjectName: "AI-Powered Code Assistant",
  mentor_ProjectDescription: "Разработка интеллектуального ассистента для программистов с использованием машинного обучения и NLP. Проект включает в себя создание чат-бота, системы автодополнения кода и анализа кода.",
  mentor_ProjectLevel: "MIDDLE",
  mentor_ProjectStatus: "ACTIVE",
  mentor_TeamList: [
    {
      id: "user-1001",
      name: "Анна Ковалева",
      email: "anna.kovaleva@example.com",
      github: "https://github.com/annakovaleva",
      passwordHash: "hashed_password_1",
      avatar: "https://avatars.githubusercontent.com/annakovaleva",
      location: "Москва, Россия",
      experience: "5 лет",
      reviewsCount: 42,
      status: "ACTIVE",
      role: "mentor",
      level: "SENIOR",
      rating: 4.8,
      bio: "Full-stack разработчик с опытом в AI/ML. Люблю наставничество и делиться знаниями.",
      myWebSite: "https://annakovaleva.dev",
      languages: "Русский, Английский",
      age: "29",
      specialization: "Machine Learning, Full-stack Development",
      completedProjectsCount: 12,
      joinedAt: "2023-01-15",
      techStack: "React, TypeScript, Python, FastAPI, PyTorch, PostgreSQL, Docker",
    },
    {
      id: "user-1002",
      name: "Иван Петров",
      email: "ivan.petrov@example.com",
      github: "https://github.com/ivanpetrov",
      passwordHash: "hashed_password_2",
      avatar: "https://avatars.githubusercontent.com/ivanpetrov",
      location: "Санкт-Петербург, Россия",
      experience: "3 года",
      reviewsCount: 18,
      status: "ACTIVE",
      role: "developer",
      level: "MIDDLE",
      rating: 4.3,
      bio: "Frontend разработчик, увлекаюсь UI/UX дизайном",
      myWebSite: "https://ivanpetrov.dev",
      languages: "Русский, Английский",
      age: "26",
      specialization: "Frontend Development",

      completedProjectsCount: 5,
      joinedAt: "2023-06-01",
      techStack: "React, Next.js, TypeScript, Tailwind CSS, Redux",
    },
    {
      id: "user-1003",
      name: "Мария Соколова",
      email: "maria.sokolova@example.com",
      github: "https://github.com/mariasokolova",
      passwordHash: "hashed_password_3",
      avatar: "https://avatars.githubusercontent.com/mariasokolova",
      location: "Новосибирск, Россия",
      experience: "2 года",
      reviewsCount: 9,
      status: "ACTIVE",
      role: "developer",
      level: "JUNIOR",
      rating: 4.0,
      bio: "Backend разработчик, интересуюсь микросервисами",
      myWebSite: "https://mariasokolova.dev",
      languages: "Русский, Английский",
      age: "24",
      specialization: "Backend Development",
 
      completedProjectsCount: 3,
      joinedAt: "2023-09-15",
      techStack: "Node.js, Python, PostgreSQL, Redis, Docker",
    },
  ],
  mentor_TeamSize: 6,
  mentor_GithubRepo: "https://github.com/company/ai-code-assistant",

  // Даты
  mentor_CreatedAt: new Date("2024-01-15T10:30:00Z"),
  mentor_CompletedAt: new Date("2024-12-15T18:00:00Z"),

  // Оценка деятельности ментора
  mentor_MentorMark: 4.9,
  mentor_MentorReview: "Отличный ментор! Всегда на связи, дает конструктивную обратную связь. Помог команде значительно повысить качество кода и освоить новые технологии.",
  mentor_TeamleadReview: "Анна показала себя как выдающийся ментор. Ее подход к наставничеству привел к заметному росту всей команды. Особенно отмечу ее способность объяснять сложные концепции простым языком.",
  mentor_TeamReviews: [
    {
      id: "review-001",
      authorId: "user-1002",
      authorName: "Иван Петров",
      rating: 5,
      text: "Анна - замечательный ментор! Она помогла мне разобраться в архитектуре микросервисов и научила писать более качественный код.",
      createdAt: "2024-11-20T14:20:00Z",
      updatedAt: "2024-11-20T14:20:00Z",
    },
    {
      id: "review-002",
      authorId: "user-1003",
      authorName: "Мария Соколова",
      rating: 5,
      text: "Очень благодарна Анне за поддержку и обучение. Она всегда находила время для Code Review и давала ценные советы.",
      createdAt: "2024-11-21T10:15:00Z",
      updatedAt: "2024-11-21T10:15:00Z",
    },
    {
      id: "review-003",
      authorId: "user-1004",
      authorName: "Дмитрий Козлов",
      rating: 4.5,
      text: "Хороший ментор. Помог разобраться с CI/CD и Docker. Всегда готов прийти на помощь.",
      createdAt: "2024-11-22T16:30:00Z",
      updatedAt: "2024-11-22T16:30:00Z",
    },
  ],

  // Менторская деятельность
  mentor_ArchitectureReviews: 24,
  mentor_CodeReviewsDone: 156,
  mentor_TotalAdvicesGiven: 89,
  mentor_MeetingsConducted: 36,
  mentor_TeamSatisfaction: 4.7,

  // Влияние ментора
  mentor_AverageTeamImprovement: 32.5,
  mentor_TeamGrowth: 45,
  mentor_ProjectCompletionRate: 92,

  // Метрики проекта
  mentor_TasksCompleted: 28,
  mentor_TasksTotal: 30,
  mentor_TotalPRsChecked: 165,

  // Дополнительные метрики
  mentor_ProjectTechStack: [
    "React",
    "TypeScript",
    "Node.js",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "Redis",
    "Docker",
    "Kubernetes",
  ],
  mentor_ProjectStack: [
    "Frontend",
    "Backend",
    "DevOps",
    "AI/ML",
    "Database",
    "Testing",
  ],
};