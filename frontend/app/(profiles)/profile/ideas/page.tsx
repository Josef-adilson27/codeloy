import { Suspense } from "react";
import { IdeasMainContainer } from "@/components/ideas/Ideas_main_container";
import { IdeasPageSkeleton } from "@/components/skeletons/IdeasSkeleton";

export default function IdeasPage() {
  return (
    <Suspense fallback={<IdeasPageSkeleton />}>
      <IdeasMainContainer />
    </Suspense>
  );
}
