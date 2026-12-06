"use client";

import { ReactNode } from "react";

export interface ProfileTabItem<T extends string> {
  id: T;
  label: string;
  icon: ReactNode;
  count?: number;
}

interface ProfileTabsNavProps<T extends string> {
  tabs: readonly ProfileTabItem<T>[];
  activeTab: T;
  onChange: (id: T) => void;
  ariaLabel?: string;
}

export function ProfileTabsNav<T extends string>({
  tabs,
  activeTab,
  onChange,
  ariaLabel = "Разделы профиля",
}: ProfileTabsNavProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="card-primary p-1.5 flex items-center gap-1 overflow-x-auto sm:flex-wrap no-scrollbar"
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`
              shrink-0 whitespace-nowrap flex items-center gap-2 px-3.5 py-2.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors
              ${
                isActive
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-gray-400 hover:text-white hover:bg-gray-800/60"
              }
            `}
          >
            <span className="shrink-0">{tab.icon}</span>
            <span>{tab.label}</span>
            {typeof tab.count === "number" && tab.count > 0 && (
              <span
                className={`px-1.5 py-0.5 rounded text-[11px] leading-none tabular-nums ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-gray-800 text-gray-400"
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}