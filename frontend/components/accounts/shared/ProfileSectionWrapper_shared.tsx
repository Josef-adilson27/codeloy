"use client";
import { ElementType, ReactNode } from "react";

interface ProfileSectionWrapperProps {
  title: string;
  subtitle?: string;
  icon?: ElementType;
  headerAction?: ReactNode;
  children: ReactNode;
  className?: string;
}

export const ProfileSectionWrapper_shared = ({
  title,
  subtitle,
  icon: Icon,
  headerAction,
  children,
  className = "",
}: ProfileSectionWrapperProps) => {
  return (
    <section className={`card-primary p-0 overflow-hidden ${className}`}>
      <div className="px-4 py-4 sm:px-5 border-b border-gray-800 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-white font-semibold flex items-center gap-2 text-base">
            {Icon && <Icon className="w-4 h-4 text-blue-400 shrink-0" />}
            <span className="truncate">{title}</span>
          </h3>
          {subtitle && (
            <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
          )}
        </div>
        {headerAction && <div className="shrink-0">{headerAction}</div>}
      </div>
      <div className="p-4 sm:p-5 space-y-5">{children}</div>
    </section>
  );
};
