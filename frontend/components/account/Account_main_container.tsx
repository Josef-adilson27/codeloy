"use client";

import { useState } from "react";
import {
  FiBriefcase,
  FiImage,
  FiStar,
  FiUser,
  FiVideo,
} from "react-icons/fi";
import { LuFolderGit, LuGraduationCap } from "react-icons/lu";
import { BackButton } from "../ui/BackButton";
import { AccountAvatarCard } from "./AccountAvatarCard";
import { EditableInfoContainer } from "./photos/info/EditableInfoContainer";
import { EditableEducationContainer } from "./education/EditableEducationContainer";
import { Subscription } from "./subscription/Subscription";

import { useAppUserData } from "@/contexts/AppUserDataContext";
import { UserVideos } from "./videos/UserVideos";
import { UserExperience } from "./experience/UserExperience";
import CompletedProjectsContainer from "./projects/CompletedProjectsContainer";

import { useGetExperience } from "@/api/user/user.hooks";
import { useGetUserPhotos } from "@/api/photos/photos.hooks";
import { useGetUserVideos } from "@/api/youTube_api/youTube.hooks";
import { useGetPersonalProjects } from "@/api/project/project.hooks";
import { AccountTabItem, AccountTabsNav } from "./AccountTabsNav";
import { AccountTechStackCard } from "./AccountTechStackCard";
import { ProfilePhotos } from "./photos/ProfilePhotos";

type AccountTabId =
  | "main"
  | "experience"
  | "projects"
  | "photos"
  | "education"
  | "subscription";

export function Account_main_container() {
  const { user, projects = [] } = useAppUserData();
  const { data: experienceList = [] } = useGetExperience();
  const { data: photosList = [] } = useGetUserPhotos();
  const { data: videosList = [] } = useGetUserVideos(user.id);
  const { data: personalProjects = [] } = useGetPersonalProjects();

  const [activeTab, setActiveTab] = useState<AccountTabId>("main");

  const tabs: AccountTabItem<AccountTabId>[] = [
    {
      id: "main",
      label: "Главное",
      icon: <FiUser className="w-4 h-4" />,
    },
    {
      id: "experience",
      label: "Опыт",
      icon: <FiBriefcase className="w-4 h-4" />,
      count: experienceList.length,
    },
    {
      id: "projects",
      label: "Проекты",
      icon: <LuFolderGit className="w-4 h-4" />,
      count: projects.length + personalProjects.length,
    },
    {
      id: "photos",
      label: "Фото",
      icon: <FiImage className="w-4 h-4" />,
      count: photosList.length,
    },
    {
      id: "education",
      label: "Образование",
      icon: <LuGraduationCap className="w-4 h-4" />,
    },
    {
      id: "subscription",
      label: "Подписка",
      icon: <FiStar className="w-4 h-4" />,
    },
  ];

  return (
    <div className="min-h-screen pb-10">
      <div className="w-full mx-auto px-3 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
        <BackButton onlyMobile />

        {/* Заголовок страницы */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
              <FiUser className="w-5 h-5 text-blue-400 shrink-0" />
              <span>Личный кабинет</span>
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Управляйте профилем, опытом работы, проектами и видеопортфолио
            </p>
          </div>

          <a
            href="#user-videos"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-gray-800/70 hover:bg-gray-800 border border-gray-700/70 text-xs sm:text-sm text-gray-200 hover:text-white transition-colors"
          >
            <FiVideo className="w-4 h-4 text-blue-400" />
            <span>Видеопортфолио</span>
            {videosList.length > 0 && (
              <span className="px-1.5 py-0.5 rounded bg-gray-900 text-gray-300 text-xs tabular-nums">
                {videosList.length}
              </span>
            )}
          </a>
        </div>

        {/* Основная 2-колоночная сетка */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Левая боковая панель */}
          <aside className="lg:col-span-4 xl:col-span-3 space-y-4">
            <AccountAvatarCard />
            <AccountTechStackCard />
          </aside>

          {/* Правая рабочая область */}
          <div className="lg:col-span-8 xl:col-span-9 min-w-0 space-y-5">
            <AccountTabsNav
              tabs={tabs}
              activeTab={activeTab}
              onChange={setActiveTab}
            />

            <div>
              {activeTab === "main" && <EditableInfoContainer />}
              {activeTab === "experience" && <UserExperience />}
              {activeTab === "projects" && <CompletedProjectsContainer />}
              {activeTab === "photos" && <ProfilePhotos />}
              {activeTab === "education" && <EditableEducationContainer />}
              {activeTab === "subscription" && <Subscription />}
            </div>
          </div>
        </div>

        {/* Секция видеопортфолио */}
        <UserVideos />
      </div>
    </div>
  );
}
