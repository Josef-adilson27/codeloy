"use client";

import { Fragment, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  FiArrowRight,
  FiEdit2,
  FiMessageSquare,
  FiTrash2,
} from "react-icons/fi";
import { UserAvatar } from "@/components/ui/UserAvatar";

export interface EntityCardAuthor {
  id?: string | null;
  name?: string | null;
  avatar?: string | null;
  fallbackName?: string;
  metaItems?: ReactNode[];
}

export interface EntityCardOwnerActions {
  canManage: boolean;
  onEdit?: () => void;
  editHref?: string;
  editAriaLabel?: string;
  onDelete?: () => void;
  deleteAriaLabel?: string;
  isDeleting?: boolean;
}

export interface EntityCardDetailsLink {
  href: string;
  label?: string;
}

export interface EntityCardCommentsFooter {
  href: string;
  count: number;
  label?: string;
  actionLabel?: string;
}

export interface EntityCardSection {
  id: string;
  content: ReactNode;
  className?: string;
}

export interface EntityCardProps {
  /** Standardized author row (avatar + name + meta joined with "·"). */
  author?: EntityCardAuthor;
  /** Custom left side of the header (overrides `author`). */
  headerStart?: ReactNode;
  /** Standardized owner controls (edit link/button + inline-confirm delete). */
  ownerActions?: EntityCardOwnerActions;
  /** Custom right side of the header (rendered after or instead of `ownerActions`). */
  headerActions?: ReactNode;

  /** Card title & link target. */
  title: ReactNode;
  titleHref?: string;
  /** Short 3-line clamped description text. */
  description?: ReactNode;

  /** Slot for tech stack, tags, badges, etc. */
  middleSlot?: ReactNode;

  /** Row rendered below `middleSlot` (e.g. external links/participants on left, details link on right). */
  actionsRowStart?: ReactNode;
  detailsLink?: EntityCardDetailsLink;
  /** Fully custom actions row (overrides `actionsRowStart` + `detailsLink`). */
  actionsRow?: ReactNode;

  /** Additional bordered sections (e.g. star rating bar, role action buttons). */
  sections?: EntityCardSection[];

  /** Standardized comments link footer pushed to bottom. */
  commentsFooter?: EntityCardCommentsFooter;
  /** Fully custom bottom footer (overrides `commentsFooter`). */
  footer?: ReactNode;

  /** Optional extra content for extending the card. */
  children?: ReactNode;
  className?: string;
  contentClassName?: string;
}

export const EntityCardDetailsButton = ({
  href,
  label = "Подробнее",
}: EntityCardDetailsLink) => (
  <Link
    href={href}
    className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg text-xs font-medium text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 transition whitespace-nowrap shrink-0 cursor-pointer"
  >
    <span>{label}</span>
    <FiArrowRight className="w-3.5 h-3.5" />
  </Link>
);

