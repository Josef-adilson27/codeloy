"use client";

import { ElementType, ReactNode } from "react";

interface ProfileEmptyStateProps {
  title: string;
  subtitle?: string;
  icon: ElementType;
  action?: ReactNode;
}

export function ProfileEmptyState({
  title,
  subtitle,
  icon: Icon,
  action,
}: ProfileEmptyStateProps) {
  return (
    <div className="flex flex-col items-center text-center gap-3 py-10 px-4 rounded-xl border border-dashed border-gray-800 bg-gray-900/30">
      <div className="w-12 h-12 rounded-full bg-gray-800/70 flex items-center justify-center">
        <Icon className="w-5 h-5 text-gray-400 shrink-0" />
      </div>
      <div>
        <p className="text-sm font-medium text-gray-200">{title}</p>
        {subtitle && (
          <p className="text-xs text-gray-500 mt-1 max-w-sm">{subtitle}</p>
        )}
      </div>
      {action ? <div className="mt-1">{action}</div> : null}
    </div>
  );
}
