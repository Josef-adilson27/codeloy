"use client";


import { DashboardDeveloperMainContainer } from "@/components/dashboards/Dashboard_developer_main_container";

import { DashboardTeamleadMainContainer } from "@/components/dashboards/Dashboard_teamlead_main_container";


import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { FiArrowLeft } from "react-icons/fi";
import Link from "next/link";
import DashboardAdminMainContainer from "@/components/dashboards/admin/Dashboard_admin_main_container";
import DashboardMentorMainContainer from "@/components/dashboards/Dashboard_mentor_main_container";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import DashboardSkeleton from "@/components/skeletons/DashboardSkeletons";
import { useEffect } from "react";
import { useRouter } from "next/navigation";


const Page = () => {
  const router = useRouter();
  const { user } = useAppUserData();
  const isBlocked = user.status === "BLOCKED";


  useEffect(() => {
    if (isBlocked) {
      router.replace('/blocked');
    }
  }, [isBlocked, router]);

  //  Скелетон пока грузится
  if (!user) {
    return <DashboardSkeleton />;
  }

  //  Пока идёт редирект — ничего не рендерим
  if (isBlocked) {
    return null;
  }

  //  Рендер по роли
  const renderOverview = () => {
    switch (user.role) {
      case 'TEAMLEAD':
        return <DashboardTeamleadMainContainer />;
      case 'DEVELOPER':
        return <DashboardDeveloperMainContainer />;
      case 'MENTOR':
        return <DashboardMentorMainContainer />;
      case 'ADMIN':
        return <DashboardAdminMainContainer />;
      default:
        return <RoleNotFound />;
    }
  };

  return (
    <div className="relative h-[calc(100vh-100px)]">{renderOverview()}</div>
  );
};

export default Page;

const RoleNotFound = () => {
  return (
    <div className="flex flex-col items-center gap-5">
      <p>
        Кажется вы пока не установили роль, или вышли до того как его
        установили...
      </p>
      <Link href="/role_select">
        <PrimaryButton>
          <FiArrowLeft />
          Вернуться и установить
        </PrimaryButton>
      </Link>
    </div>
  );
};
