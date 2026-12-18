"use client";

import { ReactNode } from "react";

import { ProfileTabItem, ProfileTabsNav } from "./ProfileTabsNav";

interface ProfileShellProps<T extends string> {
  header: ReactNode;

  sidebar: ReactNode;
  tabs: readonly ProfileTabItem<T>[];
  activeTab: T;
  onTabChange: (tab: T) => void;
  tabContent: ReactNode;
  footerSection: ReactNode;
  tabsAriaLabel?: string;
}

export function ProfileShell<T extends string>({
  sidebar,
  tabs,
  activeTab,
  onTabChange,
  tabContent,

  footerSection,
  tabsAriaLabel,
}: ProfileShellProps<T>) {
  return (
    <div className="min-h-screen pb-10">
      <div className="w-full mx-auto px-3 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
        <div className="flex flex-col gap-5">
          <aside className="lg:col-span-4 xl:col-span-3 space-y-4">
            {sidebar}
          </aside>

          <ProfileTabsNav
            tabs={tabs}
            activeTab={activeTab}
            onChange={onTabChange}
            ariaLabel={tabsAriaLabel}
          />
          <div>{tabContent}</div>
        </div>



        {footerSection}
      </div>
    </div>
  );
}
