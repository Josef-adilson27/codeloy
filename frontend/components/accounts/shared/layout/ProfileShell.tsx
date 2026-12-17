"use client";

import { ReactNode } from "react";
import { FiVideo } from "react-icons/fi";
import { ProfileTabItem, ProfileTabsNav } from "./ProfileTabsNav";

interface ProfileShellProps<T extends string> {
  header: ReactNode;
  videosCount: number;
  sidebar: ReactNode;
  tabs: readonly ProfileTabItem<T>[];
  activeTab: T;
  onTabChange: (tab: T) => void;
  tabContent: ReactNode;
  middleSection?: ReactNode;
  videosSection: ReactNode;
  tabsAriaLabel?: string;
}

export function ProfileShell<T extends string>({
  header,
  videosCount,
  sidebar,
  tabs,
  activeTab,
  onTabChange,
  tabContent,
  middleSection,
  videosSection,
  tabsAriaLabel,
}: ProfileShellProps<T>) {
  return (
    <div className="min-h-screen pb-10">
      <div className="w-full mx-auto px-3 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">{header}</div>

          <a
            href="#user-videos"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-gray-800/70 hover:bg-gray-800 border border-gray-700/70 text-xs sm:text-sm text-gray-200 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <FiVideo className="w-4 h-4 text-blue-400" />
            <span>Видеопортфолио</span>
            {videosCount > 0 && (
              <span className="px-1.5 py-0.5 rounded bg-gray-900 text-gray-300 text-xs tabular-nums">
                {videosCount}
              </span>
            )}
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <aside className="lg:col-span-4 xl:col-span-3 space-y-4">
            {sidebar}
          </aside>

          <div className="lg:col-span-8 xl:col-span-9 min-w-0 space-y-5">
            <ProfileTabsNav
              tabs={tabs}
              activeTab={activeTab}
              onChange={onTabChange}
              ariaLabel={tabsAriaLabel}
            />
            <div>{tabContent}</div>
          </div>
        </div>

        {middleSection}

        {videosSection}
      </div>
    </div>
  );
}