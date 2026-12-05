"use client";
import { useGetArticles } from "@/api/articles/articles.hooks";
import { User } from "@/api/auth/types";
import {
  AccountTabItem,
  ProfileProfileTabsNav,
} from "@/components/accounts/shared/ProfileProfileTabsNav";

import { getRoleText } from "@/helpers/helpers";
import { useState } from "react";
import {
  FiBookOpen,
  FiBriefcase,
  FiImage,
  FiUser,
  FiVideo,
} from "react-icons/fi";
import { LuFolderGit, LuGraduationCap } from "react-icons/lu";

import { UserProfileSidebar } from "./UserProfileSidebar";

import { UserVideos_shared } from "@/components/accounts/shared/videos/VideosSection_shared";
import { useRoleProjects } from "@/hooks/useRoleProjects";
import { UserAboutSection } from "./about/UserAboutSection";

import CompletedProjectsSection_shared from "../shared/projects/CompletedProjectsSection";
import { ArticlesSection_shared } from "../shared/articles/ArticlesSection_shared";
import { AccontExperiencesSection } from "../me/experience/AccontExperiencesSection";
import { UserPhotosSection } from "./photos/UserPhotosSection";
import { EducationSection_shared } from "./education/UserEducationContent";
import { UserExperiencesSection } from "./experience/UserExperiencesSection";

type PublicProfileTabId =
  | "main"
  | "projects"
  | "articles"
  | "experience"
  | "photos"
  | "education";

export function UserProfilMainContainer({ user }: { user: User }) {
  const { detailedProjects } = useRoleProjects(user);

  const experienceList = user.userExperience;
  const photosList = user.photos;
  const videosList = user.userYoutubeVideo;
  const personalProjectsList = user.personalProjects;

  const { data: articlesData } = useGetArticles(
    { authorId: user.id, limit: 1 },
    { enabled: Boolean(user?.id) },
  );

  const experienceCount =
    experienceList?.length ?? user.userExperience?.length ?? 0;
  const photosCount = photosList?.length ?? user.photos?.length ?? 0;
  const personalProjectsCount =
    personalProjectsList?.length ?? user.personalProjects?.length ?? 0;
  const totalProjectsCount = detailedProjects.length + personalProjectsCount;
  const articlesCount = articlesData?.total ?? user.articlesCount ?? 0;

  const [activeTab, setActiveTab] = useState<PublicProfileTabId>("main");

  const tabs: AccountTabItem<PublicProfileTabId>[] = [
    {
      id: "main",
      label: "Главное",
      icon: <FiUser className="w-4 h-4" />,
    },
    {
      id: "projects",
      label: "Проекты",
      icon: <LuFolderGit className="w-4 h-4" />,
      count: totalProjectsCount,
    },
    {
      id: "articles",
      label: "Статьи",
      icon: <FiBookOpen className="w-4 h-4" />,
      count: articlesCount,
    },
    {
      id: "experience",
      label: "Опыт",
      icon: <FiBriefcase className="w-4 h-4" />,
      count: experienceCount,
    },
    {
      id: "photos",
      label: "Фото",
      icon: <FiImage className="w-4 h-4" />,
      count: photosCount,
    },
    {
      id: "education",
      label: "Образование",
      icon: <LuGraduationCap className="w-4 h-4" />,
    },
  ];

  return (
    <div className="min-h-screen pb-10">
      <div className="w-full mx-auto px-3 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
        {/* Заголовок страницы (зеркалит Account_main_container) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              {getRoleText(user.role)} · Профиль, командные проекты, опыт и
              портфолио
            </p>
          </div>

          <a
            href="#user-videos"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-gray-800/70 hover:bg-gray-800 border border-gray-700/70 text-xs sm:text-sm text-gray-200 hover:text-white transition-colors whitespace-nowrap shrink-0"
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

        {/* Основная 2-колоночная сетка (идентична Account_main_container) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Левая боковая панель */}
          <aside className="lg:col-span-4 xl:col-span-3 space-y-4">
            <UserProfileSidebar
              user={user}
              articlesCount={articlesCount}
              onArticlesClick={() => setActiveTab("articles")}
            />
          </aside>

          {/* Правая рабочая область */}
          <div className="lg:col-span-8 xl:col-span-9 min-w-0 space-y-5">
            <ProfileProfileTabsNav
              tabs={tabs}
              activeTab={activeTab}
              onChange={setActiveTab}
            />
            <div>
              {activeTab === "main" && <UserAboutSection user={user} />}
              {activeTab === "projects" && (
                <CompletedProjectsSection_shared user={user} />
              )}
              {activeTab === "articles" && (
                <ArticlesSection_shared user={user} />
              )}
              {activeTab === "experience" && (
                <UserExperiencesSection user={user} />
              )}
              {activeTab === "photos" && <UserPhotosSection user={user} />}
              {activeTab === "education" && (
                <EducationSection_shared user={user} />
              )}
            </div>
          </div>
        </div>
        <UserVideos_shared user={user} />
      </div>
    </div>
  );
}
