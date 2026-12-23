"use client";

import { useState } from "react";
import { FaRegLightbulb } from "react-icons/fa6";
import { FiBookOpen, FiBriefcase, FiImage, FiUser } from "react-icons/fi";
import { LuFolderGit, LuGraduationCap } from "react-icons/lu";
import { useGetArticles } from "@/api/articles/articles.hooks";
import { useGetIdeas } from "@/api/ideas/ideas.hooks";
import { useGetUserPhotos } from "@/api/photos/photos.hooks";


import { useGetCurrentUserExperienceList } from "@/api/user/user.hooks";
import { useGetUserVideos } from "@/api/youTube/youTube.hooks";
import SkeletonFactory from "@/components/skeletons/SkeletonFactory";
import { useAppUserData } from "@/contexts/AppUserDataContext";

import IdeasSection from "../shared/ideas/IdeasSection";
import { ArticlesSection } from "../shared/articles/ArticlesSection";
import { ProfileShell } from "../shared/layout/ProfileShell";
import { ProfileTabItem } from "../shared/layout/ProfileTabsNav";

import { VideosSection_shared } from "../shared/videos/VideosSection_shared";
import { AccountAboutSection } from "./AccountAboutSection";
import { AccountEducationSection } from "./AccountEducationSection";
import { AccountExperiencesSection } from "./AccountExperiencesSection";
import { AccountPhotosSection } from "./AccountPhotosSection";
import { AccountSidebar } from "./AccountSidebar";
import { PlatformProjectsList } from "../shared/projects/platform_user_projects/PlatformProjectsSection";

import { ProfileTechStackCard } from "../shared/sidebar/ProfileTechStackCard";
import { useGetUserPersonalProjects } from "@/api/personalProjects/personal-projects.hooks";
import { PersonalProjectsSection } from "@/components/accounts/shared/projects/personal_user_projects/PersonalProjectsSection";

type AccountTabId =
  | "main"
  | "experience"
  | "ideas"
  | "projects"
  | "photos"
  | "education"
  | "articles";

export function AccountMainContainer() {
  const [activeTab, setActiveTab] = useState<AccountTabId>("main");

  const { user, projects = [], isFetched: isUserFetched } = useAppUserData();

  const { data: experienceList = [] } = useGetCurrentUserExperienceList();
  const { data: photosList = [] } = useGetUserPhotos(user.id);
  const { data: videosList = [] } = useGetUserVideos(user?.id);

  const { data: userArticlesData } = useGetArticles(
    { authorId: user.id, limit: 1 },
    { enabled: Boolean(user?.id) },
  );
  const { data: userIdeasData } = useGetIdeas(
    { authorId: user.id, limit: 1 },
    { enabled: Boolean(user?.id) },
  );
  const { data: personalProjectsData = [] } = useGetUserPersonalProjects(
    user.id,
    { enabled: Boolean(user?.id) },
  );

  if (!isUserFetched) {
    return <SkeletonFactory type="account.user" />;
  }

  const totalProjectsCount =
    (Array.isArray(projects) ? projects.length : 0) +
    personalProjectsData.length;
  const articlesCount =
    userArticlesData?.total ?? user.articles?.length ?? user.articlesCount ?? 0;
  const ideasCount = userIdeasData?.total ?? user.ideaProjects?.length ?? 0;

  const tabs: ProfileTabItem<AccountTabId>[] = [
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
      count: totalProjectsCount,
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
      icon: <FiBookOpen className="w-4 h-4" />,
      count: articlesCount,
    },
    {
      id: "ideas",
      label: "Идеи",
      icon: <FaRegLightbulb className="w-4 h-4" />,
      count: ideasCount,
    },
  ];

  const header = (
    <div>
      <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
        <FiUser className="w-5 h-5 text-blue-400 shrink-0" />
        <span>Личный кабинет</span>
      </h1>
      <p className="text-xs sm:text-sm text-gray-500 mt-1">
        Управляйте профилем, опытом работы, проектами и видеопортфолио
      </p>
    </div>
  );

  const tabContent = (
    <>
      {activeTab === "main" && <AccountAboutSection />}
      {activeTab === "experience" && <AccountExperiencesSection />}
      {activeTab === "projects" && (
        <div className="space-y-6">
          <PlatformProjectsList />
          <PersonalProjectsSection />
        </div>
      )}
      {activeTab === "articles" && <ArticlesSection />}
      {activeTab === "photos" && <AccountPhotosSection />}
      {activeTab === "education" && <AccountEducationSection />}
      {activeTab === "ideas" && <IdeasSection />}
    </>
  );

  return (
    <ProfileShell
      header={header}
      sidebar={
        <AccountSidebar
          projectsCount={totalProjectsCount}
          articlesCount={articlesCount}
          onArticlesClick={() => setActiveTab("articles")}
        />
      }
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      tabContent={tabContent}
      footerSection={
        <>
          <ProfileTechStackCard user={user} />
          <VideosSection_shared />
        </>
      }
      tabsAriaLabel="Разделы личного кабинета"
    />
  );
}
