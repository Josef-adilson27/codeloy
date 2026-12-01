"use client";

import { Reviewer } from "@/api/project/types";
import { BackButton } from "@/components/ui/BackButton";
import {
  formatRuDate,
  safeHttpHref,
  STATUS_META,
} from "@/components/user_profile/profiles/types";
import Link from "next/link";
import { ComponentType, ReactNode, useState } from "react";
import {
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiExternalLink,
  FiGithub,
  FiStar,
  FiUsers,
} from "react-icons/fi";

interface StatusTag {
  label: string;
  className: string;
}

interface CompletedProjectHeroProps {
  projectId?: string | number | null;
  title: string;
  description?: string | null;
  status?: string | null;
  roleLabel: string;
  secondaryTag?: StatusTag | null;
  levelLabel?: string | null;
  teamSize?: number | null;
  createdAt?: Date | string | null;
  completedAt?: Date | string | null;
  techStack?: string[];
  githubUrl?: string | null;
  liveUrl?: string | null;
}

export const CompletedProjectHero = ({
  projectId,
  title,
  description,
  status,
  roleLabel,
  secondaryTag,
  levelLabel,
  teamSize,
  createdAt,
  completedAt,
  techStack = [],
  githubUrl,
  liveUrl,
}: CompletedProjectHeroProps) => {
  const statusMeta = STATUS_META[status ?? ""] ?? {
    label: status || "Неизвестно",
    className: "bg-gray-800 text-gray-300 border-gray-700",
  };

  const githubHref = safeHttpHref(githubUrl);
  const liveHref = safeHttpHref(liveUrl);
  const startText = formatRuDate(createdAt);
  const completedText = formatRuDate(completedAt);

  return (
    <header className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">

        {projectId ? (
          <Link
            href={`/profile/search/project/${projectId}`}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium text-gray-200 bg-gray-900/70 border border-gray-800 hover:border-gray-700 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>Страница проекта</span>
            <FiExternalLink className="w-3.5 h-3.5 text-gray-400" />
          </Link>
        ) : null}
      </div>

      <div className="card-primary p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border ${statusMeta.className}`}
          >
            {status === "COMPLETED" && <FiCheckCircle className="w-3.5 h-3.5" />}
            {statusMeta.label}
          </span>

          {secondaryTag && (
            <span
              className={`inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-md border ${secondaryTag.className}`}
            >
              {secondaryTag.label}
            </span>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-gray-400">
            <span className="text-gray-200 font-medium">{roleLabel}</span>
            {levelLabel && (
              <>
                <span aria-hidden="true">·</span>
                <span>Уровень: {levelLabel}</span>
              </>
            )}
            {typeof teamSize === "number" && teamSize > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <FiUsers className="w-3.5 h-3.5 text-gray-500" />
                  {teamSize} чел. в команде
                </span>
              </>
            )}
            {startText && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <FiCalendar className="w-3.5 h-3.5 text-gray-500" />
                  Начат {startText}
                </span>
              </>
            )}
            {completedText && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-emerald-400/90 tabular-nums">
                  <FiCheckCircle className="w-3.5 h-3.5" />
                  Завершён {completedText}
                </span>
              </>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight text-balance">
            {title}
          </h1>

          {description && (
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-3xl">
              {description}
            </p>
          )}
        </div>

        {techStack.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs text-gray-300">
            {techStack.slice(0, 8).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-gray-900/70 border border-gray-800"
              >
                {tech}
              </span>
            ))}
            {techStack.length > 8 && (
              <span className="px-1.5 text-gray-500 tabular-nums">
                +{techStack.length - 8}
              </span>
            )}
          </div>
        )}

        {(githubHref || liveHref) && (
          <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-gray-800/80">
            {githubHref && (
              <a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-gray-900/80 border border-gray-800 hover:border-gray-700 text-xs sm:text-sm text-gray-200 hover:text-white transition-colors whitespace-nowrap"
              >
                <FiGithub className="w-4 h-4" />
                Репозиторий GitHub
              </a>
            )}
            {liveHref && (
              <a
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-blue-600/15 border border-blue-500/30 hover:bg-blue-600/25 text-xs sm:text-sm text-blue-300 transition-colors whitespace-nowrap"
              >
                <FiExternalLink className="w-4 h-4" />
                Демо проекта
              </a>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export const ProjectSection = ({
  title,
  icon: Icon,
  aside,
  children,
}: {
  title: string;
  icon: ComponentType<{ className?: string }>;
  aside?: ReactNode;
  children: ReactNode;
}) => (
  <section className="card-primary p-5 sm:p-6 space-y-4">
    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-800/80">
      <h2 className="flex items-center gap-2 text-sm sm:text-base font-semibold text-white">
        <Icon className="w-4 h-4 text-blue-400 shrink-0" />
        <span>{title}</span>
      </h2>
      {aside && <div className="shrink-0">{aside}</div>}
    </div>
    {children}
  </section>
);

export const MetricTile = ({
  label,
  value,
  suffix,
  icon,
}: {
  label: string;
  value: ReactNode;
  suffix?: string;
  icon?: ReactNode;
}) => (
  <div className="rounded-lg bg-gray-900/50 border border-gray-800/90 px-3.5 py-3">
    <div className="flex items-center justify-between gap-2">
      <span className="text-xs text-gray-400 truncate">{label}</span>
      {icon && <span className="text-gray-500 shrink-0">{icon}</span>}
    </div>
    <p className="text-lg font-semibold text-white mt-1 tabular-nums">
      {value}
      {suffix && (
        <span className="text-xs font-normal text-gray-400 ml-0.5">{suffix}</span>
      )}
    </p>
  </div>
);

const NOTE_TONE_CLASSES = {
  default: "bg-gray-900/50 border-gray-800/90 text-gray-200",
  danger: "bg-red-500/5 border-red-500/25 text-red-200",
  warning: "bg-amber-500/5 border-amber-500/25 text-amber-200",
} as const;

const NOTE_LABEL_CLASSES = {
  default: "text-gray-400",
  danger: "text-red-400",
  warning: "text-amber-400",
} as const;

export const TextNoteBlock = ({
  title,
  content,
  tone = "default",
}: {
  title: string;
  content: string;
  tone?: keyof typeof NOTE_TONE_CLASSES;
}) => (
  <div className={`rounded-lg border p-3.5 ${NOTE_TONE_CLASSES[tone]}`}>
    <p className={`text-xs font-medium mb-1 ${NOTE_LABEL_CLASSES[tone]}`}>
      {title}
    </p>
    <p className="text-sm leading-relaxed whitespace-pre-wrap">{content}</p>
  </div>
);

export const EmptyFeedbackNotice = ({ message }: { message: string }) => (
  <div className="flex items-center gap-2.5 rounded-lg border border-dashed border-gray-800 bg-gray-900/30 px-4 py-3.5 text-sm text-gray-400">
    <FiClock className="w-4 h-4 text-gray-500 shrink-0" />
    <span>{message}</span>
  </div>
);

const ReviewerAvatar = ({ src, name }: { src?: string | null; name: string }) => {
  const [failed, setFailed] = useState(false);
  const initial = (name.trim()[0] || "У").toUpperCase();

  if (!src || failed) {
    return (
      <div className="w-9 h-9 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-xs font-semibold text-gray-300 shrink-0">
        {initial}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-9 h-9 rounded-full bg-gray-800 object-cover shrink-0"
    />
  );
};

export const ReviewItemCard = ({
  review,
}: {
  review: Partial<Reviewer>;
}) => {
  const displayName = review.name?.trim() || "Участник команды";
  const numericRating =
    typeof review.rating === "number"
      ? review.rating
      : typeof review.mark === "number"
        ? review.mark
        : null;
  const roundedStars =
    numericRating !== null ? Math.max(0, Math.min(5, Math.round(numericRating))) : 0;

  return (
    <div className="rounded-lg bg-gray-900/50 border border-gray-800/90 p-3.5">
      <div className="flex items-start gap-3">
        <ReviewerAvatar src={review.avatar} name={displayName} />

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">
                {displayName}
              </p>
              {review.role && (
                <p className="text-xs text-gray-500">
                  {review.role === "MENTOR" ? "Ментор" : "Разработчик"}
                </p>
              )}
            </div>

            {numericRating !== null && (
              <div
                className="flex items-center gap-1.5 shrink-0"
                aria-label={`Оценка ${numericRating} из 5`}
              >
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FiStar
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < roundedStars
                          ? "text-amber-400 fill-amber-400"
                          : "text-gray-700"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-semibold text-gray-200 tabular-nums">
                  {numericRating.toFixed(1)}
                </span>
              </div>
            )}
          </div>

          {review.content && (
            <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">
              {review.content}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
