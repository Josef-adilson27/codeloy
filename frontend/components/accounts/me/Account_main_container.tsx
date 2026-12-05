"use client";
import { useState } from "react";
import { FiBriefcase, FiImage, FiStar, FiUser, FiVideo } from "react-icons/fi";
import { LuFolderGit, LuGraduationCap } from "react-icons/lu";
import { SharedAvatarCard } from "../shared/SharedAvatarCard";
import { AccountAboutContainer } from "./about/AccountAboutContainer";
import { AccountEducationSection } from "./education/AccountEducationContainer";
import { SubscriptionSection } from "../shared/subscription/Subscription";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { UserVideos_shared } from "../shared/videos/VideosSection_shared";
import { useGetExperience } from "@/api/user/user.hooks";
import { useGetUserPhotos } from "@/api/photos/photos.hooks";
import { useGetUserVideos } from "@/api/youTube_api/youTube.hooks";
import { useGetPersonalProjects } from "@/api/project/project.hooks";
import {
  AccountTabItem,
  ProfileProfileTabsNav,
} from "../shared/ProfileProfileTabsNav";
import { AccountPhotosSection } from "./photos/AccountPhotosSection";
import SkeletonFactory from "../../skeletons/SkeletonFactory";
import { SharedProfileTechStackCard } from "../shared/SharedProfileTechStackCard";
import { AccontExperiencesSection } from "./experience/AccontExperiencesSection";
import { ArticlesSection_shared } from "../shared/articles/ArticlesSection_shared";
import CompletedProjectsSection_shared from "../shared/projects/CompletedProjectsSection";

type AccountTabId =
  | "main"
  | "experience"
  | "projects"
  | "photos"
  | "education"
  | "articles"
  | "subscription";

export function Account_main_container() {
  const [activeTab, setActiveTab] = useState<AccountTabId>("main");

  const { user, projects = [], isFetched: isUserFetched } = useAppUserData();

  const { data: experienceList = [], isLoading: isExperienceLoading } =
    useGetExperience();
  const { data: photosList = [], isLoading: isPhotosLoading } =
    useGetUserPhotos(user.id);
  const { data: videosList = [], isLoading: isVideosLoading } =
    useGetUserVideos(user?.id);
  const { data: personalProjects = [], isLoading: isProjectsLoading } =
    useGetPersonalProjects();

  const isLoading =
    !isUserFetched ||
    isExperienceLoading ||
    isPhotosLoading ||
    isVideosLoading ||
    isProjectsLoading;

  if (isLoading) {
    return <SkeletonFactory type="articles.page" />;
  }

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
      id: "articles",
      label: "Статьи",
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
            <SharedAvatarCard />
            <SharedProfileTechStackCard />
          </aside>

          {/* Правая рабочая область */}
          <div className="lg:col-span-8 xl:col-span-9 min-w-0 space-y-5">
            <ProfileProfileTabsNav
              tabs={tabs}
              activeTab={activeTab}
              onChange={setActiveTab}
            />

            <div>
              {activeTab === "main" && <AccountAboutContainer />}
              {activeTab === "experience" && <AccontExperiencesSection />}
              {activeTab === "projects" && <CompletedProjectsSection_shared />}
              {activeTab === "articles" && <ArticlesSection_shared />}
              {activeTab === "photos" && <AccountPhotosSection />}
              {activeTab === "education" && <AccountEducationSection />}
              {activeTab === "subscription" && <SubscriptionSection />}
            </div>
          </div>
        </div>
        <UserVideos_shared user={user} />
      </div>
    </div>
  );
}
