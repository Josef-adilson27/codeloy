"use client";

import { TeamleadProjectsDetails } from "@/api/auth/types";
import { Project, Reviewer } from "@/api/project/types";
import { formatRuDate } from "@/components/user_profile/profiles/types";
import { ReactNode } from "react";
import {
  FiAward,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiFlag,
  FiGitPullRequest,
  FiMessageSquare,
  FiPause,
  FiPlay,
  FiTrendingUp,
  FiUsers,
} from "react-icons/fi";
import { CompletedProjectHero, EmptyFeedbackNotice, MetricTile, ProjectSection, ReviewItemCard, TextNoteBlock } from "./CompleteProjectShared";


const LEVEL_LABELS: Record<string, string> = {
  JUNIOR: "Junior",
  MIDDLE: "Middle",
  SENIOR: "Senior",
};

const hasReviewContent = (
  review?: Partial<Reviewer> | Record<string, unknown> | null,
): review is Partial<Reviewer> => {
  if (!review || typeof review !== "object") return false;
  const r = review as Partial<Reviewer>;
  return Boolean(
    r.content?.trim() || r.name?.trim() || typeof r.mark === "number",
  );
};

const ProgressRing = ({
  value,
  size = 88,
  strokeWidth = 7,
  label,
}: {
  value: number;
  size?: number;
  strokeWidth?: number;
  label: string;
}) => {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2 shrink-0">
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
            className="text-emerald-400 transition-all duration-500 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-semibold text-white tabular-nums">
            {clamped}%
          </span>
        </div>
      </div>
      <span className="text-xs text-gray-400 text-center">{label}</span>
    </div>
  );
};

const TimelinePoint = ({
  icon,
  label,
  date,
  note,
  isLast = false,
}: {
  icon: ReactNode;
  label: string;
  date: string;
  note?: string | null;
  isLast?: boolean;
}) => (
  <div className="flex gap-3">
    <div className="flex flex-col items-center">
      <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-blue-600/15 text-blue-400 border border-blue-500/30">
        {icon}
      </div>
      {!isLast && <div className="w-px flex-1 bg-gray-800 my-1" />}
    </div>
    <div className={isLast ? "pb-1" : "pb-5"}>
      <p className="text-sm font-medium text-white">{label}</p>
      <p className="text-xs text-gray-400 mt-0.5 tabular-nums">{date}</p>
      {note && <p className="text-xs text-gray-400 mt-1 italic">{note}</p>}
    </div>
  </div>
);

interface MyTeamleadCompletedProjectProps {
  data: TeamleadProjectsDetails;
  project?: Project;
}

