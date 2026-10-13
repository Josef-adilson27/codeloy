import { UserLevel } from "@/api/auth/types";
import { UserPosition } from "@/api/project/types";

export const LEVELS: UserLevel[] = ["JUNIOR", "MIDDLE", "SENIOR"];

export const LEVEL_LABELS: Record<UserLevel, string> = {
  JUNIOR: "Junior",
  MIDDLE: "Middle",
  SENIOR: "Senior",
};

export const TECH_OPTIONS: string[] = [
  "React", "Next.js", "TypeScript", "JavaScript", "Node.js", "Python",
  "Java", "Go", "Rust", "C#", "PHP", "Ruby", "Swift", "Kotlin",
  "Docker", "Kubernetes", "AWS", "Azure", "GCP", "PostgreSQL",
  "MongoDB", "Redis", "Elasticsearch", "GraphQL", "REST API", "gRPC",
  "WebSocket", "Tailwind", "SASS", "Vue.js", "Angular", "Svelte",
];

// Стиль бейджа уровня (в карточке созданной роли)
export const LEVEL_BADGE_STYLES: Record<UserLevel, string> = {
  SENIOR: "bg-purple-500/20 text-purple-400 border border-purple-500/20",
  MIDDLE: "bg-blue-500/20 text-blue-400 border border-blue-500/20",
  JUNIOR: "bg-emerald-500/20 text-emerald-400 border border-emerald-500/20",
};

// Стиль активной кнопки уровня (в форме)
export const LEVEL_SELECT_STYLES: Record<UserLevel, string> = {
  SENIOR: "bg-purple-500/20 text-purple-400 border-2 border-purple-500",
  MIDDLE: "bg-blue-500/20 text-blue-400 border-2 border-blue-500",
  JUNIOR: "bg-emerald-500/20 text-emerald-400 border-2 border-emerald-500",
};



// Лейблы должностей — человекочитаемые названия для UserPosition
export const POSITION_LABELS: Record<UserPosition, string> = {
  FRONTEND_DEVELOPER: "Frontend Developer",
  BACKEND_DEVELOPER: "Backend Developer",
  FULLSTACK_DEVELOPER: "Fullstack Developer",
  MOBILE_DEVELOPER: "Mobile Developer",
  DEVOPS_ENGINEER: "DevOps Engineer",
  QA_ENGINEER: "QA Engineer",
  SECURITY_ENGINEER: "Security Engineer",
  UI_UX_DESIGNER: "UI/UX Designer",
  GRAPHIC_DESIGNER: "Graphic Designer",
  PRODUCT_DESIGNER: "Product Designer",
  DATA_ANALYST: "Data Analyst",
  DATA_SCIENTIST: "Data Scientist",
  DATA_ENGINEER: "Data Engineer",
  PROJECT_MANAGER: "Project Manager",
  PRODUCT_OWNER: "Product Owner",
  SCRUM_MASTER: "Scrum Master",
  TEAM_LEAD: "Team Lead",
  TECH_LEAD: "Tech Lead",
  MENTOR: "Mentor",
  TECH_MENTOR: "Tech Mentor",
  BUSINESS_ANALYST: "Business Analyst",
  SYSTEMS_ANALYST: "Systems Analyst",
  TECHNICAL_WRITER: "Technical Writer",
  CONTENT_MANAGER: "Content Manager",
  MARKETING_SPECIALIST: "Marketing Specialist",
  SEO_SPECIALIST: "SEO Specialist",
  SUPPORT_ENGINEER: "Support Engineer",
  CUSTOMER_SUCCESS: "Customer Success",
};

// Группы должностей — те же категории, что в комментариях типа UserPosition
export const POSITION_GROUPS: { label: string; options: UserPosition[] }[] = [
  {
    label: "Разработчики",
    options: [
      "FRONTEND_DEVELOPER", "BACKEND_DEVELOPER", "FULLSTACK_DEVELOPER",
      "MOBILE_DEVELOPER", "DEVOPS_ENGINEER", "QA_ENGINEER", "SECURITY_ENGINEER",
    ],
  },
  { label: "Дизайнеры", options: ["UI_UX_DESIGNER", "GRAPHIC_DESIGNER", "PRODUCT_DESIGNER"] },
  { label: "Данные и аналитика", options: ["DATA_ANALYST", "DATA_SCIENTIST", "DATA_ENGINEER"] },
  {
    label: "Управление",
    options: ["PROJECT_MANAGER", "PRODUCT_OWNER", "SCRUM_MASTER", "TEAM_LEAD", "TECH_LEAD"],
  },
  { label: "Менторство", options: ["MENTOR", "TECH_MENTOR"] },
  { label: "Аналитика и требования", options: ["BUSINESS_ANALYST", "SYSTEMS_ANALYST"] },
  { label: "Документация и контент", options: ["TECHNICAL_WRITER", "CONTENT_MANAGER"] },
  { label: "Маркетинг", options: ["MARKETING_SPECIALIST", "SEO_SPECIALIST"] },
  { label: "Поддержка", options: ["SUPPORT_ENGINEER", "CUSTOMER_SUCCESS"] },
];