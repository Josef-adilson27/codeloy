"use client";

import { useState } from "react";
import { FiAward } from "react-icons/fi";
import { TabButtons } from "../ui/TabButtons";
import { RatingsUsersList } from "./RatingsUsersList";
import { RATING_TABS, type RatingsTabRole } from "./types";

export const RatingsMainContainer = () => {
  const [activeTab, setActiveTab] = useState<RatingsTabRole>("DEVELOPER");

  return (
    <div className="w-full mx-auto px-3 sm:px-6 py-6 space-y-6">
      <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 sm:p-6 space-y-5">
        <div className="space-y-1">
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
            <FiAward className="w-5 h-5 text-blue-400 shrink-0" />
            <span>Пользователи по рейтингу</span>
          </h1>
          <p className="text-sm text-gray-400">
            Лучшие разработчики, тимлиды и менторы платформы с фильтрацией по
            направлениям и уровню
          </p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
          {RATING_TABS.map((tab) => (
            <TabButtons
              key={tab.id}
              theme="blue"
              size="md"
              active={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex-none sm:flex-1 whitespace-nowrap shrink-0"
            >
              {tab.label}
            </TabButtons>
          ))}
        </div>
      </div>

      <RatingsUsersList activeTab={activeTab} />
    </div>
  );
};