export const EntityCard = ({
  author,
  headerStart,
  ownerActions,
  headerActions,
  title,
  titleHref,
  description,
  middleSlot,
  actionsRowStart,
  detailsLink,
  actionsRow,
  sections = [],
  commentsFooter,
  footer,
  children,
  className = "",
  contentClassName = "",
}: EntityCardProps) => {
  const [confirmDelete, setConfirmDelete] = useState(false);

  const validMetaItems = (author?.metaItems ?? []).filter(
    (item) => item !== null && item !== undefined && item !== false,
  );

  const authorBadge = author ? (
    <div className="flex items-center gap-3 min-w-0 bg">
      <UserAvatar
        src={author.avatar}
        name={author.name}
        alt={author.name || author.fallbackName || "Автор"}
        size={36}
        className="w-9 h-9 border border-white/10"
      />
      <div className="min-w-0">
        <p className="text-sm font-medium text-white truncate group-hover/author:text-blue-400 transition-colors leading-5">
          {author.name || author.fallbackName || "Участник"}
        </p>
        {validMetaItems.length > 0 && (
          <p className="text-xs text-gray-400 tabular-nums truncate leading-4 mt-0.5">
            {validMetaItems.map((item, idx) => (
              <Fragment key={idx}>
                {idx > 0 && <span aria-hidden="true"> · </span>}
                {item}
              </Fragment>
            ))}
          </p>
        )}
      </div>
    </div>
  ) : null;

  const resolvedHeaderStart =
    headerStart ??
    (author?.id ? (
      <Link
        href={`/profile/search/user/${author.id}`}
        className="group/author min-w-0 flex-1"
      >
        {authorBadge}
      </Link>
    ) : author ? (
      <div className="min-w-0 flex-1">{authorBadge}</div>
    ) : (
      <div className="min-w-0 flex-1" />
    ));

  const showOwnerActions =
    ownerActions?.canManage &&
    (ownerActions.onEdit || ownerActions.editHref || ownerActions.onDelete);

  const resolvedOwnerControls = showOwnerActions ? (
    confirmDelete && ownerActions.onDelete ? (
      <div className="flex items-center gap-1.5 text-xs">
        <button
          type="button"
          disabled={ownerActions.isDeleting}
          onClick={ownerActions.onDelete}
          className="h-8 px-2.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 transition cursor-pointer whitespace-nowrap"
        >
          {ownerActions.isDeleting ? "..." : "Удалить"}
        </button>
        <button
          type="button"
          disabled={ownerActions.isDeleting}
          onClick={() => setConfirmDelete(false)}
          className="h-8 px-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition cursor-pointer whitespace-nowrap"
        >
          Отмена
        </button>
      </div>
    ) : (
      <>
        {ownerActions.editHref ? (
          <Link
            href={ownerActions.editHref}
            aria-label={ownerActions.editAriaLabel || "Редактировать"}
            title="Редактировать"
            className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition"
          >
            <FiEdit2 className="w-4 h-4" />
          </Link>
        ) : ownerActions.onEdit ? (
          <button
            type="button"
            onClick={ownerActions.onEdit}
            aria-label={ownerActions.editAriaLabel || "Редактировать"}
            title="Редактировать"
            className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition cursor-pointer"
          >
            <FiEdit2 className="w-4 h-4" />
          </button>
        ) : null}

        {ownerActions.onDelete && (
          <button
            type="button"
            onClick={() => setConfirmDelete(true)}
            aria-label={ownerActions.deleteAriaLabel || "Удалить"}
            title="Удалить"
            className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
          >
            <FiTrash2 className="w-4 h-4" />
          </button>
        )}
      </>
    )
  ) : null;

  const heading = (
    <h3 className="text-[17px] font-semibold text-white group-hover:text-blue-400 leading-6 line-clamp-2 h-12 transition-colors">
      {title}
    </h3>
  );

  const hasActionsRow = Boolean(actionsRow || actionsRowStart || detailsLink);
  const validSections = sections.filter(
    (section) =>
      section.content !== null &&
      section.content !== undefined &&
      section.content !== false,
  );
  const hasFooter = Boolean(footer || commentsFooter);

  return (
    <article
      className={`h-full rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] hover:border-white/15 transition-colors overflow-hidden flex flex-col ${className}`}
    >
      <div
        className={`flex-1 p-5 flex flex-col gap-3.5 min-h-0 ${contentClassName}`}
      >
        {/* Header: author / custom start + owner / custom actions */}
        <div className="flex items-center justify-between gap-3 h-10 shrink-0">
          {resolvedHeaderStart}

          {(resolvedOwnerControls || headerActions) && (
            <div className="flex items-center gap-1 shrink-0 h-8">
              {resolvedOwnerControls}
              {headerActions}
            </div>
          )}
        </div>

        {/* Fixed 2-line Title + 3-line Description */}
        <div className="space-y-2 shrink-0">
          {titleHref ? (
            <Link href={titleHref} className="block group">
              {heading}
            </Link>
          ) : (
            <div className="group">{heading}</div>
          )}

          {description !== undefined && description !== null && (
            <p className="text-sm text-gray-300 leading-[1.375rem] line-clamp-3 h-[4.125rem] break-words">
              {description}
            </p>
          )}
        </div>

        {/* Middle slot: tech stack / tags */}
        {middleSlot}

        {/* Optional actions / links / participants row */}
        {hasActionsRow &&
          (actionsRow ?? (
            <div className="flex items-center justify-between gap-2 min-h-[32px] shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                {actionsRowStart}
              </div>
              {detailsLink && <EntityCardDetailsButton {...detailsLink} />}
            </div>
          ))}

        {/* Optional extra bordered sections */}
        {validSections.map((section) => (
          <div
            key={section.id}
            className={`border-t border-white/[0.08] pt-3 shrink-0 ${section.className ?? ""}`}
          >
            {section.content}
          </div>
        ))}

        {children}

        {/* Bottom footer (pinned via mt-auto) */}
        {hasFooter && (
          <div className="mt-auto border-t border-white/[0.08] pt-3 shrink-0">
            {footer ??
              (commentsFooter ? (
                <Link
                  href={commentsFooter.href}
                  className="group/comments flex w-full items-center justify-between h-6 text-xs text-gray-400 hover:text-gray-200 transition"
                >
                  <span className="inline-flex items-center gap-2 font-medium">
                    <FiMessageSquare className="w-4 h-4 text-gray-500 group-hover/comments:text-blue-400 transition-colors" />
                    <span>{commentsFooter.label || "Комментарии"}</span>
                    <span className="tabular-nums text-gray-400">
                      · {commentsFooter.count}
                    </span>
                  </span>
                  <span className="text-gray-500 group-hover/comments:text-blue-300 transition-colors">
                    {commentsFooter.actionLabel || "Обсудить"}
                  </span>
                </Link>
              ) : null)}
          </div>
        )}
      </div>
    </article>
  );
};
