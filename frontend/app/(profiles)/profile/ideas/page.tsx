import { Suspense } from "react";
import { IdeasContainer } from "@/components/ideas/IdeasContainer";
import { IdeasPageSkeleton } from "@/components/skeletons/IdeasSkeleton";

export default function IdeasPage() {
  return (
    <Suspense fallback={<IdeasPageSkeleton />}>
      <IdeasContainer />
    </Suspense>
  );
}