export const MyTeamleadCompletedProject = ({
  data,
  project,
}: MyTeamleadCompletedProjectProps) => {
  const isCompleted = data.teamlead_ProjectStatus === "COMPLETED";

  const title =
    data.teamlead_ProjectName ||
    data.project?.name ||
    project?.name ||
    `Проект #${data.teamlead_ProjectId}`;
  const description =
    data.teamlead_ProjectDescription ||
    data.project?.description ||
    project?.description;
  const techStack = data.project?.techStack ?? project?.techStack ?? [];

  const rawLevel = (

    data.project?.level ??
    project?.level ??
    ""
  ).toUpperCase();
  const levelLabel = LEVEL_LABELS[rawLevel] || (rawLevel || null);

  const teamSize =
    data.teamlead_ProjectTeamSize ||
    data.project?.currentTeamCount ||
    project?.teamSize ||
    project?.currentTeamCount ||
    project?.participants?.length ||
    0;

  const tasksCount =
    data.teamlead_ProjectTasksCount ||
    data.project?.tasksTotal ||
    project?.tasksTotal ||
    0;
  const tasksCompleted =
    data.teamlead_ProjectTasksCompleted ||
    data.project?.tasksCompleted ||
    project?.tasksCompleted ||
    0;

  const completionRate =
    typeof data.teamlead_ProjectCompletionRate === "number"
      ? data.teamlead_ProjectCompletionRate
      : tasksCount > 0
        ? (tasksCompleted / tasksCount) * 100
        : data.project?.progress ?? project?.progress ?? 0;

  const checkedPRs =
    data.teamlead_ProjectTotalCheckedPR ||
    data.teamlead_ProjectTotalPRsChecked ||
    0;

  const startDate = formatRuDate(
    data.teamlead_ProjectStartedAt ??
      data.teamlead_ProjectCreatedAt ??
      data.project?.createdAt ??
      project?.createdAt,
  );
  const pausedDate = formatRuDate(data.teamlead_ProjectPausedAt);
  const resumedDate = formatRuDate(data.teamlead_ProjectResumedAt);
  const completedDate = formatRuDate(
    data.teamlead_ProjectCompletedAt ??
      data.project?.completedAt ??
      project?.completedAt,
  );

  const timelineItems = [
    startDate && {
      key: "start",
      icon: <FiPlay className="w-3.5 h-3.5" />,
      label: "Проект начат",
      date: startDate,
      note: null,
    },
    pausedDate && {
      key: "paused",
      icon: <FiPause className="w-3.5 h-3.5" />,
      label: "Приостановлен",
      date: pausedDate,
      note: data.teamlead_ProjectPausedReason,
    },
    resumedDate && {
      key: "resumed",
      icon: <FiPlay className="w-3.5 h-3.5" />,
      label: "Возобновлён",
      date: resumedDate,
      note: null,
    },
    completedDate && {
      key: "completed",
      icon: <FiCheckCircle className="w-3.5 h-3.5" />,
      label: "Проект завершён",
      date: completedDate,
      note: null,
    },
  ].filter(Boolean) as {
    key: string;
    icon: ReactNode;
    label: string;
    date: string;
    note?: string | null;
  }[];

  const mentorReview = hasReviewContent(data.teamlead_ProjectMentorReview)
    ? data.teamlead_ProjectMentorReview
    : null;
  const mentorMark =
    typeof data.teamlead_ProjectMentorMark === "number" &&
    data.teamlead_ProjectMentorMark > 0
      ? data.teamlead_ProjectMentorMark
      : null;

  const teamReviews = Array.isArray(data.teamlead_ProjectTeamReviews)
    ? data.teamlead_ProjectTeamReviews.filter((r) => hasReviewContent(r))
    : [];
  const teamMark =
    typeof data.teamlead_ProjectTeamMark === "number" &&
    data.teamlead_ProjectTeamMark > 0
      ? data.teamlead_ProjectTeamMark
      : null;

  return (
    <div className="w-full mx-auto  px-3 sm:px-4 py-6 space-y-5">
      <CompletedProjectHero
        projectId={data.teamlead_ProjectId}
        title={title}
        description={description}
        status={data.teamlead_ProjectStatus}
        roleLabel="Тимлид проекта"
        levelLabel={levelLabel}
        teamSize={teamSize}
        createdAt={
          data.teamlead_ProjectStartedAt ??
          data.teamlead_ProjectCreatedAt ??
          data.project?.createdAt ??
          project?.createdAt
        }
        completedAt={
          data.teamlead_ProjectCompletedAt ??
          data.project?.completedAt ??
          project?.completedAt
        }
        techStack={techStack}
        githubUrl={
          data.teamlead_ProjectGitHubUrl ??
          data.project?.githubUrl ??
          project?.githubUrl
        }
        liveUrl={
          data.teamlead_ProjectLiveUrl ??
          data.project?.liveUrl ??
          project?.liveUrl
        }
      />

      <ProjectSection title="Итоги и метрики управления" icon={FiTrendingUp}>
        <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
          <ProgressRing value={completionRate} label="Завершено задач" />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 flex-1 w-full">
            <MetricTile
              label="Задачи"
              value={`${tasksCompleted} / ${tasksCount}`}
              icon={<FiFlag className="w-4 h-4" />}
            />
            <MetricTile
              label="PR проверено"
              value={checkedPRs}
              icon={<FiGitPullRequest className="w-4 h-4" />}
            />
            <MetricTile
              label="Код-ревью"
              value={data.teamlead_ProjectCodeReviewsDone ?? 0}
              icon={<FiCheckCircle className="w-4 h-4" />}
            />
            <MetricTile
              label="Встречи"
              value={data.teamlead_ProjectMeetingsConducted ?? 0}
              icon={<FiCalendar className="w-4 h-4" />}
            />
            <MetricTile
              label="Сдача в срок"
              value={
                typeof data.teamlead_ProjectOnTimeDeliveryRate === "number"
                  ? `${Math.round(data.teamlead_ProjectOnTimeDeliveryRate)}%`
                  : "—"
              }
              icon={<FiClock className="w-4 h-4" />}
            />
            <MetricTile
              label="Удержание команды"
              value={
                typeof data.teamlead_ProjectTeamRetentionRate === "number"
                  ? `${Math.round(data.teamlead_ProjectTeamRetentionRate)}%`
                  : "—"
              }
              icon={<FiUsers className="w-4 h-4" />}
            />
          </div>
        </div>
      </ProjectSection>

      {(timelineItems.length > 0 || data.teamlead_SelfReview) && (
        <div
          className={`grid grid-cols-1 gap-5 ${
            timelineItems.length > 0 && data.teamlead_SelfReview
              ? "lg:grid-cols-2"
              : ""
          }`}
        >
          {timelineItems.length > 0 && (
            <ProjectSection title="Хронология проекта" icon={FiCalendar}>
              <div>
                {timelineItems.map((point, index) => (
                  <TimelinePoint
                    key={point.key}
                    icon={point.icon}
                    label={point.label}
                    date={point.date}
                    note={point.note}
                    isLast={index === timelineItems.length - 1}
                  />
                ))}
              </div>
            </ProjectSection>
          )}

          {data.teamlead_SelfReview && (
            <ProjectSection title="Самооценка тимлида" icon={FiMessageSquare}>
              <TextNoteBlock
                title="Рефлексия по проекту"
                content={data.teamlead_SelfReview}
              />
            </ProjectSection>
          )}
        </div>
      )}

      <ProjectSection
        title="Оценка ментора"
        icon={FiAward}
        aside={
          mentorMark !== null ? (
            <span className="text-sm font-semibold text-amber-400 tabular-nums">
              Оценка: {mentorMark.toFixed(1)} / 5
            </span>
          ) : null
        }
      >
        {mentorReview ? (
          <ReviewItemCard review={mentorReview} />
        ) : (
          <EmptyFeedbackNotice
            message={
              isCompleted
                ? "Ментор ещё не оставил отзыв о руководстве проектом."
                : "Оценка и отзыв ментора появляются после завершения проекта."
            }
          />
        )}
      </ProjectSection>

      <ProjectSection
        title="Отзывы команды"
        icon={FiMessageSquare}
        aside={
          teamMark !== null ? (
            <span className="text-sm font-semibold text-blue-400 tabular-nums">
              Средняя: {teamMark.toFixed(1)} / 5
            </span>
          ) : teamReviews.length > 0 ? (
            <span className="text-xs text-gray-400 tabular-nums">
              Всего: {teamReviews.length}
            </span>
          ) : null
        }
      >
        {teamReviews.length > 0 ? (
          <div className="space-y-3">
            {teamReviews.map((review, idx) => (
              <ReviewItemCard key={idx} review={review} />
            ))}
          </div>
        ) : (
          <EmptyFeedbackNotice
            message={
              isCompleted
                ? "Участники команды ещё не оставили отзывы по проекту."
                : "Отзывы команды станут доступны после завершения проекта."
            }
          />
        )}
      </ProjectSection>
    </div>
  );
};