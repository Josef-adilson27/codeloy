"use client";

import { DeveloperProjectsDetails } from "@/api/auth/types";
import { Project } from "@/api/project/types";
import {
  DEVELOPER_USER_STATUS_META,
  getDeveloperAverageScore,
} from "@/components/user_profile/profiles/types";
import {
  FiAward,
  FiCheckSquare,
  FiGitCommit,
  FiGitPullRequest,
  FiMessageSquare,
  FiPercent,
  FiTrendingUp,
  FiUsers,
} from "react-icons/fi";
import {
  CompletedProjectHero,
  EmptyFeedbackNotice,
  MetricTile,
  ProjectSection,
  TextNoteBlock,
} from "./CompleteProjectShared";

const ScoreBar = ({ label, value }: { label: string; value: number }) => {
  const safeValue = Math.max(0, Math.min(10, Number(value) || 0));
  const percent = (safeValue / 10) * 100;
  const barColor =
    safeValue >= 8
      ? "bg-emerald-500"
      : safeValue >= 5
        ? "bg-blue-500"
        : "bg-amber-500";

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="text-gray-300">{label}</span>
        <span className="font-semibold text-white tabular-nums">
          {safeValue.toFixed(1)} / 10
        </span>
      </div>
      <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${barColor}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};

interface MyDeveloperCompletedProjectProps {
  developerProjectsDetails: DeveloperProjectsDetails;
  project?: Project;
}

