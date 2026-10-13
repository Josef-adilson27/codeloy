import Image from "next/image";
import {
  FiGithub,
  FiUsers,
  FiCheckCircle,
  FiStar,
  FiCalendar,
  FiFlag,
  FiGitPullRequest,
  FiAward,
  FiCode,
  FiEye,
  FiMessageSquare,
  FiTrendingUp,
  FiSmile,
  FiBookOpen,
} from "react-icons/fi";

// ============================================
// ТИПЫ
// ============================================
// Если эти типы уже объявлены в проекте — импортируйте их вместо
// локальных определений, состав полей сохранён как есть.
type ProjectStatus = "ACTIVE" | "COMPLETED" | "PAUSED";

type Reviewer = {
  mark: number;
  content: string;
  avatar: string;
  name: string;
  role: string;
  rating: number;
};

type User = {
  id: string;
  name: string;
  avatar?: string;
  role?: string;
};

export type MentorProjectsDetails = {
  // ID и связи
  id: string;
  mentor_ProjectId: string;
  mentor_UserId: string;
  mentor_TeamleadId: string;

  // Данные проекта
  mentor_ProjectName: string;
  mentor_ProjectDescription: string;
  mentor_ProjectLevel: string;
  mentor_ProjectStatus: ProjectStatus;
  mentor_TeamList: User[];
  mentor_TeamSize: number;
  mentor_GithubRepo: string;

  mentor_CreatedAt: Date;
  mentor_CompletedAt: Date;

  // Оценка деятельности ментора
  mentor_MentorMark: number;
  mentor_MentorReview: string;
  mentor_TeamleadReview: string;
  mentor_TeamReviews: Reviewer[];

  // Менторская деятельность
  mentor_ArchitectureReviews: number;
  mentor_CodeReviewsDone: number;
  mentor_TotalAdvicesGiven: number;
  mentor_MeetingsConducted: number;
  mentor_TeamSatisfaction: number;

  // Влияние ментора
  mentor_AverageTeamImprovement: number;
  mentor_TeamGrowth: number;
  mentor_ProjectCompletionRate: number;

  // Метрики проекта
  mentor_TasksCompleted: number;
  mentor_TasksTotal: number;
  mentor_TotalPRsChecked: number;

  // Дополнительные метрики
  mentor_ProjectTechStack: string[];
  mentor_ProjectStack: string[];
};

// ============================================
// МАППИНГИ
// ============================================
const LEVEL_LABELS: Record<string, string> = {
  JUNIOR: "Junior",
  MIDDLE: "Middle",
  SENIOR: "Senior",
};

const STATUS_LABELS: Record<ProjectStatus, string> = {
  ACTIVE: "В работе",
  COMPLETED: "Завершён",
  PAUSED: "На паузе",
};

const STATUS_TONE: Record<ProjectStatus, "blue" | "green" | "gray"> = {
  ACTIVE: "blue",
  COMPLETED: "green",
  PAUSED: "gray",
};

// ============================================
// ХЕЛПЕРЫ
// ============================================
const formatDate = (date?: Date) =>
  date
    ? new Date(date).toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

// ============================================
// ПРИМИТИВЫ
// ============================================

const Badge = ({
  children,
  tone = "blue",
}: {
  children: React.ReactNode;
  tone?: "blue" | "green" | "gray";
}) => {
  const tones: Record<string, string> = {
    blue: "bg-blue-600/15 text-blue-400 border-blue-500/30",
    green: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    gray: "bg-gray-700/50 text-gray-300 border-gray-600/50",
  };

  return (
    <span
      className={`px-2.5 py-1 rounded-full text-xs font-medium border ${tones[tone]}`}
    >
      {children}
    </span>
  );
};

const RatingStars = ({ value, max = 5 }: { value: number; max?: number }) => {
  const rounded = Math.round(value);

  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`Оценка ${value} из ${max}`}
    >
      {Array.from({ length: max }).map((_, i) => (
        <FiStar
          key={i}
          className={`w-3.5 h-3.5 ${i < rounded ? "text-amber-400 fill-amber-400" : "text-gray-700"}`}
        />
      ))}
    </div>
  );
};

const ProgressRing = ({
  value,
  size = 96,
  strokeWidth = 8,
  label,
}: {
  value: number;
  size?: number;
  strokeWidth?: number;
  label: string;
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(value, 100) / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-gray-800"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="text-emerald-400 transition-all duration-700 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-semibold text-white">{value}%</span>
        </div>
      </div>
      <span className="text-xs text-gray-500 text-center">{label}</span>
    </div>
  );
};

