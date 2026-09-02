import { Reviewer } from "@/types/project";
import { DeveloperProjectsDetails } from "@/types/user";
import Image from "next/image";
import {
  FiGithub,
  FiUsers,
  FiCheckCircle,
  FiStar,
  FiCalendar,
  FiGitCommit,
  FiMessageCircle,
  FiGitPullRequest,
  FiAward,
  FiTarget,
  FiCode,
  FiHeart,
  FiHelpCircle,
  FiFlag,
} from "react-icons/fi";

// ============================================
// МАППИНГИ
// ============================================
const LEVEL_LABELS: Record<string, string> = {
  JUNIOR: "Junior",
  MIDDLE: "Middle",
  SENIOR: "Senior",
};

const STATUS_LABELS: Record<
  DeveloperProjectsDetails["developer_ProjectStatus"],
  string
> = {
  active: "В работе",
  completed: "Завершён",
  paused: "На паузе",
};

const STATUS_TONE: Record<
  DeveloperProjectsDetails["developer_ProjectStatus"],
  "blue" | "green" | "gray"
> = {
  active: "blue",
  completed: "green",
  paused: "gray",
};

// ============================================
// ХЕЛПЕРЫ
// ============================================
const formatDate = (date?: string) =>
  date
    ? new Date(date).toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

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
  <div className="card-secondary flex items-start gap-3">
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
        <p className="text-xs text-gray-500 mt-0.5">
          {review.role === "MENTOR"
            ? "Ментор"
            : review.role === "TEAMLEAD"
              ? "Тимлид"
              : review.role}
        </p>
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

