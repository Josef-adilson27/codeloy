
import { TeamleadProjectsDetails } from "@/api/auth/types";
import { Reviewer } from "@/api/project/types";
import {
  FiGithub,
  FiExternalLink,
  FiUsers,
  FiCheckCircle,
  FiStar,
  FiCalendar,
  FiPause,
  FiPlay,
  FiFlag,
  FiGitPullRequest,
  FiTrendingUp,
  FiAward,
  FiMessageSquare,
  FiClock,
} from "react-icons/fi";

// ============================================
// МАППИНГИ
// ============================================
const LEVEL_LABELS: Record<string, string> = {
  JUNIOR: "Junior",
  MIDDLE: "Middle",
  SENIOR: "Senior",
};

const STATUS_LABELS: Record<string, string> = {
  COMPLETED: "Завершён",
  ACTIVE: "В работе",
  PAUSED: "На паузе",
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

const RatingStars = ({ value }: { value: number }) => {
  const rounded = Math.round(value);

  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`Оценка ${value} из 5`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <FiStar
          key={i}
          className={`w-3.5 h-3.5 ${
            i < rounded ? "text-amber-400 fill-amber-400" : "text-gray-700"
          }`}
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

// ============================================
// СЕКЦИИ
// ============================================

const ProjectHeroHeader = ({ data }: { data: TeamleadProjectsDetails }) => (
  <div className="card-primary">
    <div className="flex flex-wrap items-center gap-2 mb-3">
      <Badge tone="green">
        <span className="inline-flex items-center gap-1.5">
          <FiCheckCircle className="w-3.5 h-3.5" />
          {STATUS_LABELS[data.teamlead_ProjectStatus] ||
            data.teamlead_ProjectStatus}
        </span>
      </Badge>
      <Badge tone="blue">
        {LEVEL_LABELS[data.teamlead_ProjectLevel] || data.teamlead_ProjectLevel}
      </Badge>
      <span className="text-xs text-gray-500 inline-flex items-center gap-1">
        <FiUsers className="w-3.5 h-3.5" />
        {data.teamlead_ProjectTeamSize} чел. в команде
      </span>
    </div>

    <h1 className="text-2xl sm:text-3xl font-semibold text-white">
      {data.teamlead_ProjectName}
    </h1>
    <p className="text-gray-400 mt-2 max-w-2xl leading-relaxed">
      {data.teamlead_ProjectDescription}
    </p>

    <div className="flex flex-wrap gap-3 mt-5">
      {data.teamlead_ProjectGitHubUrl && (
        <a
          href={data.teamlead_ProjectGitHubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800/60 border border-gray-700 text-sm text-gray-200 hover:bg-gray-700/60 transition"
        >
          <FiGithub className="w-4 h-4" />
          Репозиторий
        </a>
      )}
      {data.teamlead_ProjectLiveUrl && (
        <a
          href={data.teamlead_ProjectLiveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600/15 border border-blue-500/30 text-sm text-blue-400 hover:bg-blue-600/25 transition"
        >
          <FiExternalLink className="w-4 h-4" />
          Демо проекта
        </a>
      )}
    </div>
  </div>
);

const ProjectOverviewStats = ({ data }: { data: TeamleadProjectsDetails }) => (
  <div className="card-primary">
    <h2 className="text-sm font-medium text-gray-400 mb-4">Итоги проекта</h2>
    <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
      <ProgressRing
        value={data.teamlead_ProjectCompletionRate}
        label="Завершено задач"
      />
      <div className="grid grid-cols-2 gap-3 flex-1 w-full">
        <MetricCard
          icon={<FiFlag className="w-4 h-4" />}
          label="Задачи"
          value={`${data.teamlead_ProjectTasksCompleted} / ${data.teamlead_ProjectTasksCount}`}
        />
        <MetricCard
          icon={<FiGitPullRequest className="w-4 h-4" />}
          label="PR проверено"
          value={data.teamlead_ProjectTotalCheckedPR}
        />
        <MetricCard
          icon={<FiCheckCircle className="w-4 h-4" />}
          label="Ревью кода"
          value={data.teamlead_ProjectCodeReviewsDone}
        />
        <MetricCard
          icon={<FiUsers className="w-4 h-4" />}
          label="Размер команды"
          value={data.teamlead_ProjectTeamSize}
        />
      </div>
    </div>
  </div>
);

const TimelinePoint = ({
  icon,
  label,
  date,
  note,
  active = true,
}: {
  icon: React.ReactNode;
  label: string;
  date: string | null;
  note?: string;
  active?: boolean;
}) => {
  if (!date) return null;

  return (
    <div className="flex gap-3">
      <div className="flex flex-col items-center">
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
            active
              ? "bg-blue-600/20 text-blue-400 border border-blue-500/40"
              : "bg-gray-800 text-gray-500 border border-gray-700"
          }`}
        >
          {icon}
        </div>
        <div className="w-px flex-1 bg-gray-800 mt-1 last:hidden" />
      </div>
      <div className="pb-6">
        <p className="text-sm text-white font-medium">{label}</p>
        <p className="text-xs text-gray-500 mt-0.5">{date}</p>
        {note && <p className="text-xs text-gray-500 mt-1 italic">{note}</p>}
      </div>
    </div>
  );
};

const ProjectTimeline = ({ data }: { data: TeamleadProjectsDetails }) => (
  <div className="card-primary">
    <h2 className="text-sm font-medium text-gray-400 mb-4">
      Хронология проекта
    </h2>
    <div>
      <TimelinePoint
        icon={<FiPlay className="w-3.5 h-3.5" />}
        label="Проект начат"
        date={formatDate(data.teamlead_ProjectStartedAt)}
      />
      <TimelinePoint
        icon={<FiPause className="w-3.5 h-3.5" />}
        label="Приостановлен"
        date={formatDate(data.teamlead_ProjectPausedAt)}
        note={data.teamlead_ProjectPausedReason}
      />
      <TimelinePoint
        icon={<FiPlay className="w-3.5 h-3.5" />}
        label="Возобновлён"
        date={formatDate(data.teamlead_ProjectResumedAt)}
      />
      <TimelinePoint
        icon={<FiCheckCircle className="w-3.5 h-3.5" />}
        label="Проект завершён"
        date={formatDate(data.teamlead_ProjectCompletedAt)}
      />
    </div>
  </div>
);

const ReviewCard = ({ review }: { review: Reviewer }) => (
  <div className="card-secondary">
    <div className="flex items-start gap-3">
      <img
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
          {review.role === "MENTOR" ? "Ментор" : "Разработчик"}
        </p>
        <p className="text-sm text-gray-400 mt-2 leading-relaxed">
          {review.content}
        </p>
      </div>
    </div>
  </div>
);

const MentorReviewSection = ({ data }: { data: TeamleadProjectsDetails }) => (
  <div className="card-primary">
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-sm font-medium text-gray-400 flex items-center gap-2">
        <FiAward className="w-4 h-4 text-amber-400" />
        Оценка ментора
      </h2>
      <span className="text-lg font-semibold text-white">
        {data.teamlead_ProjectMentorMark.toFixed(1)}
      </span>
    </div>
    <ReviewCard review={data.teamlead_ProjectMentorReview} />
  </div>
);

const TeamReviewsSection = ({ data }: { data: TeamleadProjectsDetails }) => (
  <div className="card-primary">
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-sm font-medium text-gray-400 flex items-center gap-2">
        <FiMessageSquare className="w-4 h-4 text-blue-400" />
        Отзывы команды
      </h2>
      <span className="text-lg font-semibold text-white">
        {/* {data.teamlead_ProjectTeamMark.toFixed(1)} */}
      </span>
    </div>
    <div className="space-y-3">
      {data.teamlead_ProjectTeamReviews.map((review, i) => (
        <ReviewCard key={i} review={review} />
      ))}
    </div>
  </div>
);

const ManagementMetricsSection = ({
  data,
}: {
  data: TeamleadProjectsDetails;
}) => (
  <div className="card-primary">
    <h2 className="text-sm font-medium text-gray-400 mb-4">
      Метрики управления
    </h2>
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      <MetricCard
        icon={<FiClock className="w-4 h-4" />}
        label="Сдача в срок"
        value={`${data.teamlead_ProjectOnTimeDeliveryRate}%`}
      />
      <MetricCard
        icon={<FiTrendingUp className="w-4 h-4" />}
        label="Удержание команды"
        value={`${data.teamlead_ProjectTeamRetentionRate}%`}
      />
      <MetricCard
        icon={<FiCalendar className="w-4 h-4" />}
        label="Проведено встреч"
        value={data.teamlead_ProjectMeetingsConducted}
      />
    </div>
  </div>
);

// ============================================
// ГЛАВНЫЙ КОМПОНЕНТ
// ============================================
export const MyTeamleadCompletedProject = ({
  data,
}: {
  data: TeamleadProjectsDetails;
}) => {
  return (
    <div className=" mx-auto px-4 py-8 space-y-5">
      <ProjectHeroHeader data={data} />
      <ProjectOverviewStats data={data} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <ProjectTimeline data={data} />
        <ManagementMetricsSection data={data} />
      </div>

      <MentorReviewSection data={data} />
      <TeamReviewsSection data={data} />
    </div>
  );
};