const MetricCard = ({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) => (
  <div className="bg-gray-800/40 border border-gray-700/50 rounded-xl p-4 flex items-start gap-3">
    <div className="w-9 h-9 rounded-lg bg-gray-700/50 flex items-center justify-center text-blue-400 flex-shrink-0">
      {icon}
    </div>
    <div className="min-w-0">
      <p className="text-lg font-semibold text-white leading-tight">{value}</p>
      <p className="text-xs text-gray-500 mt-0.5">{label}</p>
    </div>
  </div>
);

const ScoreBar = ({
  label,
  value,
  max = 5,
}: {
  label: string;
  value: number;
  max?: number;
}) => (
  <div>
    <div className="flex items-center justify-between mb-1">
      <span className="text-sm text-gray-300">{label}</span>
      <span className="text-sm font-medium text-white">{value.toFixed(1)}</span>
    </div>
    <div className="h-1.5 rounded-full bg-gray-800 overflow-hidden">
      <div
        className="h-full rounded-full bg-blue-500 transition-all duration-700"
        style={{ width: `${(value / max) * 100}%` }}
      />
    </div>
  </div>
);

const ReviewCard = ({ review }: { review: Reviewer }) => (
  <div className="card-secondary">
    <div className="flex items-start gap-3">
      <Image
        width={100}
        height={100}
        src={review.avatar}
        alt={review.name}
        className="w-10 h-10 rounded-full bg-gray-700 flex-shrink-0"
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-white truncate">
            {review.name}
          </p>
          <RatingStars value={review.rating} />
        </div>
        <p className="text-xs text-gray-500 mt-0.5">{review.role}</p>
        <p className="text-sm text-gray-400 mt-2 leading-relaxed">
          {review.content}
        </p>
      </div>
    </div>
  </div>
);

// ============================================
// СЕКЦИИ
// ============================================

const ProjectHeroHeader = ({ data }: { data: MentorProjectsDetails }) => (
  <div className="card-primary">
    <div className="flex flex-wrap items-center gap-2 mb-3">
      <Badge tone={STATUS_TONE[data.mentor_ProjectStatus]}>
        <span className="inline-flex items-center gap-1.5">
          <FiCheckCircle className="w-3.5 h-3.5" />
          {STATUS_LABELS[data.mentor_ProjectStatus]}
        </span>
      </Badge>
      <Badge tone="blue">
        {LEVEL_LABELS[data.mentor_ProjectLevel] || data.mentor_ProjectLevel}
      </Badge>
      <span className="text-xs text-gray-500 inline-flex items-center gap-1">
        <FiUsers className="w-3.5 h-3.5" />
        {data.mentor_TeamSize} чел. в команде
      </span>
    </div>

    <h1 className="text-2xl sm:text-3xl font-semibold text-white">
      {data.mentor_ProjectName}
    </h1>
    <p className="text-gray-400 mt-2 max-w-2xl leading-relaxed">
      {data.mentor_ProjectDescription}
    </p>

    <div className="flex flex-wrap gap-3 mt-5">
      {data.mentor_GithubRepo && (
        <a
          href={data.mentor_GithubRepo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800/60 border border-gray-700 text-sm text-gray-200 hover:bg-gray-700/60 transition"
        >
          <FiGithub className="w-4 h-4" />
          Репозиторий
        </a>
      )}
    </div>

    <div className="flex flex-wrap gap-4 mt-4 text-xs text-gray-500">
      <span className="inline-flex items-center gap-1.5">
        <FiCalendar className="w-3.5 h-3.5" />
        Начат: {formatDate(data.mentor_CreatedAt)}
      </span>
      {data.mentor_CompletedAt && (
        <span className="inline-flex items-center gap-1.5">
          <FiFlag className="w-3.5 h-3.5" />
          Завершён: {formatDate(data.mentor_CompletedAt)}
        </span>
      )}
    </div>
  </div>
);

const ProjectOverviewStats = ({ data }: { data: MentorProjectsDetails }) => (
  <div className="card-primary">
    <h2 className="text-sm font-medium text-gray-400 mb-4">Итоги проекта</h2>
    <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
      <ProgressRing
        value={data.mentor_ProjectCompletionRate}
        label="Завершено задач"
      />
      <div className="grid grid-cols-2 gap-3 flex-1 w-full">
        <MetricCard
          icon={<FiFlag className="w-4 h-4" />}
          label="Задачи"
          value={`${data.mentor_TasksCompleted} / ${data.mentor_TasksTotal}`}
        />
        <MetricCard
          icon={<FiGitPullRequest className="w-4 h-4" />}
          label="PR проверено"
          value={data.mentor_TotalPRsChecked}
        />
        <MetricCard
          icon={<FiTrendingUp className="w-4 h-4" />}
          label="Рост команды"
          value={`${data.mentor_TeamGrowth}%`}
        />
        <MetricCard
          icon={<FiSmile className="w-4 h-4" />}
          label="Удовлетворённость команды"
          value={`${data.mentor_TeamSatisfaction}%`}
        />
      </div>
    </div>
  </div>
);

const MentorshipActivitySection = ({
  data,
}: {
  data: MentorProjectsDetails;
}) => (
  <div className="card-primary">
    <h2 className="text-sm font-medium text-gray-400 mb-4 flex items-center gap-2">
      <FiBookOpen className="w-4 h-4 text-blue-400" />
      Менторская активность
    </h2>
    <div className="grid grid-cols-2 gap-3">
      <MetricCard
        icon={<FiEye className="w-4 h-4" />}
        label="Архитектурных ревью"
        value={data.mentor_ArchitectureReviews}
      />
      <MetricCard
        icon={<FiCode className="w-4 h-4" />}
        label="Код-ревью проведено"
        value={data.mentor_CodeReviewsDone}
      />
      <MetricCard
        icon={<FiMessageSquare className="w-4 h-4" />}
        label="Советов дано"
        value={data.mentor_TotalAdvicesGiven}
      />
      <MetricCard
        icon={<FiCalendar className="w-4 h-4" />}
        label="Встреч проведено"
        value={data.mentor_MeetingsConducted}
      />
    </div>
  </div>
);

const MentorImpactSection = ({ data }: { data: MentorProjectsDetails }) => (
  <div className="card-primary">
    <h2 className="text-sm font-medium text-gray-400 mb-4 flex items-center gap-2">
      <FiTrendingUp className="w-4 h-4 text-emerald-400" />
      Влияние на команду
    </h2>
    <div className="space-y-4">
      <ScoreBar
        label="Средний рост команды"
        value={data.mentor_AverageTeamImprovement}
      />
      <ScoreBar
        label="Удовлетворённость команды"
        value={data.mentor_TeamSatisfaction}
      />
    </div>
  </div>
);

const TeamListSection = ({ team }: { team: User[] }) => (
  <div className="card-primary">
    <h2 className="text-sm font-medium text-gray-400 mb-4 flex items-center gap-2">
      <FiUsers className="w-4 h-4 text-blue-400" />
      Команда проекта
    </h2>
    <div className="flex flex-wrap gap-3">
      {team.map((member) => (
        <div
          key={member.id}
          className="flex items-center gap-2 bg-gray-800/40 border border-gray-700/50 rounded-full pl-1.5 pr-3 py-1.5"
        >
          {member.avatar ? (
            <img
              src={member.avatar}
              alt={member.name}
              className="w-7 h-7 rounded-full"
            />
          ) : (
            <span className="w-7 h-7 rounded-full bg-gray-700 flex items-center justify-center text-[10px] text-gray-300">
              {getInitials(member.name)}
            </span>
          )}
          <span className="text-sm text-gray-200">{member.name}</span>
        </div>
      ))}
    </div>
  </div>
);

const TechStackSection = ({ techStack }: { techStack: string[] }) => (
  <div className="card-primary">
    <h2 className="text-sm font-medium text-gray-400 mb-4 flex items-center gap-2">
      <FiCode className="w-4 h-4 text-blue-400" />
      Стек технологий
    </h2>
    <div className="flex flex-wrap gap-2">
      {techStack.map((tech) => (
        <span
          key={tech}
          className="px-3 py-1 text-xs bg-gray-800/60 border border-gray-700/50 rounded-full text-gray-300"
        >
          {tech}
        </span>
      ))}
    </div>
  </div>
);

const TextReviewCard = ({
  title,
  content,
}: {
  title: string;
  content: string;
}) => (
  <div className="card-primary">
    <h2 className="text-sm font-medium text-gray-400 mb-3">{title}</h2>
    <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">
      {content}
    </p>
  </div>
);

const MentorMarkSection = ({ data }: { data: MentorProjectsDetails }) => (
  <div className="card-primary">
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-sm font-medium text-gray-400 flex items-center gap-2">
        <FiAward className="w-4 h-4 text-amber-400" />
        Оценка ментора
      </h2>
      <span className="text-lg font-semibold text-white">
        {data.mentor_MentorMark.toFixed(1)}
      </span>
    </div>
    <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">
      {data.mentor_MentorReview}
    </p>
  </div>
);

const TeamReviewsSection = ({ reviews }: { reviews: Reviewer[] }) => (
  <div className="card-primary">
    <h2 className="text-sm font-medium text-gray-400 mb-4 flex items-center gap-2">
      <FiMessageSquare className="w-4 h-4 text-blue-400" />
      Отзывы команды
    </h2>
    <div className="space-y-3">
      {reviews.map((review, i) => (
        <ReviewCard key={i} review={review} />
      ))}
    </div>
  </div>
);

// ============================================
// ГЛАВНЫЙ КОМПОНЕНТ
// ============================================
export const MentorAccountCompletedProject = ({
  data,
}: {
  data: MentorProjectsDetails;
}) => {
  return (
    <div className="mx-auto px-4 py-8 space-y-5">
      <ProjectHeroHeader data={data} />
      <ProjectOverviewStats data={data} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <MentorshipActivitySection data={data} />
        <MentorImpactSection data={data} />
      </div>

      <TeamListSection team={data.mentor_TeamList} />
      <TechStackSection techStack={data.mentor_ProjectTechStack} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <MentorMarkSection data={data} />
        <TextReviewCard
          title="Отзыв тимлида"
          content={data.mentor_TeamleadReview}
        />
      </div>

      <TeamReviewsSection reviews={data.mentor_TeamReviews} />
    </div>
  );
};
