"use client";
import { useParams } from "next/navigation";
import { useGetUserById } from "@/api/user/user.hooks";
import UserAccountPageSkeleton from "@/components/skeletons/UserAccountPageSkeleton";
import { ErrorDisplay } from "@/components/common/ErrorDisplay";
import { UserProfileMainContainer } from "@/components/accounts/user/User_profile_main_container";

export default function Page() {
  const params = useParams();

  const userId = params?.userId as string;

  const { data: user, isLoading, error, refetch } = useGetUserById(userId);

  if (isLoading && !user) {
    return <UserAccountPageSkeleton />;
  }

  if (error || !user) {
    return (
      <div className="p-8 flex justify-center items-center  min-h-[calc(100vh-200px)]">
        <ErrorDisplay onRetry={refetch} />
      </div>
    );
  }
  return <UserProfileMainContainer user={user} />;
}
