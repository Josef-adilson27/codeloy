import { ArticlesContainer } from "@/components/aricles/ArticlesContainer";
import { ArticlesPageSkeleton } from "@/components/skeletons";
import { Suspense } from "react";


export default function ArticlesPage() {
  return (
    <Suspense fallback={<ArticlesPageSkeleton />}>
      <ArticlesContainer />
    </Suspense>
  );
}