export const MyDeveloperCompletedProject = ({
  developerProjectsDetails: details,
  project,
}: MyDeveloperCompletedProjectProps) => {
  const isCompleted = details.developer_ProjectStatus === "COMPLETED";
  const userStatusMeta =
    DEVELOPER_USER_STATUS_META[details.developer_UserStatus] ?? null;

  const title =
    details.developer_ProjectName ||
    details.project?.name ||
    project?.name ||
    "Проект";
  const description =
    details.developer_ProjectDescription ||
    details.project?.description ||
    project?.description;
  const techStack =
    details.developer_TechStackUsed?.length > 0
      ? details.developer_TechStackUsed
      : details.developer_ProjectTechStack?.length > 0
        ? details.developer_ProjectTechStack
        : details.project?.techStack ?? project?.techStack ?? [];

  const teamSize =
    details.developer_TeamSize ||
    details.project?.currentTeamCount ||
    project?.teamSize ||
    project?.currentTeamCount ||
    project?.participants?.length ||
    0;

  const avgScore = getDeveloperAverageScore(details);
  const completionPct = Number(details.developer_TaskCompletionPercentage || 0);

  const scoreItems = [
    { label: "Технические навыки", value: details.developer_Technical },
    { label: "Мотивация", value: details.developer_Motivation },
    { label: "Обучаемость", value: details.developer_Learning },
    { label: "Самостоятельность", value: details.developer_Independence },
    { label: "Ответственность", value: details.developer_Responsibility },
    { label: "Командная работа", value: details.developer_Teamwork },
    { label: "Качество кода", value: details.developer_CodeQualityScore },
    { label: "Решение задач", value: details.developer_ProblemSolving },
    { label: "Коммуникация", value: details.developer_Communication },
  ];

  const hasStatusNotice =
    (details.developer_UserStatus === "KICKED_OUT" &&
      Boolean(details.developer_UserKickOutReason)) ||
    (details.developer_UserStatus === "LEFT" &&
      Boolean(details.developer_UserLeftOutReason)) ||
    Boolean(details.developer_PausedReason);

  return (
    <div className="max-w-5xl mx-auto w-full px-3 sm:px-4 py-6 space-y-5">
      <CompletedProjectHero
        projectId={details.developer_ProjectId}
        title={title}
        description={description}
        status={details.developer_ProjectStatus}
        roleLabel="Разработчик"
        secondaryTag={userStatusMeta}
        teamSize={teamSize}
        createdAt={
          details.developer_ProjectCreatedAt ??
          details.project?.createdAt ??
          project?.createdAt
        }
        completedAt={
          details.developer_ProjectCompletedAt ??
          details.project?.completedAt ??
          project?.completedAt
        }
        techStack={techStack}
        githubUrl={
          details.developer_GithubRepo ??
          details.project?.githubUrl ??
          project?.githubUrl
        }
        liveUrl={details.project?.liveUrl ?? project?.liveUrl}
      />

      {hasStatusNotice && (
        <div className="space-y-3">
          {details.developer_UserStatus === "KICKED_OUT" &&
            details.developer_UserKickOutReason && (
              <TextNoteBlock
                title="Причина исключения"
                content={details.developer_UserKickOutReason}
                tone="danger"
              />
            )}
          {details.developer_UserStatus === "LEFT" &&
            details.developer_UserLeftOutReason && (
              <TextNoteBlock
                title="Причина ухода"
                content={details.developer_UserLeftOutReason}
                tone="warning"
              />
            )}
          {details.developer_PausedReason && (
            <TextNoteBlock
              title="Причина приостановки проекта"
              content={details.developer_PausedReason}
              tone="warning"
            />
          )}
        </div>
      )}

      <ProjectSection title="Метрики участия" icon={FiTrendingUp}>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          <MetricTile
            label="Задачи"
            value={`${details.developer_TasksCompleted} / ${details.developer_TasksAssigned}`}
            icon={<FiCheckSquare className="w-4 h-4" />}
          />
          <MetricTile
            label="Выполнение"
            value={completionPct.toFixed(1)}
            suffix="%"
            icon={<FiPercent className="w-4 h-4" />}
          />
          <MetricTile
            label="Просрочено"
            value={details.developer_TasksOverdue}
          />
          <MetricTile
            label="Pull Requests"
            value={details.developer_TotalPR}
            icon={<FiGitPullRequest className="w-4 h-4" />}
          />
          <MetricTile
            label="Коммитов"
            value={details.developer_CommitsCount}
            icon={<FiGitCommit className="w-4 h-4" />}
          />
          <MetricTile
            label="Комментариев"
            value={details.developer_CommentsCount}
            icon={<FiMessageSquare className="w-4 h-4" />}
          />
        </div>

        {details.developer_Accomplishments?.length > 0 && (
          <div className="pt-2 space-y-2">
            <p className="text-xs font-medium text-gray-400">Достижения</p>
            <ul className="list-disc list-inside space-y-1 text-sm text-gray-300 marker:text-blue-400">
              {details.developer_Accomplishments.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </ProjectSection>

      <ProjectSection
        title="Оценки тимлида"
        icon={FiAward}
        aside={
          avgScore !== null ? (
            <span className="text-sm font-semibold text-emerald-400 tabular-nums">
              Средняя: {avgScore.toFixed(1)} / 10
            </span>
          ) : null
        }
      >
        {avgScore !== null ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3.5">
              {scoreItems.map((score) => (
                <ScoreBar
                  key={score.label}
                  label={score.label}
                  value={score.value}
                />
              ))}
            </div>

            {details.developer_TeamleadReview && (
              <TextNoteBlock
                title="Отзыв тимлида"
                content={details.developer_TeamleadReview}
              />
            )}
          </div>
        ) : (
          <div className="space-y-3">
            <EmptyFeedbackNotice
              message={
                isCompleted
                  ? "Тимлид ещё не выставил оценки по этому проекту."
                  : "Оценки и итоговый отзыв тимлида добавляются после завершения проекта."
              }
            />
            {details.developer_TeamleadReview && (
              <TextNoteBlock
                title="Отзыв тимлида"
                content={details.developer_TeamleadReview}
              />
            )}
          </div>
        )}
      </ProjectSection>

      {(details.developer_SelfReview || details.developer_MyContribution) && (
        <ProjectSection title="Самооценка и вклад" icon={FiMessageSquare}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {details.developer_MyContribution && (
              <TextNoteBlock
                title="Мой вклад"
                content={details.developer_MyContribution}
              />
            )}
            {details.developer_SelfReview && (
              <TextNoteBlock
                title="Ретроспектива"
                content={details.developer_SelfReview}
              />
            )}
          </div>
        </ProjectSection>
      )}

      {details.developer_TeamReviews?.length > 0 && (
        <ProjectSection
          title="Отзывы команды"
          icon={FiUsers}
          aside={
            <span className="text-xs text-gray-400 tabular-nums">
              Всего: {details.developer_TeamReviews.length}
            </span>
          }
        >
          <div className="space-y-2.5">
            {details.developer_TeamReviews.map((review, idx) => (
              <div
                key={idx}
                className="rounded-lg bg-gray-900/50 border border-gray-800/90 p-3.5 text-sm text-gray-300 leading-relaxed whitespace-pre-wrap"
              >
                {review}
              </div>
            ))}
          </div>
        </ProjectSection>
      )}
    </div>
  );
};