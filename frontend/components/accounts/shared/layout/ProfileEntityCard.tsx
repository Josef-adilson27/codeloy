"use client";

import type { KeyboardEvent, MouseEvent, ReactNode } from "react";
import { Fragment } from "react";
import { useRouter } from "next/navigation";

export interface ProfileEntityCardField {
  id?: string;
  icon: ReactNode;
  value: ReactNode;
  title?: string;
  className?: string;
}

export interface ProfileEntityCardProps {
  href?: string | null;
  metaItems?: ReactNode[];
  title: ReactNode;
  subtitle?: ReactNode;
  headerAction?: ReactNode;
  middleSlot?: ReactNode;
  footerStart?: ReactNode;
  footerFields?: ProfileEntityCardField[];
  className?: string;
}

const stopPropagation = (e: MouseEvent | KeyboardEvent) => {
  e.stopPropagation();
};

export const ProfileEntityCard = ({
  href,
  metaItems = [],
  title,
  subtitle,
  headerAction,
  middleSlot,
  footerStart,
  footerFields = [],
  className = "",
}: ProfileEntityCardProps) => {
  const router = useRouter();
  const isClickable = Boolean(href);

  const validMetaItems = metaItems.filter(
    (item) => item !== null && item !== undefined && item !== false,
  );
  const validFooterFields = footerFields.filter(
    (field) =>
      field !== null &&
      field !== undefined &&
      field.value !== null &&
      field.value !== undefined,
  );

  const handleOpen = () => {
    if (!href) return;
    router.push(href);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (!href || e.target !== e.currentTarget) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleOpen();
    }
  };

  const hasFooter = Boolean(footerStart || validFooterFields.length > 0);

  return (
    <article
      onClick={isClickable ? handleOpen : undefined}
      onKeyDown={isClickable ? handleKeyDown : undefined}
      tabIndex={isClickable ? 0 : undefined}
      role={isClickable ? "link" : undefined}
      className={`group h-full rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-4 sm:p-5 flex flex-col gap-3 transition-colors ${
        isClickable
          ? "hover:border-blue-500/40 hover:bg-gray-800/40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50"
          : ""
      } ${className}`}
    >
      {/* Header: meta line + optional owner actions */}
      {(validMetaItems.length > 0 || headerAction) && (
        <div className="flex items-start justify-between gap-3">
          {validMetaItems.length > 0 ? (
            <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-xs text-gray-400 tabular-nums min-w-0">
              {validMetaItems.map((item, idx) => (
                <Fragment key={idx}>
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-gray-600">
                      ·
                    </span>
                  )}
                  <span className="min-w-0 truncate">{item}</span>
                </Fragment>
              ))}
            </div>
          ) : (
            <div />
          )}

          {headerAction && (
            <div
              onClick={stopPropagation}
              onKeyDown={stopPropagation}
              className="shrink-0"
            >
              {headerAction}
            </div>
          )}
        </div>
      )}

      {/* Primary Title & Subtitle */}
      <div className="min-w-0 space-y-1">
        <h3 className="text-base sm:text-[17px] font-semibold text-white group-hover:text-blue-400 transition-colors leading-snug line-clamp-2 [text-wrap:balance] break-words">
          {title}
        </h3>
        {subtitle && (
          <p className="text-sm text-gray-300 truncate">{subtitle}</p>
        )}
      </div>

      {/* Tags / Tech stack slot */}
      {middleSlot && <div className="min-w-0">{middleSlot}</div>}

      {/* Footer: start info (author/company) + dynamic icon fields */}
      {hasFooter && (
        <div className="mt-auto pt-3 border-t border-white/[0.08] flex items-center justify-between gap-3 flex-wrap">
          {footerStart ? (
            <div
              onClick={stopPropagation}
              onKeyDown={stopPropagation}
              className="min-w-0"
            >
              {footerStart}
            </div>
          ) : (
            <div />
          )}

          {validFooterFields.length > 0 && (
            <div className="flex items-center flex-wrap gap-3.5 text-xs text-gray-400 tabular-nums shrink-0">
              {validFooterFields.map((field, index) => (
                <span
                  key={field.id ?? index}
                  title={field.title}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap ${field.className ?? ""}`}
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center text-gray-500"
                  >
                    {field.icon}
                  </span>
                  <span>{field.value}</span>
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </article>
  );
};
