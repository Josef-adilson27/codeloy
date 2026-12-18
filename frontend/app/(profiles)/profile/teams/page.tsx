import { Suspense } from "react";
import SkeletonFactory from "@/components/skeletons/SkeletonFactory";
import { TeamsPageContainer } from "@/components/teams/TeamsPageContainer";

export default function TeamsPage() {
  return (
    <Suspense fallback={<SkeletonFactory type="account.projects" />}>
      <TeamsPageContainer />
    </Suspense>
  );
}