const ProjectHeroHeader = ({ data }: { data: DeveloperProjectsDetails }) => (
  <div className="card-primary">
    <div className="flex flex-wrap items-center gap-2 mb-3">
      <Badge tone={STATUS_TONE[data.developer_ProjectStatus]}>
        <span className="inline-flex items-center gap-1.5">
          <FiCheckCircle className="w-3.5 h-3.5" />
          {STATUS_LABELS[data.developer_ProjectStatus]}
        </span>
      </Badge>
      <Badge tone="blue">
        {LEVEL_LABELS[data.developer_ProjectLevel] ||
          data.developer_ProjectLevel}
      </Badge>
      <span className="text-xs text-gray-500 inline-flex items-center gap-1">
        <FiUsers className="w-3.5 h-3.5" />
        {data.developer_TeamSize} чел. в команде
      </span>
    </div>

    <h1 className="text-2xl sm:text-3xl font-semibold text-white">
      {data.developer_ProjectName}
    </h1>
    <p className="text-gray-400 mt-2 max-w-2xl leading-relaxed">
      {data.developer_ProjectDescpription}
    </p>

    <div className="flex flex-wrap items-center gap-3 mt-5">
      {data.developer_GithubRepo && (
        <a
          href={data.developer_GithubRepo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800/60 border border-gray-700 text-sm text-gray-200 hover:bg-gray-700/60 transition"
        >
          <FiGithub className="w-4 h-4" />
          Репозиторий
        </a>
      )}
      <div className="inline-flex items-center gap-1.5 text-sm text-gray-300">
        <RatingStars value={data.developer_ProjectRaiting} />
        <span className="text-gray-500 text-xs ml-1">
          {data.developer_ProjectRaiting.toFixed(1)} рейтинг проекта
        </span>
      </div>
    </div>

    <div className="flex flex-wrap gap-4 mt-4 text-xs text-gray-500">
      <span className="inline-flex items-center gap-1.5">
        <FiCalendar className="w-3.5 h-3.5" />
        Начат: {formatDate(data.developer_CreatedAt)}
      </span>
      {data.developer_CompletedAt && (
        <span className="inline-flex items-center gap-1.5">
          <FiFlag className="w-3.5 h-3.5" />
          Завершён: {formatDate(data.developer_CompletedAt)}
        </span>
      )}
    </div>
  </div>
);

const ProjectOverviewStats = ({ data }: { data: DeveloperProjectsDetails }) => (
  <div className="card-primary">
    <h2 className="text-sm font-medium text-gray-400 mb-4">
      Мой вклад в цифрах
    </h2>
    <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
      <ProgressRing
        value={data.developer_TaskCompletionPercentage}
        label="Завершено задач"
      />
      <div className="grid grid-cols-2 gap-3 flex-1 w-full">
        <MetricCard
          icon={<FiFlag className="w-4 h-4" />}
          label="Задачи"
          value={`${data.developer_TasksCompleted} / ${data.developer_TasksTotal}`}
        />
        <MetricCard
          icon={<FiGitPullRequest className="w-4 h-4" />}
          label="Pull requests"
          value={data.developer_TotalPR}
        />
        <MetricCard
          icon={<FiGitCommit className="w-4 h-4" />}
          label="Коммитов"
          value={data.developer_CommitsCount}
        />
        <MetricCard
          icon={<FiMessageCircle className="w-4 h-4" />}
          label="Комментариев"
          value={data.developer_CommentsCount}
        />
      </div>
    </div>
  </div>
);

const QualityScoresSection = ({ data }: { data: DeveloperProjectsDetails }) => (
  <div className="card-primary">
    <h2 className="text-sm font-medium text-gray-400 mb-4 flex items-center gap-2">
      <FiTarget className="w-4 h-4 text-blue-400" />
      Качественные оценки
    </h2>
    <div className="space-y-4">
      <ScoreBar label="Качество кода" value={data.developer_CodeQualityScore} />
      <ScoreBar label="Решение проблем" value={data.developer_ProblemSolving} />
      <ScoreBar label="Коммуникация" value={data.developer_Communication} />
    </div>
  </div>
);

const CollaborationSection = ({ data }: { data: DeveloperProjectsDetails }) => (
  <div className="card-primary">
    <h2 className="text-sm font-medium text-gray-400 mb-4">Командная работа</h2>
    <div className="grid grid-cols-1 gap-3">
      <MetricCard
        icon={<FiUsers className="w-4 h-4" />}
        label="Участие во встречах"
        value={`${data.developer_ParticipatedInMeetings}%`}
      />
      <MetricCard
        icon={<FiHeart className="w-4 h-4" />}
        label="Помог другим разработчикам"
        value={data.developer_HelpedOthersCount}
      />
      <MetricCard
        icon={<FiHelpCircle className="w-4 h-4" />}
        label="Обращался за помощью"
        value={data.developer_AskedForHelpCount}
      />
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

const AccomplishmentsSection = ({ items }: { items: string[] }) => (
  <div className="card-primary">
    <h2 className="text-sm font-medium text-gray-400 mb-4">Что было сделано</h2>
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5 text-sm text-gray-300">
          <FiCheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

const MyContributionSection = ({ contribution }: { contribution: string }) => (
  <div className="card-primary">
    <h2 className="text-sm font-medium text-gray-400 mb-3">Мой вклад</h2>
    <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">
      {contribution}
    </p>
  </div>
);

const MentorReviewSection = ({ data }: { data: DeveloperProjectsDetails }) => (
  <div className="card-primary">
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-sm font-medium text-gray-400 flex items-center gap-2">
        <FiAward className="w-4 h-4 text-amber-400" />
        Оценка ментора
      </h2>
      <span className="text-lg font-semibold text-white">
        {data.developer_MentorMark.toFixed(1)}
      </span>
    </div>
    <ReviewCard review={data.developer_MentorReview} />
  </div>
);

const TeamleadReviewSection = ({
  data,
}: {
  data: DeveloperProjectsDetails;
}) => (
  <div className="card-primary">
    <h2 className="text-sm font-medium text-gray-400 mb-4 flex items-center gap-2">
      <FiMessageCircle className="w-4 h-4 text-blue-400" />
      Отзыв тимлида
    </h2>
    <ReviewCard review={data.developer_TeamleadReview} />
  </div>
);

// ============================================
// ГЛАВНЫЙ КОМПОНЕНТ
// ============================================
export const DeveloperAccountCompletedProject = ({
  data,
}: {
  data: DeveloperProjectsDetails;
}) => {
  return (
    <div className="mx-auto px-4 py-8 space-y-5">
      <ProjectHeroHeader data={data} />
      <ProjectOverviewStats data={data} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <QualityScoresSection data={data} />
        <CollaborationSection data={data} />
      </div>

      <TechStackSection techStack={data.developer_TechStack} />
      <AccomplishmentsSection items={data.developer_Accomplishments} />
      <MyContributionSection contribution={data.developer_MyContribution} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <MentorReviewSection data={data} />
        <TeamleadReviewSection data={data} />
      </div>
    </div>
  );
};
