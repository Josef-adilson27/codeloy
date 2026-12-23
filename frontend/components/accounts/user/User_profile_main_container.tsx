"use client";

import { useState } from "react";
import { FiBookOpen, FiBriefcase, FiImage, FiUser } from "react-icons/fi";
import { LuFolderGit, LuGraduationCap } from "react-icons/lu";
import { FaRegLightbulb } from "react-icons/fa6";
import { useGetArticles } from "@/api/articles/articles.hooks";
import { useGetIdeas } from "@/api/ideas/ideas.hooks";
import { User } from "@/api/auth/types";
import { getRoleText } from "@/helpers/helpers";
import { useRoleProjects } from "@/hooks/useRoleProjects";
import { ProfileShell } from "../shared/layout/ProfileShell";
import { ProfileTabItem } from "../shared/layout/ProfileTabsNav";
import { UserAboutSection } from "./UserAboutSection";
import { UserEducationSection } from "./UserEducationSection";
import { UserExperiencesSection } from "./UserExperiencesSection";
import { UserPhotosSection } from "./UserPhotosSection";
import { ArticlesSection } from "../shared/articles/ArticlesSection";
import { IdeasSection } from "../shared/ideas/IdeasSection";
import { PlatformProjectsList } from "../shared/projects/platform_user_projects/PlatformProjectsSection";
import { VideosSection_shared } from "../shared/videos/VideosSection_shared";
import { UserProfileSidebar } from "./UserProfileSidebar";
import { useGetUserPersonalProjects } from "@/api/personalProjects/personal-projects.hooks";
import { PersonalProjectsSection } from "@/components/accounts/shared/projects/personal_user_projects/PersonalProjectsSection";

type PublicProfileTabId =
  | "main"
  | "projects"
  | "articles"
  | "ideas"
  | "experience"
  | "photos"
  | "education";

export function UserProfileMainContainer({ user }: { user: User }) {
  
  const [activeTab, setActiveTab] = useState<PublicProfileTabId>("main");
  const { detailedProjects } = useRoleProjects(user);

  const experienceList = user.userExperience ?? [];
  const photosList = user.photos ?? [];
  const personalProjectsList = user.personalProjects ?? [];

  const { data: articlesData } = useGetArticles(
    { authorId: user.id, limit: 1 },
    { enabled: Boolean(user?.id) },
  );

  const { data: ideasData } = useGetIdeas(
    { authorId: user.id, limit: 1 },
    { enabled: Boolean(user?.id) },
  );

  const { data: fetchedPersonalProjects } = useGetUserPersonalProjects(
    user.id,
    { enabled: Boolean(user?.id) },
  );

  const totalProjectsCount =
    detailedProjects.length +
    (fetchedPersonalProjects?.length ?? personalProjectsList.length);
  const articlesCount = articlesData?.total ?? user.articlesCount ?? 0;
  const ideasCount = ideasData?.total ?? user.ideaProjects?.length ?? 0;

  const tabs: ProfileTabItem<PublicProfileTabId>[] = [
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
        <span className="truncate">{user.name || "Профиль пользователя"}</span>
      </h1>
      <p className="text-xs sm:text-sm text-gray-500 mt-1">
        {getRoleText(user.role)} · Профиль, командные проекты, опыт и портфолио
      </p>
    </div>
  );
 
  const tabContent = (
    <>
      {activeTab === "main" && <UserAboutSection user={user} />}
      {activeTab === "projects" && (
        <div className="space-y-6">
          <PlatformProjectsList user={user} />
          <PersonalProjectsSection user={user} />
        </div>
      )}
      {activeTab === "articles" && <ArticlesSection user={user} />}
      {activeTab === "ideas" && <IdeasSection user={user} />}
      {activeTab === "experience" && <UserExperiencesSection user={user} />}
      {activeTab === "photos" && <UserPhotosSection user={user} />}
      {activeTab === "education" && <UserEducationSection user={user} />}
    </>
  );

  return (
    <ProfileShell
      header={header}
      sidebar={
        <UserProfileSidebar
          user={user}
          projectsCount={totalProjectsCount}
          articlesCount={articlesCount}
          onArticlesClick={() => setActiveTab("articles")}
        />
      }
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      tabContent={tabContent}
      footerSection={<VideosSection_shared user={user} />}
      tabsAriaLabel="Разделы профиля пользователя"
    />
  );
}
