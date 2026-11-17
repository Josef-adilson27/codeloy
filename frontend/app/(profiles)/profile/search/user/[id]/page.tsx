"use client";
import { useParams } from "next/navigation";
import { TeamleadProfileMainContainer } from "@/components/user_profile/profiles/teamlead_profile/Teamlead_profile_main_container";
import DeveloperProfileMainContainer from "@/components/user_profile/profiles/developer_profile/Developer_profile_main_container";
import MentorProfileMainContainer from "@/components/user_profile/profiles/mentor_profile/Mentor_profile_main_container";
import { useGetUserById } from "@/api/user/user.hooks";

import UserAccountPageSkeleton from "@/components/skeletons/UserAccountPageSkeleton";
import { ErrorDisplay } from "@/components/common/ErrorDisplay";

export default function Page() {
  
  const params = useParams();
  const userId = params?.id as string;

  const { data: user, isLoading, error, refetch } = useGetUserById(userId);

  if (isLoading && !user) {
    return (
      <div className="p-8 flex justify-center items-center  text-gray-400 min-h-[calc(100vh-200px)]">
        <UserAccountPageSkeleton />
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="p-8 flex justify-center items-center  min-h-[calc(100vh-200px)]">
        <ErrorDisplay onRetry={refetch} />
      </div>
    );
  }

  const renderOverview = () => {
    switch (user.role) {
      case "TEAMLEAD":
        return <TeamleadProfileMainContainer user={user} />;
      case "DEVELOPER":
        return <DeveloperProfileMainContainer user={user} />;
      case "MENTOR":
        return <MentorProfileMainContainer />;
      default:
        return <div>Роль не поддерживается</div>;
    }
  };

  return renderOverview();
}
