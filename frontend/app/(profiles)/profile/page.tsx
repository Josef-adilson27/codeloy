"use client";
import { ErrorDisplay } from "@/components/common/ErrorDisplay";
import Header from "@/components/common/Header";
import { Loader } from "@/components/common/Loader";
import MentorDashboard from "@/components/dashboards/Dashboard_mentor_main_container";
import { DashboardDeveloperMainContainer } from "@/components/dashboards/Dashboard_developer_main_container";
import EmployerPage from "@/components/dashboards/Dashboard_employer_main_container";
import { DashboardTeamleadMainContainer } from "@/components/dashboards/Dashboard_teamlead_main_container";


import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { FiArrowLeft } from "react-icons/fi";
import Link from "next/link";
import DashboardAdminMainContainer from "@/components/dashboards/admin/Dashboard_admin_main_container";
import DashboardMentorMainContainer from "@/components/dashboards/Dashboard_mentor_main_container";
import { useAppUserData } from "@/contexts/AppUserDataContext";


const Page = () => {
  const { user } = useAppUserData();

  if (!user) {
    return (
      <div className="relative h-[calc(100vh-100px)] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-neutral-700 border-t-white rounded-full animate-spin" />
      </div>
    );
  }
  const renderOverview = () => {
    switch (user.role) {
      case "TEAMLEAD":
        return <DashboardTeamleadMainContainer />;
      case "DEVELOPER":
        return <DashboardDeveloperMainContainer />;
      case "MENTOR":
        return <DashboardMentorMainContainer />;
      case "ADMIN":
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
