"use client";

import { useState } from "react";
import {
  FiBookOpen,
  FiBriefcase,
  FiImage,
  FiStar,
  FiUser,
} from "react-icons/fi";
import { LuFolderGit, LuGraduationCap } from "react-icons/lu";
import { useGetUserPhotos } from "@/api/photos/photos.hooks";
import { useGetPersonalProjects } from "@/api/project/project.hooks";
import { useGetIdeas } from "@/api/ideas/ideas.hooks";
import { useGetExperience } from "@/api/user/user.hooks";
import { useGetUserVideos } from "@/api/youTube_api/youTube.hooks";
import SkeletonFactory from "@/components/skeletons/SkeletonFactory";
import { useAppUserData } from "@/contexts/AppUserDataContext";

import { ProfileShell } from "../shared/layout/ProfileShell";
import { ProfileTabItem } from "../shared/layout/ProfileTabsNav";

import { SubscriptionSection } from "../shared/subscription/Subscription";
import { AccountAboutSection } from "./AccountAboutSection";
import { AccountExperiencesSection } from "./AccountExperiencesSection";
import { ProfileProjectsSection } from "../shared/projects/UserPersonalProjects";
import { ArticlesSection } from "../shared/articles/ArticlesSection";
import { AccountPhotosSection } from "./AccountPhotosSection";
import { AccountEducationSection } from "./AccountEducationSection";
import { AccountSidebar } from "./AccountSidebar";
import { VideosSection_shared } from "../shared/videos/VideosSection_shared";
import { FaRegLightbulb } from "react-icons/fa6";
import IdeasSection from "../shared/ideas/IdeasSection";

type AccountTabId =
  | "main"
  | "experience"
  | "ideas"
  | "projects"
  | "photos"
  | "education"
  | "articles"
  | "subscription";

export function AccountMainContainer() {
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
  const { data: userIdeasData } = useGetIdeas(
    { authorId: user.id, limit: 1 },
    { enabled: Boolean(user?.id) },
  );

  const isLoading =
    !isUserFetched ||
    isExperienceLoading ||
    isPhotosLoading ||
    isVideosLoading ||
    isProjectsLoading;

  if (isLoading) {
    return <SkeletonFactory type="account.user" />;
  }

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
      icon: <FiBookOpen className="w-4 h-4" />,
      count: user.articles?.length ?? user.articlesCount ?? 0,
    },
    {
      id: "ideas",
      label: "Идеи",
      icon: <FaRegLightbulb className="w-4 h-4" />,
      count: userIdeasData?.total ?? user.ideaProjects?.length ?? 0,
    },
    {
      id: "subscription",
      label: "Подписка",
      icon: <FiStar className="w-4 h-4" />,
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
      {activeTab === "projects" && <ProfileProjectsSection />}
      {activeTab === "articles" && <ArticlesSection />}
      {activeTab === "photos" && <AccountPhotosSection />}
      {activeTab === "education" && <AccountEducationSection />}
      {activeTab === "ideas" && <IdeasSection />}
      {activeTab === "subscription" && <SubscriptionSection />}
    </>
  );

  return (
    <ProfileShell
      header={header}
      videosCount={videosList.length}
      sidebar={<AccountSidebar />}
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      tabContent={tabContent}
      videosSection={<VideosSection_shared />}
      tabsAriaLabel="Разделы личного кабинета"
    />
  );
}
